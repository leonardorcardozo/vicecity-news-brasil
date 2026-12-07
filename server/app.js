// API, autenticação e SEO. O mesmo app roda no Node (server/index.js),
// na Netlify (netlify/functions/server.mjs) e na Cloudflare (worker/index.js).
import { Buffer } from 'node:buffer'
import crypto from 'node:crypto'
import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { seed } from './seed.js'

const COOKIE = 'vw_session'
const TTL_SECONDS = 8 * 60 * 60
const IMAGE_TYPES = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }

const text = (value, max) => String(value ?? '').trim().slice(0, max)
const slugify = (value) =>
  text(value, 120)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
const safeUrl = (value) => {
  const url = text(value, 500)
  return /^(https?:\/\/|\/)[^\s"'<>]*$/i.test(url) ? url : ''
}
const escapeHtml = (v) =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const sha = (value) => crypto.createHash('sha256').update(String(value)).digest()

// O tipo é identificado pelos primeiros bytes do arquivo, não pelo nome. SVG não é aceito.
const imageType = (b) => {
  if (b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return 'jpg'
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png'
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'webp'
  return null
}

/**
 * @param storage  ver server/storage.js
 * @param password senha do admin (sem ela o login fica desativado)
 * @param secret   chave que assina a sessão
 * @param siteUrl  endereço público, sem barra no final
 * @param clientIp (c) => IP do visitante
 * @param template () => HTML do index.html compilado, para injetar metadados
 */
export function createApp({ storage, password, secret, siteUrl, clientIp, template }) {
  const app = new Hono()
  const configured = Boolean(password && secret)

  /* ---------- Dados ---------- */

  async function content() {
    let data = await storage.get('content')
    if (!data) {
      data = { settings: seed.settings, ads: seed.ads, posts: seed.posts.map(({ views: _views, ...p }) => p) }
      await storage.set('content', data)
    }
    return data
  }
  const save = (data) => storage.set('content', data)
  const views = async () => (await storage.get('views')) ?? {}
  const withViews = (posts, counts) => posts.map((p) => ({ ...p, views: counts[p.id] ?? 0 }))
  const published = (data) =>
    data.posts
      .filter((p) => p.status === 'published' && Date.parse(p.publishedAt) <= Date.now())
      .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  const subscriberKey = (email) => `subs/${sha(email).toString('hex')}`
  const subscribers = async () => {
    if (storage.values) return storage.values('subs/')
    const keys = await storage.list('subs/')
    return (await Promise.all(keys.map((k) => storage.get(k)))).filter(Boolean)
  }

  app.use('*', async (c, next) => {
    await next()
    c.header('X-Content-Type-Options', 'nosniff')
    c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
    c.header('X-Frame-Options', 'SAMEORIGIN')
  })
  app.use('/api/*', async (c, next) => {
    await next()
    c.header('Cache-Control', 'no-store')
  })

  const small = bodyLimit({ maxSize: 300 * 1024, onError: (c) => c.json({ error: 'Conteúdo grande demais.' }, 413) })
  const body = (c) => c.req.json().then((v) => v ?? {}).catch(() => ({}))

  /* ---------- API pública ---------- */

  app.get('/api/site', async (c) => {
    const [data, counts] = await Promise.all([content(), views()])
    return c.json({ settings: data.settings, ads: data.ads, posts: withViews(published(data), counts) })
  })

  app.post('/api/posts/:slug/view', async (c) => {
    const post = published(await content()).find((p) => p.slug === c.req.param('slug'))
    if (post) {
      const counts = await views()
      counts[post.id] = (counts[post.id] ?? 0) + 1
      await storage.set('views', counts)
    }
    return c.body(null, 204)
  })

  app.post('/api/newsletter', small, async (c) => {
    const input = await body(c)
    const email = text(input.email, 160).toLowerCase()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return c.json({ error: 'Informe um e-mail válido.' }, 400)
    if (input.consent !== true) return c.json({ error: 'É preciso aceitar a política de privacidade.' }, 400)
    if (!(await storage.get(subscriberKey(email)))) {
      await storage.set(subscriberKey(email), { email, createdAt: new Date().toISOString() })
    }
    return c.json({ ok: true })
  })

  /* ---------- Sessão do admin ---------- */

  const sign = (payload) => crypto.createHmac('sha256', secret).update(payload).digest('base64url')
  const isLoggedIn = (c) => {
    const [expires, signature] = (getCookie(c, COOKIE) || '').split('.')
    if (!configured || !expires || !signature) return false
    return crypto.timingSafeEqual(sha(signature), sha(sign(expires))) && Number(expires) > Date.now()
  }
  const isHttps = (c) => (c.req.header('x-forwarded-proto') ?? new URL(c.req.url).protocol).startsWith('https')

  app.post('/api/admin/login', small, async (c) => {
    if (!configured) {
      return c.json({ error: 'Painel desativado: defina ADMIN_PASSWORD e SESSION_SECRET no servidor.' }, 503)
    }
    // Limite de tentativas por IP: 8 a cada 15 minutos.
    const key = `login/${sha(clientIp(c)).toString('hex')}`
    const now = Date.now()
    let entry = await storage.get(key)
    if (!entry || now > entry.reset) entry = { count: 0, reset: now + 15 * 60 * 1000 }
    if (entry.count >= 8) return c.json({ error: 'Muitas tentativas. Aguarde 15 minutos.' }, 429)

    const input = await body(c)
    if (!crypto.timingSafeEqual(sha(input.password ?? ''), sha(password))) {
      await storage.set(key, { ...entry, count: entry.count + 1 })
      return c.json({ error: 'Senha incorreta.' }, 401)
    }
    await storage.delete(key)
    const expires = String(now + TTL_SECONDS * 1000)
    setCookie(c, COOKIE, `${expires}.${sign(expires)}`, {
      path: '/', httpOnly: true, sameSite: 'Strict', secure: isHttps(c), maxAge: TTL_SECONDS,
    })
    return c.json({ ok: true })
  })

  app.post('/api/admin/logout', (c) => {
    deleteCookie(c, COOKIE, { path: '/' })
    return c.json({ ok: true })
  })
  app.get('/api/admin/session', (c) => c.json({ loggedIn: isLoggedIn(c) }))

  // Tudo que vem depois exige sessão.
  app.use('/api/admin/*', async (c, next) => {
    if (!isLoggedIn(c)) return c.json({ error: 'Sessão expirada. Entre novamente.' }, 401)
    await next()
  })

  /* ---------- API do admin ---------- */

  app.get('/api/admin/data', async (c) => {
    const [data, counts, list] = await Promise.all([content(), views(), subscribers()])
    return c.json({ ...data, posts: withViews(data.posts, counts), subscribers: list })
  })

  function readPost(input, posts, currentId) {
    const title = text(input.title, 140)
    const markdown = text(input.content, 60_000)
    if (!title) return { error: 'O título é obrigatório.' }
    if (!markdown) return { error: 'O conteúdo é obrigatório.' }
    const slug = slugify(input.slug || title)
    if (!slug) return { error: 'Não foi possível gerar o endereço (slug).' }
    if (posts.some((p) => p.slug === slug && p.id !== currentId)) return { error: 'Já existe uma matéria com esse slug.' }
    const date = Date.parse(input.publishedAt)
    return {
      post: {
        title,
        slug,
        content: markdown,
        excerpt: text(input.excerpt, 300),
        category: text(input.category, 40) || 'noticias',
        verification: ['confirmado', 'rumor', 'analise', 'guia'].includes(input.verification) ? input.verification : 'confirmado',
        status: input.status === 'published' ? 'published' : 'draft',
        featured: Boolean(input.featured),
        author: text(input.author, 60) || 'Redação',
        cover: ['sunset', 'neon', 'ocean', 'swamp', 'night', 'chrome'].includes(input.cover) ? input.cover : 'sunset',
        image: safeUrl(input.image),
        imageCaption: text(input.imageCaption, 200),
        realFact: text(input.realFact, 600),
        tags: (Array.isArray(input.tags) ? input.tags : []).map((t) => text(t, 30)).filter(Boolean).slice(0, 8),
        sources: (Array.isArray(input.sources) ? input.sources : [])
          .map((s) => ({ label: text(s?.label, 80), url: safeUrl(s?.url) }))
          .filter((s) => s.label && s.url)
          .slice(0, 10),
        publishedAt: new Date(Number.isNaN(date) ? Date.now() : date).toISOString(),
        updatedAt: new Date().toISOString(),
      },
    }
  }

  app.post('/api/admin/posts', small, async (c) => {
    const data = await content()
    const { post, error } = readPost(await body(c), data.posts)
    if (error) return c.json({ error }, 400)
    const created = { id: crypto.randomUUID(), ...post }
    data.posts.push(created)
    await save(data)
    return c.json({ ...created, views: 0 }, 201)
  })

  app.put('/api/admin/posts/:id', small, async (c) => {
    const data = await content()
    const current = data.posts.find((p) => p.id === c.req.param('id'))
    if (!current) return c.json({ error: 'Matéria não encontrada.' }, 404)
    const { post, error } = readPost(await body(c), data.posts, current.id)
    if (error) return c.json({ error }, 400)
    Object.assign(current, post)
    await save(data)
    return c.json({ ...current, views: (await views())[current.id] ?? 0 })
  })

  app.delete('/api/admin/posts/:id', async (c) => {
    const data = await content()
    data.posts = data.posts.filter((p) => p.id !== c.req.param('id'))
    await save(data)
    return c.json({ ok: true })
  })

  app.put('/api/admin/settings', small, async (c) => {
    const b = await body(c)
    const data = await content()
    const date = Date.parse(b.event?.date)
    data.settings = {
      siteName: text(b.siteName, 30) || data.settings.siteName,
      tagline: text(b.tagline, 140),
      contactEmail: text(b.contactEmail, 160),
      ticker: (Array.isArray(b.ticker) ? b.ticker : []).map((t) => text(t, 140)).filter(Boolean).slice(0, 8),
      event: { label: text(b.event?.label, 80), date: Number.isNaN(date) ? '' : new Date(date).toISOString() },
      social: {
        youtube: safeUrl(b.social?.youtube),
        instagram: safeUrl(b.social?.instagram),
        tiktok: safeUrl(b.social?.tiktok),
        x: safeUrl(b.social?.x),
        discord: safeUrl(b.social?.discord),
      },
    }
    await save(data)
    return c.json(data.settings)
  })

  app.put('/api/admin/ads', small, async (c) => {
    const b = await body(c)
    const publisherId = text(b.publisherId, 40)
    if (publisherId && !/^ca-pub-\d{10,20}$/.test(publisherId)) {
      return c.json({ error: 'ID do editor inválido. Formato: ca-pub-0000000000000000' }, 400)
    }
    const data = await content()
    const slots = {}
    for (const key of Object.keys(seed.ads.slots)) {
      slots[key] = { enabled: Boolean(b.slots?.[key]?.enabled), slotId: text(b.slots?.[key]?.slotId, 20).replace(/\D/g, '') }
    }
    data.ads = { publisherId, enabled: Boolean(b.enabled), testMode: Boolean(b.testMode), slots }
    await save(data)
    return c.json(data.ads)
  })

  app.delete('/api/admin/subscribers/:email', async (c) => {
    await storage.delete(subscriberKey(c.req.param('email')))
    return c.json({ ok: true })
  })

  const tooBig = { error: 'Envie uma imagem JPG, PNG ou WebP de até 3 MB.' }
  app.post('/api/admin/upload', bodyLimit({ maxSize: 3 * 1024 * 1024, onError: (c) => c.json(tooBig, 413) }), async (c) => {
    const bytes = Buffer.from(await c.req.arrayBuffer())
    const type = imageType(bytes)
    if (!type) return c.json(tooBig, 400)
    const name = `${crypto.randomUUID()}.${type}`
    await storage.setBytes(`uploads/${name}`, bytes)
    return c.json({ url: `/uploads/${name}` }, 201)
  })

  app.all('/api/*', (c) => c.json({ error: 'Rota não encontrada.' }, 404))

  /* ---------- Imagens enviadas, SEO e monetização ---------- */

  app.get('/uploads/:name', async (c) => {
    const name = c.req.param('name')
    const type = name.match(/^[a-f0-9-]{36}\.(jpg|png|webp)$/)?.[1]
    const bytes = type && (await storage.getBytes(`uploads/${name}`))
    if (!bytes) return c.notFound()
    return c.body(bytes, 200, { 'Content-Type': IMAGE_TYPES[type], 'Cache-Control': 'public, max-age=2592000' })
  })

  app.get('/ads.txt', async (c) => {
    const id = (await content()).ads.publisherId.replace(/^ca-/, '')
    return c.text(id ? `google.com, ${id}, DIRECT, f08c47fec0942fa0\n` : '# Configure o ID do editor no painel admin.\n')
  })

  app.get('/robots.txt', (c) => c.text(`User-agent: *\nDisallow: /admin\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`))

  app.get('/sitemap.xml', async (c) => {
    const urls = [
      { loc: '/' },
      { loc: '/noticias' },
      ...['redacao', 'sobre', 'contato', 'privacidade', 'termos'].map((p) => ({ loc: `/${p}` })),
      ...published(await content()).map((p) => ({ loc: `/materia/${p.slug}`, lastmod: p.updatedAt })),
    ]
    const entries = urls
      .map((u) => `<url><loc>${escapeHtml(siteUrl + u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
      .join('')
    return c.body(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`,
      200,
      { 'Content-Type': 'application/xml' },
    )
  })

  app.get('/rss.xml', async (c) => {
    const data = await content()
    const items = published(data)
      .slice(0, 20)
      .map((p) => {
        const url = escapeHtml(`${siteUrl}/materia/${p.slug}`)
        return `<item><title>${escapeHtml(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate><description>${escapeHtml(p.excerpt)}</description></item>`
      })
      .join('')
    return c.body(
      `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeHtml(data.settings.siteName)}</title><link>${escapeHtml(siteUrl)}</link><description>${escapeHtml(data.settings.tagline)}</description><language>pt-BR</language>${items}</channel></rss>`,
      200,
      { 'Content-Type': 'application/rss+xml; charset=utf-8' },
    )
  })

  /* ---------- HTML com metadados para buscadores e redes sociais ---------- */

  if (template) {
    app.get('*', async (c) => {
      const data = await content()
      const pathname = new URL(c.req.url).pathname
      const slug = pathname.match(/^\/materia\/([a-z0-9-]+)\/?$/)?.[1]
      const post = slug && published(data).find((p) => p.slug === slug)
      const { siteName, tagline } = data.settings
      const title = post ? `${post.title} | ${siteName}` : `${siteName} — ${tagline}`
      const description = post ? post.excerpt : tagline
      const image = new URL(post?.image || '/og-default.jpg', siteUrl).href
      const url = siteUrl + pathname
      // Dados estruturados da matéria. "<" é escapado para não encerrar o <script>.
      const jsonLd = post && {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: post.title,
        description: post.excerpt,
        image: [image],
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: { '@type': 'Organization', name: siteName },
        mainEntityOfPage: url,
      }
      // A imagem principal (capa da matéria ou da manchete) é pedida já no HTML, sem esperar o JavaScript.
      const hero = post ? post.image : pathname === '/' ? (() => { const list = published(data); return (list.find((p) => p.featured) ?? list[0])?.image })() : ''
      const preload = hero && hero.startsWith('/') ? `<link rel="preload" as="image" href="${escapeHtml(hero)}" fetchpriority="high">` : ''
      const meta = [
        preload,
        `<title>${escapeHtml(title)}</title>`,
        `<meta name="description" content="${escapeHtml(description)}">`,
        `<meta property="og:title" content="${escapeHtml(title)}">`,
        `<meta property="og:description" content="${escapeHtml(description)}">`,
        `<meta property="og:type" content="${post ? 'article' : 'website'}">`,
        `<meta property="og:url" content="${escapeHtml(url)}">`,
        `<meta property="og:image" content="${escapeHtml(image)}">`,
        `<meta property="og:site_name" content="${escapeHtml(siteName)}">`,
        '<meta property="og:locale" content="pt_BR">',
        '<meta name="twitter:card" content="summary_large_image">',
        `<link rel="canonical" href="${escapeHtml(url)}">`,
        jsonLd ? `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>` : '',
      ].join('\n    ')
      return c.html((await template()).replace(/<!--meta-->[\s\S]*<!--\/meta-->/, () => meta), slug && !post ? 404 : 200)
    })
  }

  return app
}
