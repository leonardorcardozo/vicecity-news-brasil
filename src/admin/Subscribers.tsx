import { Download, Trash2 } from 'lucide-react'
import { api, formatDate } from '../lib/utils'
import type { AdminProps } from './Admin'
import { Title } from './ui'

export default function Subscribers({ data, reload }: AdminProps) {
  const exportCsv = () => {
    // O prefixo ' impede que planilhas interpretem o valor como fórmula.
    const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`
    const csv = ['email,inscrito_em', ...data.subscribers.map((s) => `${cell(s.email)},${cell(s.createdAt)}`)].join('\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    link.download = 'assinantes.csv'
    link.click()
    URL.revokeObjectURL(link.href)
  }

  const remove = async (email: string) => {
    if (!window.confirm(`Remover ${email} da lista?`)) return
    await api(`/api/admin/subscribers/${encodeURIComponent(email)}`, 'DELETE')
    await reload()
  }

  return (
    <>
      <Title action={<button type="button" onClick={exportCsv} disabled={!data.subscribers.length} className="btn btn-ghost"><Download className="size-4" /> Exportar CSV</button>}>
        Assinantes
      </Title>
      <ul className="card max-w-3xl divide-y divide-line">
        {data.subscribers.map((s) => (
          <li key={s.email} className="flex items-center gap-3 p-4">
            <span className="min-w-0 flex-1 truncate">{s.email}</span>
            <span className="text-xs text-muted">{formatDate(s.createdAt)}</span>
            <button type="button" onClick={() => remove(s.email)} aria-label={`Remover ${s.email}`} className="btn btn-ghost size-11 p-0 text-orange"><Trash2 className="size-4" /></button>
          </li>
        ))}
        {!data.subscribers.length && <li className="p-8 text-center text-muted">Ninguém se inscreveu ainda.</li>}
      </ul>
    </>
  )
}
