// Capas geradas em SVG (arte original, sem assets da Rockstar).
// Se a matéria tiver uma imagem própria/licenciada, ela substitui a arte.
import { useId } from 'react'
import type { CoverTheme } from '../types'

export const THEMES: Record<CoverTheme, { sky: [string, string, string]; sun: [string, string]; ground: string }> = {
  sunset: { sky: ['#2a0f5c', '#b8327f', '#ff9d5c'], sun: ['#ffe29a', '#ff4fa7'], ground: '#160828' },
  neon: { sky: ['#0d0630', '#5a1a9c', '#ff4fa7'], sun: ['#ff9ad5', '#8b4dff'], ground: '#0b0420' },
  ocean: { sky: ['#07264a', '#13808f', '#ffc79a'], sun: ['#fff1b8', '#ff8a65'], ground: '#041824' },
  swamp: { sky: ['#0d2226', '#2f6b52', '#e8c15a'], sun: ['#fff0a8', '#f08a3c'], ground: '#07140f' },
  night: { sky: ['#050314', '#1b1450', '#6b3fa0'], sun: ['#e9e4ff', '#8b8bff'], ground: '#03020c' },
  chrome: { sky: ['#2b1b4a', '#7a5c9e', '#ffb7a8'], sun: ['#ffffff', '#ff7eb3'], ground: '#140c24' },
}

export function Palm({ x, y, scale, fill }: { x: number; y: number; scale: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill}>
      <path d="M-4 0C-2-50 2-100 14-140l7 2C13-98 8-50 8 0Z" />
      <path d="M17-140C-5-165-40-160-58-132c25-12 50-14 75-8ZM17-140c-8-30-34-45-62-38 28 6 46 20 62 38ZM17-140c10-32 38-46 66-36-28 4-48 18-66 36ZM17-140c26-20 58-12 72 14-22-14-47-18-72-14ZM17-140c24 2 40 22 38 46-8-22-20-35-38-46ZM17-140c-26 2-42 20-42 46 9-24 23-37 42-46Z" />
    </g>
  )
}

export default function Cover({ theme, image, alt = '', className = '', eager = false }: { theme: CoverTheme; image?: string; alt?: string; className?: string; eager?: boolean }) {
  const id = useId()
  const t = THEMES[theme] ?? THEMES.sunset

  if (image) return <img src={image} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} width={1280} height={720} className={`size-full object-cover ${className}`} />

  const buildings = [40, 66, 48, 92, 58, 112, 74, 46, 84, 60, 38]
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={`size-full ${className}`}>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.sky[0]} />
          <stop offset=".55" stopColor={t.sky[1]} />
          <stop offset="1" stopColor={t.sky[2]} />
        </linearGradient>
        <linearGradient id={`${id}sun`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={t.sun[0]} />
          <stop offset="1" stopColor={t.sun[1]} />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#${id}sky)`} />
      <circle cx="430" cy="215" r="92" fill={`url(#${id}sun)`} />
      {[222, 240, 256, 270, 283].map((y, i) => (
        <rect key={y} x="320" y={y} width="220" height={2 + i} fill={t.sky[2]} />
      ))}
      <g fill={t.ground} opacity=".75">
        {buildings.map((h, i) => (
          <rect key={i} x={150 + i * 30} y={292 - h} width="26" height={h} />
        ))}
      </g>
      <rect y="290" width="640" height="70" fill={t.ground} />
      {[304, 320, 340].map((y, i) => (
        <rect key={y} x={350 + i * 18} y={y} width={160 - i * 36} height="2" fill={t.sun[1]} opacity=".7" />
      ))}
      <Palm x={82} y={300} scale={1.35} fill={t.ground} />
      <Palm x={150} y={300} scale={0.85} fill={t.ground} />
      <Palm x={580} y={300} scale={1.1} fill={t.ground} />
    </svg>
  )
}
