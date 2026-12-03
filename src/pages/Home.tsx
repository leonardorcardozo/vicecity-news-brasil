import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { Fragment, useState } from 'react'
import { Link } from 'react-router'
import AdSlot from '../components/AdSlot'
import Cover from '../components/Cover'
import NewsCard, { Badge } from '../components/NewsCard'
import { Sidebar, Ticker } from '../components/Widgets'
import { CATEGORY_INFO } from '../lib/categories'
import { useSite } from '../lib/site'
import { CATEGORIES, formatDate, usePageTitle } from '../lib/utils'
import type { Post } from '../types'

// Carrossel controlado pelo leitor (sem troca automática).
function Hero({ posts }: { posts: Post[] }) {
  const [index, setIndex] = useState(0)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 120])
  const post = posts[index]
  const move = (step: number) => setIndex((index + step + posts.length) % posts.length)

  return (
    <section aria-roledescription="carrossel" aria-label="Destaques" className="relative isolate flex min-h-[520px] items-end overflow-hidden md:min-h-[600px]">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <AnimatePresence initial={false}>
          <motion.div key={post.id} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="absolute inset-0">
            <Cover theme={post.cover} image={post.image} eager />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/75 to-night/20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-night/50 to-transparent" />

      <div className="container-page pb-8 md:pb-12">
        <motion.div key={post.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} aria-live="polite" className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-3 text-xs font-bold uppercase">
            <Badge post={post} />
            <span>{CATEGORIES[post.category]}</span>
            <time dateTime={post.publishedAt} className="text-muted">{formatDate(post.publishedAt)}</time>
          </div>
          <h1 className="font-display text-4xl leading-[1.05] tracking-wide uppercase drop-shadow-lg sm:text-5xl md:text-6xl">{post.title}</h1>
          <p className="mt-4 max-w-xl text-base text-white/85 md:text-lg">{post.excerpt}</p>
          <Link to={`/materia/${post.slug}`} className="btn btn-primary mt-6">
            Ler matéria <ArrowRight className="size-4" />
          </Link>
        </motion.div>

        {posts.length > 1 && (
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => move(-1)} aria-label="Destaque anterior" className="btn btn-ghost size-11 bg-night/50 p-0"><ChevronLeft className="size-5" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Próximo destaque" className="btn btn-ghost size-11 bg-night/50 p-0"><ChevronRight className="size-5" /></button>
            <div className="flex">
              {posts.map((p, i) => (
                <button key={p.id} type="button" onClick={() => setIndex(i)} aria-label={`Destaque ${i + 1}`} aria-current={i === index} className="cursor-pointer px-1 py-4">
                  <span className={`block h-1.5 rounded-full transition-all ${i === index ? 'bg-sunset w-10' : 'w-5 bg-white/30'}`} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function Explore({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="explorar" className="container-page mt-14">
      <h2 id="explorar" className="font-display mb-5 text-3xl tracking-wide uppercase">
        Explore <span className="text-sunset">o mapa do portal</span>
      </h2>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {Object.entries(CATEGORY_INFO).map(([key, { icon: Icon, art }]) => {
          const total = posts.filter((p) => p.category === key).length
          return (
            <motion.li key={key} whileHover={{ y: -4 }}>
              <Link to={`/categoria/${key}`} className="group relative isolate flex aspect-video items-end overflow-hidden rounded-2xl border border-line p-3 hover:border-pink">
                <img src={`/art/${art}.jpg`} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition duration-500 group-hover:scale-110" />
                <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night to-transparent" />
                <span className="flex w-full items-center gap-2">
                  <Icon aria-hidden className="size-5 text-aqua" />
                  <span className="font-display text-lg tracking-wide uppercase">{CATEGORIES[key]}</span>
                  <span className="ml-auto text-xs text-muted">{total}</span>
                </span>
              </Link>
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}

export default function Home() {
  const { posts, settings } = useSite()
  usePageTitle(`${settings.siteName} — Notícias de GTA VI`)

  if (!posts.length) return <p className="container-page py-24 text-center text-muted">Nenhuma matéria publicada ainda.</p>

  const featured = [...posts].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4)
  const latest = posts.filter((p) => p.id !== featured[0].id).slice(0, 10)

  return (
    <>
      <Hero posts={featured} />
      <Ticker />
      <AdSlot slot="leaderboard" className="container-page mt-8" />

      <div className="container-page mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section aria-labelledby="ultimas">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2 id="ultimas" className="font-display text-3xl tracking-wide uppercase">Últimas <span className="text-sunset">de Leonida</span></h2>
            <Link to="/noticias" className="text-sm font-bold whitespace-nowrap text-aqua hover:underline">Ver todas</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {latest.map((post, i) => (
              <Fragment key={post.id}>
                <NewsCard post={post} index={i} />
                {/* Um anúncio nativo após o 4º card (e depois a cada 6) */}
                {(i + 1) % 6 === 4 && <AdSlot slot="infeed" className="sm:col-span-2" />}
              </Fragment>
            ))}
          </div>
        </section>
        <Sidebar />
      </div>
      <Explore posts={posts} />
    </>
  )
}
