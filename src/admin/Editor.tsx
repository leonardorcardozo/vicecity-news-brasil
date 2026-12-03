import { useEffect, useState, type FormEvent } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link, useNavigate, useParams } from 'react-router'
import Cover, { THEMES } from '../components/Cover'
import { MARKDOWN } from '../components/Figure'
import ImagePicker from './ImagePicker'
import { api, CATEGORIES, PROSE, VERIFICATION } from '../lib/utils'
import { WRITERS } from '../lib/writers'
import type { Post } from '../types'
import type { AdminProps } from './Admin'
import { Field, Status, Title, Toggle } from './ui'

// <input type="datetime-local"> trabalha em horário local.
const toLocal = (iso: string) => {
  const d = new Date(iso)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

const blank = () => ({
  title: '', slug: '', excerpt: '', content: '', category: 'noticias', verification: 'confirmado',
  status: 'draft', featured: false, author: 'Redação', cover: 'sunset', image: '', imageCaption: '', realFact: '',
  tags: '', sources: '', publishedAt: toLocal(new Date().toISOString()),
})

type Form = ReturnType<typeof blank>

const fromPost = (p: Post): Form => ({
  ...p,
  imageCaption: p.imageCaption ?? '',
  realFact: p.realFact ?? '',
  tags: p.tags.join(', '),
  sources: p.sources.map((s) => `${s.label} | ${s.url}`).join('\n'),
  publishedAt: toLocal(p.publishedAt),
})

export default function Editor({ data, reload }: AdminProps) {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = data.posts.find((p) => p.id === id)
  const [form, setForm] = useState<Form>(() => (existing ? fromPost(existing) : blank()))
  const [preview, setPreview] = useState(false)
  const [busy, setBusy] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null)

  // Evita perder texto ao fechar a aba sem salvar.
  useEffect(() => {
    if (!dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  if (id !== 'nova' && !existing) return <p className="text-muted">Matéria não encontrada. <Link to="/admin/materias" className="text-aqua">Voltar</Link></p>

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setDirty(true)
    setStatus(null)
  }
  const bind = (key: 'title' | 'slug' | 'excerpt' | 'content' | 'category' | 'verification' | 'status' | 'author' | 'image' | 'imageCaption' | 'realFact' | 'tags' | 'sources' | 'publishedAt') => ({
    value: form[key],
    onChange: (e: { target: { value: string } }) => set(key, e.target.value),
    className: 'field',
  })

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setBusy(true)
    const body = {
      ...form,
      publishedAt: new Date(form.publishedAt).toISOString(),
      tags: form.tags.split(','),
      sources: form.sources.split('\n').map((line) => {
        const [label, url] = line.split('|')
        return { label: label?.trim(), url: url?.trim() }
      }),
    }
    try {
      const saved = await api<Post>(existing ? `/api/admin/posts/${existing.id}` : '/api/admin/posts', existing ? 'PUT' : 'POST', body)
      await reload()
      setForm(fromPost(saved))
      setDirty(false)
      setStatus({ ok: true, message: saved.status === 'published' ? 'Salvo e publicado.' : 'Rascunho salvo.' })
      if (!existing) navigate(`/admin/materias/${saved.id}`, { replace: true })
    } catch (e) {
      setStatus({ ok: false, message: (e as Error).message })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit}>
      <Title action={<Link to="/admin/materias" onClick={(e) => { if (dirty && !window.confirm('Descartar alterações não salvas?')) e.preventDefault() }} className="btn btn-ghost">Voltar</Link>}>
        {existing ? 'Editar matéria' : 'Nova matéria'}
      </Title>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4">
          <Field label="Título" hint={`${form.title.length}/140 — até 70 caracteres aparece melhor no Google.`}>
            <input required maxLength={140} {...bind('title')} />
          </Field>
          <Field label="Resumo" hint="Usado nos cards e como descrição para buscadores.">
            <textarea rows={2} maxLength={300} {...bind('excerpt')} />
          </Field>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="content" className="text-sm font-semibold">Conteúdo (Markdown)</label>
              <button type="button" onClick={() => setPreview(!preview)} aria-pressed={preview} className="btn btn-ghost">{preview ? 'Editar' : 'Pré-visualizar'}</button>
            </div>
            {preview ? (
              <div className={`card min-h-96 p-5 ${PROSE}`}><Markdown remarkPlugins={[remarkGfm]} components={MARKDOWN}>{form.content || '*Nada para mostrar.*'}</Markdown></div>
            ) : (
              <textarea id="content" required rows={18} {...bind('content')} className="field font-mono leading-relaxed" />
            )}
            <p className="mt-1 text-xs text-muted">Imagem no texto: ![legenda](/img/rockstar/nome.jpg). Use ## para subtítulos. O anúncio da matéria entra antes do segundo subtítulo.</p>
          </div>
          <Field label="Fora de Leonida" hint="O fato em linguagem direta, sem personagem. Aparece no fim da matéria com o selo e as fontes.">
            <textarea rows={3} maxLength={600} {...bind('realFact')} />
          </Field>
          <Field label="Fontes" hint="Uma por linha: Nome | https://endereco">
            <textarea rows={3} {...bind('sources')} />
          </Field>
        </div>

        <div className="space-y-4">
          <div className="card space-y-3 p-4">
            <Field label="Status">
              <select {...bind('status')}>
                <option value="draft">Rascunho</option>
                <option value="published">Publicada</option>
              </select>
            </Field>
            <Field label="Data de publicação" hint="Data futura = publicação agendada.">
              <input type="datetime-local" required {...bind('publishedAt')} />
            </Field>
            <Toggle label="Destacar no topo da home" checked={form.featured} onChange={(v) => set('featured', v)} />
            <button type="submit" disabled={busy} className="btn btn-primary w-full">{busy ? 'Salvando…' : 'Salvar'}</button>
            <Status state={status} />
          </div>
          <div className="card space-y-3 p-4">
            <Field label="Categoria">
              <select {...bind('category')}>
                {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </Field>
            <Field label="Selo editorial">
              <select {...bind('verification')}>
                {Object.entries(VERIFICATION).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </Field>
            <Field label="Redator (personagem)">
              <select {...bind('author')}>
                <option value="Redação">Automático, pela categoria</option>
                {Object.values(WRITERS).map((w) => <option key={w.name} value={w.name}>{w.name}</option>)}
                {form.author !== 'Redação' && !Object.values(WRITERS).some((w) => w.name === form.author) && <option value={form.author}>{form.author}</option>}
              </select>
            </Field>
            <Field label="Tags" hint="Separadas por vírgula."><input {...bind('tags')} /></Field>
            <Field label="Endereço (slug)" hint="Vazio = gerado a partir do título."><input {...bind('slug')} /></Field>
          </div>
          <div className="card space-y-3 p-4">
            <div className="aspect-video overflow-hidden rounded-xl">
              <Cover theme={form.cover as Post['cover']} image={form.image} alt="Prévia da capa" />
            </div>
            <fieldset>
              <legend className="mb-1 text-sm font-semibold">Arte da capa</legend>
              <div className="flex flex-wrap gap-2">
                {Object.entries(THEMES).map(([key, theme]) => (
                  <button key={key} type="button" onClick={() => set('cover', key)} aria-label={key} aria-pressed={form.cover === key} className={`size-11 cursor-pointer rounded-full border-2 ${form.cover === key ? 'border-white' : 'border-transparent'}`} style={{ background: `linear-gradient(${theme.sky.join(',')})` }} />
                ))}
              </div>
            </fieldset>
            <ImagePicker value={form.image} onChange={(url) => set('image', url)} />
            <Field label="Endereço da imagem" hint="Vazio = usa a arte colorida acima. Publique apenas imagens que você tem direito de usar.">
              <input {...bind('image')} placeholder="https://…" />
            </Field>
            <Field label="Legenda e crédito da capa" hint="Aparece abaixo do título da matéria.">
              <input maxLength={200} {...bind('imageCaption')} />
            </Field>
          </div>
        </div>
      </div>
    </form>
  )
}
