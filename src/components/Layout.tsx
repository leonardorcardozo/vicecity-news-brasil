import { ArrowUp, Menu, Rss, Search, X } from 'lucide-react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Suspense, useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { siDiscord, siInstagram, siX, siYoutube } from 'simple-icons'
import { SiteContext, type Consent } from '../lib/site'
import { api, CATEGORIES } from '../lib/utils'
import type { SiteData } from '../types'
import BrandIcon from './BrandIcon'

const CONSENT_KEY = 'vw-consent'
// Ícone do TikTok mantido aqui: o pacote simple-icons não o inclui mais.
const siTiktok = { path: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' }

const SOCIAL = {
  youtube: { icon: siYoutube, label: 'YouTube' },
  instagram: { icon: siInstagram, label: 'Instagram' },
  tiktok: { icon: siTiktok, label: 'TikTok' },
  x: { icon: siX, label: 'X' },
  discord: { icon: siDiscord, label: 'Discord' },
}

export function Logo({ name }: { name: string }) {
  // A última palavra vira a assinatura em segunda linha (ex.: "Brasil").
  const words = name.split(' ')
  const last = words.length > 1 ? words.pop() : ''
  return (
    <Link to="/" translate="no" className="flex min-w-0 items-center gap-3">
      <img src="/brand/mark.svg" alt="" width={48} height={48} className="size-11 shrink-0 sm:size-12" />
      <span className="flex min-w-0 flex-col uppercase">
        <span className="font-display truncate text-xl leading-tight tracking-wide sm:text-3xl">{words.join(' ')}</span>
        {last && <span className="font-display text-xs leading-none tracking-[.55em] text-aqua">{last}</span>}
      </span>
      <span className="sr-only">, início</span>
    </Link>
  )
}

function Header({ name, tagline }: { name: string; tagline: string }) {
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

  const links = Object.entries(CATEGORIES).map(([key, label]) => (
    <NavLink
      key={key}
      to={`/categoria/${key}`}
      className={({ isActive }) =>
        `border-b-2 py-3 text-sm font-semibold whitespace-nowrap transition-colors ${isActive ? 'border-pink text-white' : 'border-transparent text-muted hover:border-line hover:text-white'}`
      }
    >
      {label}
    </NavLink>
  ))

  const searchForm = (
    <form role="search" onSubmit={submit} className="relative w-full lg:w-64">
      <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" />
      <input type="search" name="q" autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar notícias…" aria-label="Buscar notícias" className="field pl-9" />
    </form>
  )

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-night/90 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Logo name={name} />
        <p className="hidden flex-1 border-l border-line pl-4 text-sm text-muted xl:block">{tagline}</p>
        <div className="hidden lg:block">{searchForm}</div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="btn btn-ghost px-3 lg:hidden">
          {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
        </button>
      </div>
      <nav aria-label="Categorias" className="container-page hidden justify-between border-t border-line lg:flex">
        {links}
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="menu-mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden lg:hidden">
            <div className="container-page flex flex-col gap-3 pb-4">
              {searchForm}
              <nav aria-label="Categorias" className="grid grid-cols-2 gap-x-4">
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
          <p className="max-w-md text-xs text-muted">
            Página de fãs, não oficial, sem vínculo com a Rockstar Games. Redatores fictícios. Grand Theft Auto e GTA são marcas de seus respectivos donos. Imagens do jogo © Rockstar Games.
          </p>
        </div>
        <nav aria-label="Institucional" className="flex flex-col items-start text-sm">
          <h2 className="font-display text-lg tracking-wide uppercase">Institucional</h2>
          <Link to="/sobre" className="tap text-muted hover:text-white">Sobre</Link>
          <Link to="/redacao" className="tap text-muted hover:text-white">Redação</Link>
          <Link to="/contato" className="tap text-muted hover:text-white">Contato e anúncios</Link>
          <Link to="/privacidade" className="tap text-muted hover:text-white">Privacidade</Link>
          <Link to="/termos" className="tap text-muted hover:text-white">Termos de uso</Link>
          <button type="button" onClick={onCookies} className="tap cursor-pointer text-muted hover:text-white">Preferências de cookies</button>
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
              <Rss aria-hidden className="size-4" />
            </a>
          </div>
          <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="btn btn-ghost mt-3">
            <ArrowUp aria-hidden className="size-4" /> Voltar ao topo
          </button>
        </div>
      </div>
      <p className="border-t border-line py-4 text-center text-xs text-muted">© {new Date().getFullYear()} {data.settings.siteName}</p>
    </footer>
  )
}

export default function Layout() {
  const [data, setData] = useState<SiteData | null>(null)
  const [error, setError] = useState('')
  const [consent, setConsentState] = useState<Consent>(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(CONSENT_KEY)
    } catch {
      // Navegador sem armazenamento: o aviso volta a aparecer.
    }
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
    try {
      if (value) localStorage.setItem(CONSENT_KEY, value)
      else localStorage.removeItem(CONSENT_KEY)
    } catch {
      // Sem armazenamento, a escolha vale só nesta visita.
    }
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
      <Header name={data.settings.siteName} tagline={data.settings.tagline} />
      <main id="conteudo">
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer data={data} onCookies={() => setConsent(null)} />
      <AnimatePresence>
        {consent === null && (
          <motion.div role="region" aria-label="Aviso de cookies" initial={{ y: 120, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 120, opacity: 0 }} className="card fixed inset-x-3 bottom-[max(.75rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-3xl flex-col gap-3 p-4 shadow-2xl sm:flex-row sm:items-center">
            <p className="flex-1 text-sm text-muted">
              Usamos cookies para publicidade e para melhorar o site. Você escolhe se os anúncios podem ser personalizados. <Link to="/privacidade" className="tap text-aqua underline">Saiba mais</Link>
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
