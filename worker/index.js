// O mesmo app do servidor Node e da Netlify, rodando como Cloudflare Worker com D1.
import { createApp } from '../server/app.js'
import { d1Storage } from '../server/storage-d1.js'
import { importLiveSite, importUpload } from './import.js'

const apps = new Map()
let imported = false

function build(env, siteUrl) {
  const storage = d1Storage(env.DB)
  const app = createApp({
    storage,
    // Sem as duas variáveis o painel fica desativado (nunca há senha padrão).
    password: env.ADMIN_PASSWORD,
    secret: env.SESSION_SECRET,
    siteUrl,
    clientIp: (c) => c.req.header('cf-connecting-ip') ?? 'desconhecido',
    template: async () => (await env.ASSETS.fetch(new URL('/', siteUrl))).text(),
  })
  return { app, storage }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (url.hostname.startsWith('www.')) {
      url.hostname = url.hostname.slice(4)
      return Response.redirect(url.href, 301)
    }
    const siteUrl = (env.SITE_URL || url.origin).replace(/\/$/, '')
    if (!apps.has(siteUrl)) apps.set(siteUrl, build(env, siteUrl))
    const { app, storage } = apps.get(siteUrl)

    // Migração: enquanto IMPORT_FROM existir, um banco vazio copia o conteúdo do site antigo.
    if (env.IMPORT_FROM) {
      try {
        if (!imported) {
          await importLiveSite(storage, env.IMPORT_FROM)
          imported = true
        }
        const upload = url.pathname.match(/^\/uploads\/([a-f0-9-]{36}\.(?:jpg|png|webp))$/)?.[1]
        if (upload) await importUpload(storage, env.IMPORT_FROM, upload)
      } catch (error) {
        console.error('Falha na importação', error)
        return new Response('Migração em andamento. Tente novamente em instantes.', { status: 503 })
      }
    }

    return app.fetch(request, env, ctx)
  },
}
