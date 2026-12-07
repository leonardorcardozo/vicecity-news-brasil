import { Fragment } from 'react'
import { Link } from 'react-router'
import AdSlot from '../components/AdSlot'
import Cover from '../components/Cover'
import NewsCard, { Badge } from '../components/NewsCard'
import { Sidebar, Ticker } from '../components/Widgets'
import { CATEGORY_INFO } from '../lib/categories'
import { useSite } from '../lib/site'
import { WRITERS, writerFor } from '../lib/writers'
import { CATEGORIES, formatDate, usePageTitle } from '../lib/utils'
import type { Post } from '../types'

// Manchete do dia: o sol da marca nasce atrás da foto principal.
function Lead({ post }: { post: Post }) {
  return (
    <section aria-labelledby="manchete" className="relative isolate overflow-hidden border-b border-line">
      <div className="container-page grid items-center gap-8 py-8 md:py-14 lg:grid-cols-[1fr_1.1fr]">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
            <Badge post={post} />
            <span className="font-semibold text-pink">{CATEGORIES[post.category] ?? post.category}</span>
          </div>
          <h1 id="manchete" className="font-display text-4xl leading-[1.18] tracking-wide break-words uppercase sm:text-5xl xl:text-6xl">
            <Link to={`/materia/${post.slug}`} className="hover:text-pink">{post.title}</Link>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{post.excerpt}</p>
          <p className="mt-4 text-sm text-muted">
            Por {writerFor(post).name} (personagem), em <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          </p>
          <Link to={`/materia/${post.slug}`} className="btn btn-primary mt-6">Ler a manchete</Link>
        </div>
        <div className="relative pt-14 sm:pt-20">
          <div aria-hidden className="sun sun-rising animate-sunrise absolute top-0 right-4 -z-10 aspect-square w-3/5" />
          <div className="aspect-[4/3] overflow-hidden rounded-lg border border-line shadow-[0_24px_60px_-20px_#ff4fa780]">
            <Cover theme={post.cover} image={post.image} eager />
          </div>
        </div>
      </div>
    </section>
  )
}

// Linha do tempo: aqui a ordem informa, da matéria mais nova para a mais antiga.
function Timeline({ posts }: { posts: Post[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {posts.map((post, i) => (
        <Fragment key={post.id}>
          <li className="group relative grid grid-cols-[minmax(0,1fr)_6rem] gap-4 py-5 sm:grid-cols-[7rem_minmax(0,1fr)_10rem]">
            <time dateTime={post.publishedAt} className="col-span-2 text-sm text-aqua tabular-nums sm:col-span-1">{formatDate(post.publishedAt)}</time>
            <div className="min-w-0">
              <h3 className="font-display text-xl leading-tight tracking-wide break-words sm:text-2xl">
                <Link to={`/materia/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-pink">{post.title}</Link>
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted">
                <Badge post={post} /> {writerFor(post).name}
              </p>
            </div>
            <div className="aspect-[4/3] self-start overflow-hidden rounded-md">
              <Cover theme={post.cover} image={post.image} />
            </div>
          </li>
          {i === 3 && <li><AdSlot slot="infeed" /></li>}
        </Fragment>
      ))}
    </ol>
  )
}

function Voices({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="vozes" className="container-page mt-16">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 id="vozes" className="font-display text-3xl tracking-wide uppercase">Quem escreve a cidade</h2>
        <Link to="/redacao" className="tap text-sm font-bold text-aqua hover:underline">Conhecer a redação</Link>
      </div>
      <ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
        {Object.values(WRITERS).map((w) => {
          const last = posts.find((p) => writerFor(p) === w)
          return (
            <li key={w.name} className="border-t-2 border-line py-4">
              <h3 className="font-display text-xl tracking-wide">{w.name}</h3>
              <p className="text-sm text-aqua">{w.beat}</p>
              <p className="mt-2 text-sm text-muted">“{w.motto}”</p>
              {last && <Link to={`/materia/${last.slug}`} className="mt-3 block text-sm font-semibold underline decoration-pink underline-offset-4 hover:text-pink">{last.title}</Link>}
            </li>
          )
        })}
      </ul>
      <p className="text-xs text-muted">Redatores fictícios.</p>
    </section>
  )
}

function Explore({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="explorar" className="container-page mt-16">
      <h2 id="explorar" className="font-display mb-5 text-3xl tracking-wide uppercase">
        Ande por Leonida
      </h2>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Object.entries(CATEGORY_INFO).map(([key, { icon: Icon, art }]) => {
          const total = posts.filter((p) => p.category === key).length
          return (
            <li key={key}>
              <Link to={`/categoria/${key}`} className="group relative isolate flex aspect-video items-end overflow-hidden rounded-lg border border-line p-3 hover:border-pink">
                <img src={`/art/${art}.jpg`} alt="" width={640} height={360} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night to-transparent" />
                <span className="flex w-full items-center gap-2">
                  <Icon aria-hidden className="size-5 text-aqua" />
                  <span className="font-display text-lg tracking-wide uppercase">{CATEGORIES[key]}</span>
                  <span className="ml-auto text-xs text-muted">{total}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default function Home() {
  const { posts, settings } = useSite()
  usePageTitle(`${settings.siteName} — ${settings.tagline}`)

  if (!posts.length) return <p className="container-page py-24 text-center text-muted">Nenhuma matéria publicada ainda.</p>

  const byDate = [...posts].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))
  const lead = byDate.find((p) => p.featured) ?? byDate[0]
  const rest = byDate.filter((p) => p.id !== lead.id)
  const picks = [...rest].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 2)
  const latest = rest.filter((p) => !picks.includes(p)).slice(0, 8)

  return (
    <>
      <Lead post={lead} />
      <Ticker />
      <AdSlot slot="leaderboard" className="container-page mt-8" />

      <div className="container-page mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          {picks.length > 0 && (
            <section aria-labelledby="destaques" className="mb-12 grid gap-x-6 gap-y-9 sm:grid-cols-2">
              <h2 id="destaques" className="sr-only">Destaques</h2>
              {picks.map((post) => <NewsCard key={post.id} post={post} />)}
            </section>
          )}
          <section aria-labelledby="agora">
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <h2 id="agora" className="font-display text-3xl tracking-wide uppercase">Agora em Leonida</h2>
              <Link to="/noticias" className="tap text-sm font-bold text-aqua hover:underline">Ver todas as notícias</Link>
            </div>
            <Timeline posts={latest} />
          </section>
        </div>
        <Sidebar />
      </div>
      <Voices posts={byDate} />
      <Explore posts={posts} />
    </>
  )
}
