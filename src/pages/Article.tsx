import { Check, Link2 } from 'lucide-react'
import { siWhatsapp, siX } from 'simple-icons'
import BrandIcon from '../components/BrandIcon'
import { MARKDOWN } from '../components/Figure'
import { useEffect, useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link, useParams } from 'react-router'
import AdSlot from '../components/AdSlot'
import Cover from '../components/Cover'
import NewsCard, { Badge } from '../components/NewsCard'
import { Sidebar } from '../components/Widgets'
import { useSite } from '../lib/site'
import { writerFor } from '../lib/writers'
import { api, CATEGORIES, formatDate, PROSE, readingTime, usePageTitle } from '../lib/utils'
import { NotFound } from './Static'

// Divide o texto antes do 2º subtítulo para encaixar o anúncio num ponto natural.
function splitContent(content: string): [string, string] {
  const headings = [...content.matchAll(/^## /gm)]
  const at = headings[1]?.index
  if (at !== undefined) return [content.slice(0, at), content.slice(at)]
  const blocks = content.split('\n\n')
  // Textos curtos não recebem anúncio no meio.
  if (blocks.length < 5) return [content, '']
  return [blocks.slice(0, 3).join('\n\n'), blocks.slice(3).join('\n\n')]
}

function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const url = window.location.href
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="flex flex-wrap gap-2">
      <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}>
        <BrandIcon icon={siWhatsapp} /> WhatsApp
      </a>
      <a className="btn btn-ghost" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}>
        <BrandIcon icon={siX} /> Postar
      </a>
      <button type="button" onClick={copy} className="btn btn-ghost">
        {copied ? <Check className="size-4 text-aqua" /> : <Link2 className="size-4" />}
        <span aria-live="polite">{copied ? 'Copiado' : 'Copiar link'}</span>
      </button>
    </div>
  )
}

export default function Article() {
  const { slug } = useParams()
  const { posts, settings } = useSite()
  const post = posts.find((p) => p.slug === slug)
  usePageTitle(post ? `${post.title} | ${settings.siteName}` : settings.siteName)

  useEffect(() => {
    if (!post) return
    // Conta uma visualização por sessão do navegador.
    const key = `vw-view-${post.slug}`
    if (sessionStorage.getItem(key)) return
    sessionStorage.setItem(key, '1')
    api(`/api/posts/${post.slug}/view`, 'POST').catch(() => {})
  }, [post])

  if (!post) return <NotFound />

  const [first, rest] = splitContent(post.content)
  const related = posts
    .filter((p) => p.id !== post.id)
    .map((p) => ({ p, score: (p.category === post.category ? 2 : 0) + p.tags.filter((t) => post.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.p)

  return (
    <>
      <header className="relative isolate flex min-h-[420px] items-end overflow-hidden">
        <div className="absolute inset-0 -z-20"><Cover theme={post.cover} image={post.image} eager /></div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/70 to-night/10" />
        <div className="container-page pb-8">
          <nav aria-label="Trilha de navegação" className="mb-3 text-sm text-muted">
            <Link to="/" className="hover:text-white">Início</Link> / <Link to={`/categoria/${post.category}`} className="hover:text-white">{CATEGORIES[post.category] ?? post.category}</Link>
          </nav>
          <Badge post={post} />
          <h1 className="font-display mt-3 max-w-4xl text-3xl leading-[1.2] tracking-wide uppercase sm:text-5xl sm:leading-[1.18]">{post.title}</h1>
          <p className="mt-3 text-sm text-muted">
            Por <Link to="/redacao" className="underline">{writerFor(post).name}</Link> (personagem), em <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>. {readingTime(post)} min de leitura.
          </p>
        </div>
      </header>

      <div className="container-page mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <article className="mx-auto w-full max-w-2xl">
          {post.imageCaption && <p className="mb-4 text-xs text-muted">Capa: {post.imageCaption}</p>}
          <p className="mb-6 text-xl leading-relaxed text-white/90">{post.excerpt}</p>
          {post.verification === 'rumor' && (
            <p role="note" className="mb-6 rounded-xl border border-orange/50 bg-orange/10 p-4 text-sm">
              <strong className="text-orange">Atenção:</strong> esta matéria trata de informação não confirmada oficialmente.
            </p>
          )}
          <div className={PROSE}><Markdown remarkPlugins={[remarkGfm]} components={MARKDOWN}>{first}</Markdown></div>
          {rest && (
            <>
              <AdSlot slot="inArticle" className="my-8" />
              <div className={PROSE}><Markdown remarkPlugins={[remarkGfm]} components={MARKDOWN}>{rest}</Markdown></div>
            </>
          )}

          <aside aria-labelledby="fora" className="mt-10 rounded-lg border-2 border-sol bg-panel p-5 text-sm">
            <h2 id="fora" className="font-display text-2xl tracking-wide text-sol">Fora de Leonida</h2>
            <p className="mt-1 text-muted">Sobre GTA VI no mundo real.</p>
            {post.realFact && <p className="mt-3 text-base">{post.realFact}</p>}
            <p className="mt-3 flex items-center gap-2">Status: <Badge post={post} /></p>
            {post.sources.length > 0 ? (
              <>
                <h3 className="mt-4 font-bold">Fontes</h3>
                <ul className="mt-1 list-inside list-disc break-words">
                  {post.sources.map((s) => (
                    <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-aqua underline">{s.label}</a></li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-3 text-muted">Ainda sem fontes listadas.</p>
            )}
          </aside>

          {post.tags.length > 0 && (
            <ul aria-label="Tags" className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <li key={tag}><Link to={`/noticias?q=${encodeURIComponent(tag)}`} className="inline-block rounded-full bg-panel px-3 py-1.5 text-xs text-muted hover:text-white">#{tag}</Link></li>
              ))}
            </ul>
          )}

          <div className="mt-6 border-t border-line pt-6"><Share title={post.title} /></div>
          <AdSlot slot="articleEnd" className="mt-8" />
        </article>
        <Sidebar />
      </div>

      <section className="container-page mt-14">
        <h2 className="font-display mb-5 text-3xl tracking-wide uppercase">Mais do seu bairro</h2>
        <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => <NewsCard key={p.id} post={p} />)}
        </div>
      </section>
    </>
  )
}
