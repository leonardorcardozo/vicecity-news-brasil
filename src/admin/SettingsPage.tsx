import { useState, type FormEvent } from 'react'
import { api } from '../lib/utils'
import type { Settings } from '../types'
import type { AdminProps } from './Admin'
import { Field, Status, Title } from './ui'

export default function SettingsPage({ data, reload }: AdminProps) {
  const [form, setForm] = useState<Settings>({ ...data.settings, social: { youtube: '', instagram: '', tiktok: '', x: '', discord: '', ...data.settings.social } })
  const [ticker, setTicker] = useState(data.settings.ticker.join('\n'))
  const [date, setDate] = useState(() => {
    const d = new Date(data.settings.event.date)
    return Number.isNaN(d.getTime()) ? '' : new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
  })
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null)

  const update = (patch: Partial<Settings>) => {
    setForm({ ...form, ...patch })
    setStatus(null)
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    try {
      await api('/api/admin/settings', 'PUT', {
        ...form,
        ticker: ticker.split('\n'),
        event: { label: form.event.label, date: date ? new Date(date).toISOString() : '' },
      })
      await reload()
      setStatus({ ok: true, message: 'Configurações salvas.' })
    } catch (e) {
      setStatus({ ok: false, message: (e as Error).message })
    }
  }

  return (
    <form onSubmit={submit} className="max-w-3xl space-y-6">
      <Title action={<button type="submit" className="btn btn-primary">Salvar</button>}>Configurações</Title>
      <Status state={status} />
      <section className="card space-y-3 p-5">
        <Field label="Nome do portal"><input required maxLength={30} value={form.siteName} onChange={(e) => update({ siteName: e.target.value })} className="field" /></Field>
        <Field label="Slogan"><input maxLength={140} value={form.tagline} onChange={(e) => update({ tagline: e.target.value })} className="field" /></Field>
        <Field label="E-mail de contato"><input type="email" value={form.contactEmail} onChange={(e) => update({ contactEmail: e.target.value })} className="field" /></Field>
        <Field label="Faixa de últimas notícias" hint="Uma frase por linha (máximo 8)."><textarea rows={5} value={ticker} onChange={(e) => { setTicker(e.target.value); setStatus(null) }} className="field" /></Field>
      </section>
      <section className="card space-y-3 p-5">
        <h2 className="font-bold">Contagem regressiva</h2>
        <Field label="Nome do evento" hint="Deixe vazio para ocultar."><input value={form.event.label} onChange={(e) => update({ event: { ...form.event, label: e.target.value } })} className="field" /></Field>
        <Field label="Data e hora"><input type="datetime-local" value={date} onChange={(e) => { setDate(e.target.value); setStatus(null) }} className="field" /></Field>
      </section>
      <section className="card space-y-3 p-5">
        <h2 className="font-bold">Redes sociais</h2>
        {(['youtube', 'instagram', 'tiktok', 'x', 'discord'] as (keyof Settings['social'])[]).map((key) => (
          <Field key={key} label={key.toUpperCase()}>
            <input type="url" value={form.social[key]} onChange={(e) => update({ social: { ...form.social, [key]: e.target.value } })} placeholder="https://…" className="field" />
          </Field>
        ))}
      </section>
    </form>
  )
}
