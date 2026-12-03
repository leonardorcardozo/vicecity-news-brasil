// Imagem dentro da matéria: legenda, crédito e clique para ampliar.
// Usa <span> porque o Markdown coloca imagens dentro de parágrafos.
import { Maximize2 } from 'lucide-react'
import type { ComponentProps } from 'react'
import type { Components } from 'react-markdown'

function Figure({ src, alt }: ComponentProps<'img'>) {
  if (typeof src !== 'string' || !src) return null
  const official = src.startsWith('/img/rockstar/') || src.startsWith('/img/mapas/')
  return (
    <span className="not-prose my-6 block">
      <a href={src} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-xl border border-line">
        <img src={src} alt={alt ?? ''} loading="lazy" className="block h-auto w-full" />
        <span className="absolute right-2 bottom-2 flex items-center gap-1.5 rounded-full bg-night/85 px-3 py-1.5 text-xs font-bold">
          <Maximize2 aria-hidden className="size-3.5" /> Ampliar
        </span>
      </a>
      <span className="mt-2 block text-xs leading-relaxed text-muted">
        {alt}
        {official && <span className="text-muted/70"> · Imagem: Rockstar Games</span>}
      </span>
    </span>
  )
}

export const MARKDOWN: Components = { img: Figure }
