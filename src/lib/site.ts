import { createContext, useContext } from 'react'
import type { SiteData } from '../types'

export type Consent = 'granted' | 'denied' | null

export interface SiteContextValue extends SiteData {
  consent: Consent
  setConsent: (value: Consent) => void
}

export const SiteContext = createContext<SiteContextValue | null>(null)

export function useSite() {
  const value = useContext(SiteContext)
  if (!value) throw new Error('useSite fora do SiteContext')
  return value
}
