import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { api, CATEGORIES, formatDate, search } from '../lib/utils'
import type { Post } from '../types'
import type { AdminProps } from './Admin'
import { Status, Title } from './ui'

export default function Posts({ data, reload }: AdminProps) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null)

  const posts = search(data.posts, query)
    .filter((p) => filter === 'all' || p.status === filter)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt))

  const run = async (action: () => Promise<unknown>, message: string) => {
    try {
      await action()
      await reload()
      setStatus({ ok: true, message })
    } catch (e) {
      setStatus({ ok: false, message: (e as Error).message })
    }
  }

  const toggle = (post: Post) => {
    const next = post.status === 'published' ? 'draft' : 'published'
    run(() => api(`/api/admin/posts/${post.id}`, 'PUT', { ...post, status: next }), next === 'published' ? 'Matéria publicada.' : 'Matéria movida para rascunho.')
  }

  const remove = (post: Post) => {
    if (!window.confirm(`Excluir "${post.title}"? Essa ação não pode ser desfeita.`)) return
    run(() => api(`/api/admin/posts/${post.id}`, 'DELETE'), 'Matéria excluída.')
  }

  return (
    <>
      <Title action={<Link to="/admin/materias/nova" className="btn btn-primary">Nova matéria</Link>}>Matérias</Title>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por título ou tag" aria-label="Buscar matérias" className="field" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filtrar por status" className="field sm:w-48">
          <option value="all">Todas</option>
          <option value="published">Publicadas</option>
          <option value="draft">Rascunhos</option>
        </select>
      </div>
      <Status state={status} />
      <ul className="card mt-2 divide-y divide-line">
        {posts.map((post) => (
          <li key={post.id} className="flex flex-wrap items-center gap-3 p-4">
            <div className="min-w-0 flex-1 basis-60">
              <p className="font-semibold">{post.title}</p>
              <p className="text-xs text-muted">
                {CATEGORIES[post.category] ?? post.category} · {formatDate(post.publishedAt)} · {post.views} views
                {post.status === 'published' && Date.parse(post.publishedAt) > Date.now() && ' · agendada'}
              </p>
            </div>
            <button type="button" onClick={() => toggle(post)} aria-label={`${post.status === 'published' ? 'Despublicar' : 'Publicar'} ${post.title}`} className={`btn min-w-32 ${post.status === 'published' ? 'bg-aqua/15 text-aqua' : 'bg-orange/15 text-orange'}`}>
              {post.status === 'published' ? 'Publicada' : 'Rascunho'}
            </button>
            <Link to={`/admin/materias/${post.id}`} aria-label={`Editar ${post.title}`} className="btn btn-ghost size-11 p-0"><Pencil className="size-4" /></Link>
            <button type="button" onClick={() => remove(post)} aria-label={`Excluir ${post.title}`} className="btn btn-ghost size-11 p-0 text-orange"><Trash2 className="size-4" /></button>
          </li>
        ))}
        {!posts.length && <li className="p-8 text-center text-muted">Nenhuma matéria encontrada.</li>}
      </ul>
    </>
  )
}
