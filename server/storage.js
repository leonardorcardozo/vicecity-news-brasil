// Armazenamento chave → valor, com duas implementações: arquivos (local/VPS) e Netlify Blobs.
// Chaves separadas evitam que um contador de visualizações sobrescreva uma edição do admin.
import fs from 'node:fs/promises'
import path from 'node:path'

export function fileStorage(dir) {
  const folder = path.join(dir, 'kv')
  const file = (key) => path.join(folder, encodeURIComponent(key))
  const read = (key, encoding) => fs.readFile(file(key), encoding).catch((e) => (e.code === 'ENOENT' ? null : Promise.reject(e)))
  const write = async (key, data) => {
    await fs.mkdir(folder, { recursive: true })
    const tmp = `${file(key)}.${process.pid}.tmp`
    await fs.writeFile(tmp, data)
    await fs.rename(tmp, file(key))
  }
  return {
    async get(key) {
      const text = await read(key, 'utf8')
      return text === null ? null : JSON.parse(text)
    },
    set: (key, value) => write(key, JSON.stringify(value)),
    getBytes: (key) => read(key),
    setBytes: write,
    delete: (key) => fs.rm(file(key), { force: true }),
    async list(prefix) {
      const names = await fs.readdir(folder).catch(() => [])
      return names.map(decodeURIComponent).filter((k) => k.startsWith(prefix) && !k.endsWith('.tmp'))
    },
  }
}

export function blobStorage(getStore) {
  const store = () => getStore({ name: 'portal', consistency: 'strong' })
  return {
    get: (key) => store().get(key, { type: 'json' }),
    set: (key, value) => store().setJSON(key, value),
    async getBytes(key) {
      const data = await store().get(key, { type: 'arrayBuffer' })
      return data && new Uint8Array(data)
    },
    setBytes: (key, data) => store().set(key, new Blob([data])),
    delete: (key) => store().delete(key),
    async list(prefix) {
      const { blobs } = await store().list({ prefix })
      return blobs.map((b) => b.key)
    },
  }
}
