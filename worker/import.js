// Cópia única do conteúdo público do site antigo (configurações, anúncios, matérias publicadas,
// visualizações e imagens enviadas). Rascunhos e inscritos não são públicos e não são copiados.
export async function importLiveSite(storage, from) {
  if (await storage.get('content')) return
  const response = await fetch(new URL('/api/site', from))
  if (!response.ok) throw new Error(`Site antigo respondeu ${response.status}`)
  const { settings, ads, posts } = await response.json()
  if (!settings || !ads || !Array.isArray(posts) || !posts.length) throw new Error('Resposta inesperada do site antigo')
  const views = Object.fromEntries(posts.map((p) => [p.id, p.views ?? 0]))
  await storage.set('views', views)
  await storage.set('content', { settings, ads, posts: posts.map(({ views: _views, ...post }) => post) })
}

export async function importUpload(storage, from, name) {
  const key = `uploads/${name}`
  if (await storage.getBytes(key)) return
  const response = await fetch(new URL(`/${key}`, from))
  if (response.status === 404) return
  if (!response.ok) throw new Error(`Imagem ${name}: ${response.status}`)
  await storage.setBytes(key, await response.arrayBuffer())
}
