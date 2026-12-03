import { ArrowUp, Menu, Rss, Search, X } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Suspense, useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { siDiscord, siInstagram, siX, siYoutube } from 'simple-icons'
import { CATEGORY_INFO } from '../lib/categories'
import { SiteContext, type Consent } from '../lib/site'
import { api, CATEGORIES } from '../lib/utils'
import type { SiteData } from '../types'
import BrandIcon from './BrandIcon'

const CONSENT_KEY = 'vw-consent'
const SOCIAL = {
  youtube: { icon: siYoutube, label: 'YouTube' },
  instagram: { icon: siInstagram, label: 'Instagram' },
  x: { icon: siX, label: 'X' },
  discord: { icon: siDiscord, label: 'Discord' },
}

export function Logo({ name }: { name: string }) {
  // A última palavra vira a assinatura em segunda linha (ex.: "BRASIL").
  const words = name.split(" ")
  const last = words.length > 1 ? words.pop() : ""
  return (
    <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={`${name} — início`}>
      <img src="/favicon.svg" alt="" width={40} height={40} className="size-10" />
      <span className="flex flex-col uppercase">
        <span className="font-display text-sunset text-xl leading-tight tracking-wide sm:text-2xl">{words.join(" ")}</span>
        {last && <span className="text-[10px] leading-none font-extrabold tracking-[.5em] text-aqua">{last}</span>}
      </span>
    </Link>
  )
}

function Header({ name }: { name: string }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    setOpen(false)
  }, [location])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    navigate(`/noticias?q=${encodeURIComponent(query.trim())}`)
    setQuery('')
  }

  const links = Object.entries(CATEGORIES).map(([key, label]) => {
    const Icon = CATEGORY_INFO[key].icon
    return (
    <NavLink
      key={key}
      to={`/categoria/${key}`}
      className={({ isActive }) =>
        `flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold whitespace-nowrap transition ${isActive ? 'bg-white text-night' : 'text-muted hover:bg-white/10 hover:text-white'}`
      }
    >
      <Icon aria-hidden className="size-4" />
      {label}
    </NavLink>
    )
  })

  const searchForm = (
    <form role="search" onSubmit={submit} className="relative w-full lg:w-64">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar notícias" aria-label="Buscar notícias" className="field pl-9" />
    </form>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-night/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo name={name} />
        <div className="hidden lg:block">{searchForm}</div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="btn btn-ghost px-3 lg:hidden">
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      <nav aria-label="Categorias" className="container-page hidden gap-1 pb-2 lg:flex">
        {links}
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="menu-mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
            <div className="container-page flex flex-col gap-3 pb-4">
              {searchForm}
              <nav aria-label="Categorias" className="grid grid-cols-2 gap-1">
                {links}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.div aria-hidden className="bg-sunset absolute bottom-0 left-0 h-0.5 w-full origin-left" style={{ scaleX: progress }} />
    </header>
  )
}

function Footer({ data, onCookies }: { data: SiteData; onCookies: () => void }) {
  const social = Object.entries(data.settings.social).filter(([, url]) => url)
  return (
    <footer className="mt-20 border-t border-line bg-panel/50">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo name={data.settings.siteName} />
          <p className="max-w-md text-sm text-muted">{data.settings.tagline}</p>
          <p className="max-w-md text-xs text-muted/70">
            Site de fãs, independente. Não é afiliado, patrocinado nem endossado pela Rockstar Games ou pela Take-Two Interactive. Grand Theft Auto e GTA são marcas de seus respectivos donos. Imagens do jogo © Rockstar Games.
          </p>
        </div>
        <nav aria-label="Institucional" className="flex flex-col items-start gap-2 text-sm">
          <h2 className="font-display text-lg tracking-wide uppercase">Institucional</h2>
          <Link to="/sobre" className="text-muted hover:text-white">Sobre</Link>
          <Link to="/contato" className="text-muted hover:text-white">Contato e anúncios</Link>
          <Link to="/privacidade" className="text-muted hover:text-white">Privacidade</Link>
          <Link to="/termos" className="text-muted hover:text-white">Termos de uso</Link>
          <button type="button" onClick={onCookies} className="cursor-pointer text-muted hover:text-white">Preferências de cookies</button>
        </nav>
        <div className="flex flex-col items-start gap-2 text-sm">
          <h2 className="font-display text-lg tracking-wide uppercase">Siga</h2>
          <div className="flex flex-wrap gap-2">
            {social.map(([key, url]) => {
              const item = SOCIAL[key as keyof typeof SOCIAL]
              return (
                <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label} className="btn btn-ghost size-11 p-0">
                  <BrandIcon icon={item.icon} />
                </a>
              )
            })}
            <a href="/rss.xml" aria-label="Feed RSS" title="Feed RSS" className="btn btn-ghost size-11 p-0">
              <Rss className="size-4" />
            </a>
          </div>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="btn btn-ghost mt-3">
            <ArrowUp className="size-4" /> Voltar ao topo
          </button>
        </div>
      </div>
      <p className="border-t border-line py-4 text-center text-xs text-muted/70">© {new Date().getFullYear()} {data.settings.siteName}</p>
    </footer>
  )
}

export default function Layout() {
  const [data, setData] = useState<SiteData | null>(null)
  const [error, setError] = useState('')
  const [consent, setConsentState] = useState<Consent>(() => {
    const stored = localStorage.getItem(CONSENT_KEY)
    return stored === 'granted' || stored === 'denied' ? stored : null
  })
  const { pathname } = useLocation()

  const load = useCallback(() => {
    setError('')
    api<SiteData>('/api/site').then(setData).catch((e: Error) => setError(e.message))
  }, [])

  useEffect(load, [load])
  // Com chaves: scrollTo retorna uma Promise em navegadores novos, e um efeito não pode devolvê-la.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const setConsent = (value: Consent) => {
    if (value) localStorage.setItem(CONSENT_KEY, value)
    else localStorage.removeItem(CONSENT_KEY)
    setConsentState(value)
  }

  if (error) {
    return (
      <div role="alert" className="grid min-h-screen place-content-center gap-4 p-6 text-center">
        <p>{error}</p>
        <button type="button" onClick={load} className="btn btn-primary">Tentar novamente</button>
      </div>
    )
  }

  if (!data) {
    return (
      <div aria-busy="true" aria-label="Carregando" className="container-page animate-pulse space-y-6 py-6">
        <div className="h-16 rounded-xl bg-panel" />
        <div className="h-[55vh] rounded-2xl bg-panel" />
        <div className="grid gap-6 md:grid-cols-3">
          {[0, 1, 2].map((i) => <div key={i} className="h-60 rounded-2xl bg-panel" />)}
        </div>
      </div>
    )
  }

  return (
    <SiteContext.Provider value={{ ...data, consent, setConsent }}>
      <a href="#conteudo" className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50">Pular para o conteúdo</a>
      <Header name={data.settings.siteName} />
      <motion.main id="conteudo" key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </motion.main>
      <Footer data={data} onCookies={() => setConsent(null)} />
      <AnimatePresence>
        {consent === null && (
          <motion.div role="region" aria-label="Aviso de cookies" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} className="card fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-3xl flex-col gap-3 p-4 shadow-2xl sm:flex-row sm:items-center">
            <p className="flex-1 text-sm text-muted">
              Usamos cookies para publicidade e para melhorar o site. Você escolhe se os anúncios podem ser personalizados. <Link to="/privacidade" className="text-aqua underline">Saiba mais</Link>
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setConsent('denied')} className="btn btn-ghost flex-1">Recusar</button>
              <button type="button" onClick={() => setConsent('granted')} className="btn btn-primary flex-1">Aceitar</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SiteContext.Provider>
  )
}
