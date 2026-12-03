import { Fragment, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import AdSlot from '../components/AdSlot'
import NewsCard from '../components/NewsCard'
import { Sidebar } from '../components/Widgets'
import { CATEGORY_INFO } from '../lib/categories'
import { useSite } from '../lib/site'
import { CATEGORIES, search, usePageTitle } from '../lib/utils'

const PAGE = 8

export default function Listing() {
  const { category = '' } = useParams()
  const [params] = useSearchParams()
  const query = params.get('q') ?? ''
  const { posts, settings } = useSite()
  const [shown, setShown] = useState({ key: '', count: PAGE })
  const listKey = `${category}?${query}`
  const visible = shown.key === listKey ? shown.count : PAGE

  const title = query ? `Busca: “${query}”` : category ? (CATEGORIES[category] ?? category) : 'Todas as notícias'
  usePageTitle(`${title} | ${settings.siteName}`)

  const results = search(category ? posts.filter((p) => p.category === category) : posts, query)

  const info = CATEGORY_INFO[category || 'noticias']
  const Icon = info?.icon

  return (
    <div className="container-page grid gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_300px]">
      <section>
        <header className="relative isolate mb-6 flex min-h-44 flex-col justify-end overflow-hidden rounded-lg border border-line p-5">
          {info && <img src={`/art/${info.art}.jpg`} alt="" width={1280} height={720} className="absolute inset-0 -z-20 size-full object-cover" />}
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-transparent" />
          <h1 className="font-display flex items-center gap-3 text-4xl tracking-wide uppercase">
            {Icon && <Icon aria-hidden className="size-8 text-aqua" />}
            {title}
          </h1>
          {info && !query && category && <p className="text-sm text-white/85">{info.description}</p>}
          <p aria-live="polite" className="text-sm text-muted">{results.length} {results.length === 1 ? 'matéria' : 'matérias'}</p>
        </header>
        <AdSlot slot="leaderboard" className="mb-6" />
        {results.length ? (
          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2">
            {results.slice(0, visible).map((post, i) => (
              <Fragment key={post.id}>
                <NewsCard post={post} />
                {(i + 1) % 6 === 4 && <AdSlot slot="infeed" className="sm:col-span-2" />}
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="card p-8 text-center">
            <p className="text-muted">{query ? 'Nenhuma matéria com esses termos. Tente outra palavra.' : 'Ainda não há matérias nesta seção.'}</p>
            <Link to="/noticias" className="btn btn-primary mt-4">Ver todas as notícias</Link>
          </div>
        )}
        {results.length > visible && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setShown({ key: listKey, count: visible + PAGE })} className="btn btn-ghost">Carregar mais</button>
          </div>
        )}
      </section>
      <Sidebar />
    </div>
  )
}
