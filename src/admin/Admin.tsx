import { ExternalLink, LayoutDashboard, LogOut, Megaphone, Newspaper, Settings, Users } from 'lucide-react'
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router'
import { api, usePageTitle } from '../lib/utils'
import type { AdminData } from '../types'
import AdsManager from './AdsManager'
import Dashboard from './Dashboard'
import Editor from './Editor'
import Posts from './Posts'
import SettingsPage from './SettingsPage'
import Subscribers from './Subscribers'

export interface AdminProps {
  data: AdminData
  reload: () => Promise<void>
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api('/api/admin/login', 'POST', { password })
      onLogin()
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center p-4">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-6">
        <h1 className="font-display text-sunset text-3xl tracking-wide uppercase">Painel do portal</h1>
        <label className="block space-y-1 text-sm font-semibold">
          Senha de administrador
          <input type="password" required autoFocus autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" />
        </label>
        <p role="alert" className="text-sm text-orange">{error}</p>
        <button type="submit" disabled={busy} className="btn btn-primary w-full">{busy ? 'Entrando…' : 'Entrar'}</button>
        <Link to="/" className="block text-center text-sm text-muted hover:text-white">Voltar ao site</Link>
      </form>
    </main>
  )
}

const NAV = [
  { to: '/admin', label: 'Visão geral', icon: LayoutDashboard },
  { to: '/admin/materias', label: 'Matérias', icon: Newspaper },
  { to: '/admin/anuncios', label: 'Anúncios', icon: Megaphone },
  { to: '/admin/assinantes', label: 'Assinantes', icon: Users },
  { to: '/admin/config', label: 'Configurações', icon: Settings },
]

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null)
  const [data, setData] = useState<AdminData | null>(null)
  const [error, setError] = useState('')
  usePageTitle('Painel do portal')

  const reload = useCallback(async () => {
    try {
      setData(await api<AdminData>('/api/admin/data'))
      setLoggedIn(true)
      setError('')
    } catch (e) {
      const session = await api<{ loggedIn: boolean }>('/api/admin/session').catch(() => null)
      if (session && !session.loggedIn) setLoggedIn(false)
      else setError((e as Error).message)
    }
  }, [])

  useEffect(() => {
    api<{ loggedIn: boolean }>('/api/admin/session')
      .then((s) => (s.loggedIn ? reload() : setLoggedIn(false)))
      .catch((e: Error) => setError(e.message))
  }, [reload])

  // Atualiza os dados ao trocar de seção (novos assinantes e visualizações).
  const { pathname } = useLocation()
  useEffect(() => {
    if (loggedIn) reload()
  }, [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  const logout = async () => {
    await api('/api/admin/logout', 'POST')
    setData(null)
    setLoggedIn(false)
  }

  if (error) return <p role="alert" className="p-8 text-orange">{error}</p>
  if (loggedIn === false) return <Login onLogin={reload} />
  if (!data) return <p className="p-8 text-muted">Carregando…</p>

  const props: AdminProps = { data, reload }

  return (
    <div className="min-h-screen md:grid md:grid-cols-[230px_minmax(0,1fr)]">
      <aside className="flex flex-col gap-1 border-line bg-panel/60 p-3 md:sticky md:top-0 md:h-screen md:border-r">
        <p className="font-display text-sunset px-3 py-2 text-2xl uppercase">{data.settings.siteName}</p>
        <nav aria-label="Painel" className="flex gap-1 overflow-x-auto md:flex-col">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/admin'} className={({ isActive }) => `flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold whitespace-nowrap ${isActive ? 'bg-white text-night' : 'text-muted hover:bg-white/10'}`}>
              <Icon className="size-4" /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex gap-2 md:mt-auto md:flex-col">
          <a href="/" target="_blank" rel="noopener" className="btn btn-ghost"><ExternalLink className="size-4" /> Ver site</a>
          <button type="button" onClick={logout} className="btn btn-ghost"><LogOut className="size-4" /> Sair</button>
        </div>
      </aside>
      <main className="min-w-0 p-4 md:p-8">
        <Routes>
          <Route index element={<Dashboard {...props} />} />
          <Route path="materias" element={<Posts {...props} />} />
          <Route path="materias/:id" element={<Editor {...props} />} />
          <Route path="anuncios" element={<AdsManager {...props} />} />
          <Route path="assinantes" element={<Subscribers {...props} />} />
          <Route path="config" element={<SettingsPage {...props} />} />
        </Routes>
      </main>
    </div>
  )
}
