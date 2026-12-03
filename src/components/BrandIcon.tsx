// Ícones de redes sociais (pacote simple-icons).
export default function BrandIcon({ icon, className = 'size-4' }: { icon: { path: string }; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={icon.path} />
    </svg>
  )
}
