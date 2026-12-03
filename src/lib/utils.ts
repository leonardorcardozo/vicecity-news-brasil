import { useEffect, useState } from 'react'
import type { Post, Verification } from '../types'

export async function api<T>(url: string, method = 'GET', body?: unknown): Promise<T> {
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error || 'Não foi possível falar com o servidor.')
  return data as T
}

export const CATEGORIES: Record<string, string> = {
  noticias: 'Notícias',
  online: 'Online',
  guias: 'Guias',
  mapa: 'Mapa',
  personagens: 'Personagens',
  veiculos: 'Veículos',
  rockstar: 'Do Lado de Lá',
  rumores: 'Boca do Povo',
}

export const VERIFICATION: Record<Verification, { label: string; className: string }> = {
  confirmado: { label: 'Confirmado', className: 'bg-aqua text-night' },
  rumor: { label: 'Rumor', className: 'bg-orange text-night' },
  analise: { label: 'Análise', className: 'bg-violet text-white' },
  guia: { label: 'Guia', className: 'bg-white text-night' },
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })

export const readingTime = (post: Post) => Math.max(1, Math.round(post.content.split(/\s+/).length / 200))

export const search = (posts: Post[], query: string) => {
  const norm = (v: string) => v.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const q = norm(query.trim())
  if (!q) return posts
  return posts.filter((p) => norm(`${p.title} ${p.excerpt} ${p.tags.join(' ')}`).includes(q))
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}

export function useNow(interval = 1000) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), interval)
    return () => clearInterval(id)
  }, [interval])
  return now
}

export const PROSE = 'prose prose-invert max-w-none prose-headings:font-display prose-headings:font-normal prose-headings:tracking-wide prose-a:text-aqua prose-strong:text-pink'
