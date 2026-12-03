import { motion } from 'motion/react'
import { Link } from 'react-router'
import type { AdminProps } from './Admin'
import { Title } from './ui'

export default function Dashboard({ data }: AdminProps) {
  const published = data.posts.filter((p) => p.status === 'published')
  const views = data.posts.reduce((sum, p) => sum + p.views, 0)
  const top = [...published].sort((a, b) => b.views - a.views).slice(0, 6)
  const max = Math.max(1, ...top.map((p) => p.views))

  const stats = [
    ['Publicadas', published.length],
    ['Rascunhos', data.posts.length - published.length],
    ['Visualizações', views],
    ['Assinantes', data.subscribers.length],
  ] as const

  const checklist = [
    [Boolean(data.ads.publisherId), 'Informar o ID do editor do AdSense', '/admin/anuncios'],
    [Object.values(data.ads.slots).some((s) => s.slotId), 'Cadastrar os IDs dos blocos de anúncio', '/admin/anuncios'],
    [!data.ads.testMode, 'Desligar o modo de teste dos anúncios', '/admin/anuncios'],
    [!data.settings.contactEmail.includes('seudominio'), 'Trocar o e-mail de contato', '/admin/config'],
  ] as const

  return (
    <>
      <Title action={<Link to="/admin/materias/nova" className="btn btn-primary">Nova matéria</Link>}>Visão geral</Title>
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map(([label, value], i) => (
          <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="card p-5">
            <p className="text-xs font-bold text-muted uppercase">{label}</p>
            <p className="font-display text-sunset text-4xl tabular-nums">{value.toLocaleString('pt-BR')}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="card p-5">
          <h2 className="mb-4 font-bold">Mais lidas</h2>
          <ul className="space-y-3">
            {top.map((p) => (
              <li key={p.id}>
                <div className="flex justify-between gap-3 text-sm">
                  <Link to={`/admin/materias/${p.id}`} className="truncate hover:text-pink">{p.title}</Link>
                  <span className="tabular-nums text-muted">{p.views}</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-night">
                  <motion.div className="bg-sunset h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${(p.views / max) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="card p-5">
          <h2 className="mb-4 font-bold">Pronto para monetizar?</h2>
          <ul className="space-y-3 text-sm">
            {checklist.map(([done, label, to]) => (
              <li key={label} className="flex items-center gap-3">
                <span aria-hidden className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${done ? 'bg-aqua text-night' : 'border border-line'}`}>{done ? '✓' : ''}</span>
                <Link to={to} className={done ? 'text-muted line-through' : 'hover:text-pink'}>
                  {label}<span className="sr-only">{done ? ' (feito)' : ' (pendente)'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
