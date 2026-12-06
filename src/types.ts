export type Verification = 'confirmado' | 'rumor' | 'analise' | 'guia'
export type CoverTheme = 'sunset' | 'neon' | 'ocean' | 'swamp' | 'night' | 'chrome'
export type SlotKey = 'leaderboard' | 'infeed' | 'sidebar' | 'inArticle' | 'articleEnd'

export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  verification: Verification
  status: 'published' | 'draft'
  featured: boolean
  author: string
  cover: CoverTheme
  image: string
  imageCaption?: string
  /** Texto direto do quadro "Fora de Leonida". */
  realFact?: string
  tags: string[]
  sources: { label: string; url: string }[]
  publishedAt: string
  updatedAt: string
  views: number
}

export interface Settings {
  siteName: string
  tagline: string
  contactEmail: string
  ticker: string[]
  event: { label: string; date: string }
  social: { youtube: string; instagram: string; tiktok: string; x: string; discord: string }
}

export interface Ads {
  publisherId: string
  enabled: boolean
  testMode: boolean
  slots: Record<SlotKey, { enabled: boolean; slotId: string }>
}

export interface SiteData {
  settings: Settings
  ads: Ads
  posts: Post[]
}

export interface AdminData extends SiteData {
  subscribers: { email: string; createdAt: string }[]
}
