/**
 * Espaços de anúncio (Google AdSense).
 * - Altura reservada antes do carregamento, para não causar CLS.
 * - Carregamento preguiçoso: o anúncio só é pedido perto da área visível.
 * - Identificados como "Publicidade".
 * - Em modo de teste (ou sem IDs) mostram um placeholder e nada é enviado ao Google.
 */
import { useEffect, useRef, useState } from 'react'
import { useSite } from '../lib/site'
import type { SlotKey } from '../types'

declare global {
  interface Window {
    adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number }
  }
}

export const SLOTS: Record<SlotKey, { name: string; size: string; box: string; format: string; layout?: string; hint: string }> = {
  leaderboard: { name: 'Topo (leaderboard)', size: 'Responsivo · 970×90', box: 'min-h-[100px]', format: 'horizontal', hint: 'Abaixo do destaque principal: alta visibilidade sem empurrar a manchete.' },
  infeed: { name: 'No feed (nativo)', size: 'Fluido', box: 'min-h-[250px]', format: 'fluid', hint: 'Entre os cards de notícias, com o mesmo ritmo visual do conteúdo.' },
  sidebar: { name: 'Lateral fixa', size: '300×600', box: 'min-h-[600px]', format: 'vertical', hint: 'Acompanha a rolagem no desktop. Maior tempo em tela (viewability).' },
  inArticle: { name: 'Dentro da matéria', size: 'Fluido', box: 'min-h-[280px]', format: 'fluid', layout: 'in-article', hint: 'Após a primeira seção do texto, quando o leitor já está engajado.' },
  articleEnd: { name: 'Fim da matéria', size: 'Responsivo', box: 'min-h-[280px]', format: 'autorelaxed', hint: 'Entre o fim do texto e as relacionadas.' },
}

function loadAdSense(publisherId: string) {
  if (document.getElementById('adsense-js')) return
  const script = document.createElement('script')
  script.id = 'adsense-js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`
  document.head.appendChild(script)
}

function previewPlaceholder() {
  if (import.meta.env.DEV) return true
  try {
    return new URLSearchParams(window.location.search).has('adtest')
  } catch {
    return false
  }
}

export default function AdSlot({ slot, className = '' }: { slot: SlotKey; className?: string }) {
  const { ads, consent } = useSite()
  const def = SLOTS[slot]
  const config = ads.slots[slot]
  const ref = useRef<HTMLElement>(null)
  const pushed = useRef(false)
  const [near, setNear] = useState(false)

  const active = ads.enabled && config?.enabled
  const live = active && !ads.testMode && Boolean(ads.publisherId && config.slotId)

  useEffect(() => {
    if (!active || !ref.current) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '300px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [active])

  useEffect(() => {
    // Só pede anúncios depois que o visitante respondeu ao aviso de cookies.
    if (!live || !near || !consent || pushed.current) return
    // Elementos ocultos (ex.: lateral no celular) não podem receber anúncio.
    if (!ref.current?.offsetParent) return
    pushed.current = true
    window.adsbygoogle = window.adsbygoogle || []
    window.adsbygoogle.requestNonPersonalizedAds = consent === 'granted' ? 0 : 1
    loadAdSense(ads.publisherId)
    window.adsbygoogle.push({})
  }, [live, near, consent, ads.publisherId])

  if (!active) return null
  // Sem IDs e fora do modo de teste: não ocupa espaço no site publicado.
  if (!ads.testMode && !live) return null
  // Modo de teste: o placeholder só aparece em desenvolvimento ou com ?adtest na URL, nunca para o público.
  if (!live && !previewPlaceholder()) return null

  return (
    <aside ref={ref} aria-label="Publicidade" className={className}>
      <p className="mb-1 text-center text-[10px] font-semibold tracking-[.2em] text-muted/70 uppercase">Publicidade</p>
      <div className={`flex w-full items-center justify-center overflow-hidden rounded-xl ${def.box}`}>
        {live ? (
          // O <ins> só entra no DOM na hora do pedido: cada push() preenche o primeiro bloco vazio da página.
          near && consent && <ins
            className="adsbygoogle block w-full"
            data-ad-client={ads.publisherId}
            data-ad-slot={config.slotId}
            data-ad-format={def.format}
            data-ad-layout={def.layout}
            data-full-width-responsive="true"
          />
        ) : (
          <div className="flex size-full min-h-[inherit] flex-col items-center justify-center self-stretch rounded-xl border border-dashed border-line bg-white/[.02] p-4 text-center">
            <strong className="font-display text-lg tracking-wide text-muted">Espaço AdSense</strong>
            <span className="text-xs text-muted/70">
              {def.name} · {def.size}
            </span>
          </div>
        )}
      </div>
    </aside>
  )
}
