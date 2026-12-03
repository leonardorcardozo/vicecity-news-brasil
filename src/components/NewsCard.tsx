import { Link } from 'react-router'
import { CATEGORIES, formatDate, readingTime, VERIFICATION } from '../lib/utils'
import type { Post } from '../types'
import Cover from './Cover'

export function Badge({ post }: { post: Post }) {
  const v = VERIFICATION[post.verification]
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase ${v.className}`}>{v.label}</span>
}

export default function NewsCard({ post }: { post: Post }) {
  return (
    <article className="group relative flex min-w-0 flex-col">
      <div className="aspect-video overflow-hidden rounded-lg border border-line group-hover:border-pink">
        <Cover theme={post.cover} image={post.image} className="transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <Badge post={post} />
        <span className="font-semibold text-pink">{CATEGORIES[post.category] ?? post.category}</span>
      </div>
      <h3 className="font-display mt-2 text-2xl leading-tight tracking-wide break-words">
        {/* O link cobre o bloco inteiro */}
        <Link to={`/materia/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-pink">
          {post.title}
        </Link>
      </h3>
      <p className="mt-1 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
      <p className="mt-2 text-xs text-muted">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>, {readingTime(post)} min de leitura
      </p>
    </article>
  )
}
