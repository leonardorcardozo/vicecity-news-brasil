import { motion } from 'motion/react'
import { Link } from 'react-router'
import { CATEGORIES, formatDate, readingTime, VERIFICATION } from '../lib/utils'
import type { Post } from '../types'
import Cover from './Cover'

export function Badge({ post }: { post: Post }) {
  const v = VERIFICATION[post.verification]
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase ${v.className}`}>{v.label}</span>
}

export default function NewsCard({ post, index = 0 }: { post: Post; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 3) * 0.08 }}
      whileHover={{ y: -6 }}
      className="card group relative flex flex-col overflow-hidden hover:border-pink/70"
    >
      <div className="aspect-video overflow-hidden">
        <Cover theme={post.cover} image={post.image} className="transition duration-500 group-hover:scale-110" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <Badge post={post} />
          <span className="text-xs font-bold text-pink uppercase">{CATEGORIES[post.category] ?? post.category}</span>
        </div>
        <h3 className="font-display text-xl leading-tight tracking-wide">
          {/* O link cobre o card inteiro */}
          <Link to={`/materia/${post.slug}`} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{post.excerpt}</p>
        <p className="mt-auto pt-2 text-xs text-muted/70">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {readingTime(post)} min de leitura
        </p>
      </div>
    </motion.article>
  )
}
