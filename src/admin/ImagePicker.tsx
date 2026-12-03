import { Upload } from 'lucide-react'
import { useState, type ChangeEvent } from 'react'
import PHOTOS from '../lib/photos.json'

const ARTS = [
  'skyline', 'highway', 'nightlife', 'keys', 'grassrivers', 'kalaga', 'ambrosia', 'gellhorn', 'duo', 'crew', 'garage',
  'fleet', 'moto', 'music', 'radio', 'review', 'versus', 'record', 'money', 'patch', 'editions', 'gamepad', 'switch',
  'security', 'online', 'monitor', 'map',
].map((name) => `/art/${name}.jpg`)

const LIBRARY = [...PHOTOS, ...ARTS]

export default function ImagePicker({ value, onChange }: { value: string; onChange: (url: string) => void }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const upload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setError('')
    if (file.size > 3 * 1024 * 1024) return setError('A imagem deve ter até 3 MB.')
    setBusy(true)
    try {
      const res = await fetch('/api/admin/upload', { method: 'POST', headers: { 'Content-Type': file.type }, body: file })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error || 'Falha no envio.')
      onChange(data.url)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold">Biblioteca de imagens</p>
      <div className="grid max-h-48 grid-cols-3 gap-2 overflow-y-auto pr-1">
        {LIBRARY.map((url) => (
          <button key={url} type="button" onClick={() => onChange(url)} aria-label={`Usar imagem ${url.split('/').pop()}`} aria-pressed={value === url} className={`cursor-pointer overflow-hidden rounded-lg border-2 ${value === url ? 'border-white' : 'border-transparent'}`}>
            <img src={url} alt="" loading="lazy" className="aspect-video w-full object-cover" />
          </button>
        ))}
      </div>
      <label className="btn btn-ghost w-full focus-within:outline-2 focus-within:outline-aqua">
        <Upload className="size-4" /> {busy ? 'Enviando…' : 'Enviar imagem'}
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} disabled={busy} className="sr-only" />
      </label>
      <p role="alert" className="text-sm text-orange">{error}</p>
    </div>
  )
}
