import { useState, type FormEvent } from 'react'
import { SLOTS } from '../components/AdSlot'
import { api } from '../lib/utils'
import type { Ads, SlotKey } from '../types'
import type { AdminProps } from './Admin'
import { Field, Status, Title, Toggle } from './ui'

export default function AdsManager({ data, reload }: AdminProps) {
  const [ads, setAds] = useState<Ads>(data.ads)
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null)

  const update = (patch: Partial<Ads>) => {
    setAds({ ...ads, ...patch })
    setStatus(null)
  }
  const updateSlot = (key: SlotKey, patch: Partial<Ads['slots'][SlotKey]>) =>
    update({ slots: { ...ads.slots, [key]: { ...ads.slots[key], ...patch } } })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    try {
      setAds(await api<Ads>('/api/admin/ads', 'PUT', ads))
      await reload()
      setStatus({ ok: true, message: 'Configuração de anúncios salva.' })
    } catch (e) {
      setStatus({ ok: false, message: (e as Error).message })
    }
  }

  return (
    <form onSubmit={submit} className="max-w-4xl space-y-6">
      <Title action={<button type="submit" className="btn btn-primary">Salvar</button>}>Anúncios (AdSense)</Title>
      <Status state={status} />

      <section className="card space-y-3 p-5">
        <Field label="ID do editor" hint="Em AdSense > Conta > Informações da conta. Também gera o arquivo /ads.txt.">
          <input value={ads.publisherId} onChange={(e) => update({ publisherId: e.target.value.trim() })} placeholder="ca-pub-0000000000000000" className="field" />
        </Field>
        <Toggle label="Anúncios ativados no site" checked={ads.enabled} onChange={(v) => update({ enabled: v })} />
        <Toggle label="Modo de teste (mostra placeholders, não chama o Google)" checked={ads.testMode} onChange={(v) => update({ testMode: v })} />
      </section>

      <section className="space-y-3">
        <h2 className="font-bold">Posições</h2>
        {(Object.keys(SLOTS) as SlotKey[]).map((key) => (
          <div key={key} className="card grid items-center gap-3 p-4 md:grid-cols-[minmax(0,1fr)_240px]">
            <div>
              <Toggle label={`${SLOTS[key].name} · ${SLOTS[key].size}`} checked={ads.slots[key].enabled} onChange={(v) => updateSlot(key, { enabled: v })} />
              <p className="text-xs text-muted">{SLOTS[key].hint}</p>
            </div>
            <input value={ads.slots[key].slotId} onChange={(e) => updateSlot(key, { slotId: e.target.value.replace(/\D/g, '') })} inputMode="numeric" placeholder="ID do bloco (data-ad-slot)" aria-label={`ID do bloco: ${SLOTS[key].name}`} className="field" />
          </div>
        ))}
      </section>

      <section className="card p-5 text-sm text-muted">
        <h2 className="mb-2 font-bold text-white">Antes de enviar para aprovação</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Publique conteúdo original e suficiente; revise as matérias de exemplo.</li>
          <li>Use domínio próprio com HTTPS e confira se /ads.txt está acessível.</li>
          <li>Nunca clique nos próprios anúncios nem peça cliques.</li>
          <li>Para visitantes da Europa e do Reino Unido, ative a mensagem de consentimento (CMP certificada) em AdSense &gt; Privacidade e mensagens.</li>
          <li>Formato âncora no celular: ative em “Anúncios automáticos”, sem criar barra fixa própria.</li>
        </ul>
      </section>
    </form>
  )
}
