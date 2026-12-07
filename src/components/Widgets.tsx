import { Flame, Mail, Pause, Play } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useSite } from '../lib/site'
import { api, useNow } from '../lib/utils'
import AdSlot from './AdSlot'

export function Ticker() {
  const { settings } = useSite()
  const [paused, setPaused] = useState(false)
  if (!settings.ticker.length) return null
  const items = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {settings.ticker.map((item) => (
        <li key={item} className="flex items-center gap-6 pr-6 text-sm font-bold whitespace-nowrap">
          {item}
          <span aria-hidden className="sun size-3 brightness-0" />
        </li>
      ))}
    </ul>
  )
  return (
    <div aria-label="Avisos da cidade" role="region" className="bg-sunset flex items-center text-night">
      <div className="min-w-0 flex-1 overflow-hidden py-2 pl-4">
        <div className={`animate-marquee flex w-max hover:[animation-play-state:paused] ${paused ? '[animation-play-state:paused]' : ''}`}>
          {items(false)}
          {items(true)}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? 'Retomar avisos' : 'Pausar avisos'} className="grid size-11 shrink-0 cursor-pointer place-items-center bg-night text-white">
        {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
      </button>
    </div>
  )
}

export function Countdown() {
  const { settings } = useSite()
  const now = useNow()
  const target = Date.parse(settings.event.date)
  if (!settings.event.label || Number.isNaN(target)) return null

  const left = Math.max(0, Math.floor((target - now) / 1000))
  const parts = [
    ['dias', Math.floor(left / 86400)],
    ['horas', Math.floor((left % 86400) / 3600)],
    ['min', Math.floor((left % 3600) / 60)],
    ['seg', left % 60],
  ] as const

  return (
    <section aria-label="Contagem regressiva" className="card relative overflow-hidden p-5 text-center">
      <div aria-hidden className="bg-sunset absolute inset-x-0 top-0 h-1" />
      <p className="text-sm font-bold text-aqua">{left ? 'Contagem regressiva' : 'Já disponível'}</p>
      <h2 className="font-display mt-1 text-xl tracking-wide">{settings.event.label}</h2>
      {left > 0 && (
        <div role="timer" className="mt-4 grid grid-cols-4 gap-2">
          {parts.map(([label, value]) => (
            <div key={label} className="rounded-xl bg-night/70 py-3">
              <span className="font-display text-sunset block text-3xl tabular-nums">{String(value).padStart(2, '0')}</span>
              <span className="text-xs font-semibold text-muted">{label}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export function Trending() {
  const { posts } = useSite()
  const top = [...posts].sort((a, b) => b.views - a.views).slice(0, 5)
  return (
    <section className="card p-5">
      <h2 className="font-display flex items-center gap-2 text-xl tracking-wide uppercase">
        <Flame aria-hidden className="size-5 text-orange" /> Em alta
      </h2>
      <ol className="mt-3 divide-y divide-line">
        {top.map((post, i) => (
          <li key={post.id} className="flex gap-3 py-3">
            <span aria-hidden className="font-display text-sunset text-3xl leading-none">{i + 1}</span>
            <Link to={`/materia/${post.slug}`} className="text-sm font-semibold hover:text-pink">{post.title}</Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [state, setState] = useState<{ type: 'idle' | 'sending' | 'ok' | 'error'; message?: string }>({ type: 'idle' })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setState({ type: 'sending' })
    try {
      await api('/api/newsletter', 'POST', { email, consent })
      setState({ type: 'ok', message: 'Pronto! Você está na lista.' })
      setEmail('')
    } catch (error) {
      setState({ type: 'error', message: (error as Error).message })
    }
  }

  return (
    <section className="card p-5">
      <h2 className="font-display flex items-center gap-2 text-xl tracking-wide uppercase">
        <Mail aria-hidden className="size-5 text-aqua" /> Rádio Leonida
      </h2>
      <p className="mt-1 text-sm text-muted">O resumo da semana em Leonida no seu e-mail.</p>
      <form onSubmit={submit} className="mt-3 space-y-3">
        <input type="email" name="email" required autoComplete="email" spellCheck={false} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@exemplo.com…" aria-label="Seu e-mail" className="field" />
        <label className="flex items-start gap-2 text-xs text-muted">
          <input type="checkbox" name="consent" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-5 accent-pink" />
          <span>
            Aceito receber e-mails conforme a <Link to="/privacidade" className="text-aqua underline">política de privacidade</Link>.
          </span>
        </label>
        <button type="submit" disabled={state.type === 'sending'} className="btn btn-primary w-full">
          {state.type === 'sending' ? 'Enviando…' : 'Quero receber'}
        </button>
        <p aria-live="polite" className={`text-sm ${state.type === 'error' ? 'text-orange' : 'text-aqua'}`}>{state.message}</p>
      </form>
    </section>
  )
}

export function Sidebar() {
  return (
    <div className="flex flex-col gap-6">
      <Countdown />
      <Trending />
      <Newsletter />
      {/* Último item da coluna, para poder ficar fixo sem cobrir os widgets */}
      <div className="sticky top-32 hidden lg:block">
        <AdSlot slot="sidebar" />
      </div>
    </div>
  )
}
