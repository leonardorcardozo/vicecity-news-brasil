import type { ReactNode } from 'react'

export function Title({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="font-display text-3xl tracking-wide uppercase">{children}</h1>
      {action}
    </div>
  )
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1 text-sm font-semibold">
      <span>{label}</span>
      {children}
      {hint && <span className="block text-xs font-normal text-muted">{hint}</span>}
    </label>
  )
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-semibold">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-pink" />
      {label}
    </label>
  )
}

export function Status({ state }: { state: { ok: boolean; message: string } | null }) {
  return (
    <p aria-live="polite" className={`text-sm ${state?.ok ? 'text-aqua' : 'text-orange'}`}>
      {state?.message}
    </p>
  )
}
