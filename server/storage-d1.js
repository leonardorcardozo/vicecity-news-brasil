// Armazenamento chave → valor no Cloudflare D1, com a mesma interface de server/storage.js.
// Arquivos são divididos em partes porque o D1 limita cada linha a cerca de 2 MB.
const CHUNK = 900_000

export function d1Storage(db) {
  let ready
  const init = () =>
    (ready ??= db
      .prepare('CREATE TABLE IF NOT EXISTS kv (key TEXT NOT NULL, part INTEGER NOT NULL DEFAULT 0, text TEXT, bytes BLOB, PRIMARY KEY (key, part))')
      .run()
      .catch((e) => {
        ready = undefined
        throw e
      }))
  const remove = (key) => db.prepare('DELETE FROM kv WHERE key = ?').bind(key)
  // Intervalo em vez de LIKE: não há curingas para escapar.
  const range = (prefix) => [prefix, `${prefix}￿`]

  return {
    async get(key) {
      await init()
      const row = await db.prepare('SELECT text FROM kv WHERE key = ? AND part = 0').bind(key).first()
      return row ? JSON.parse(row.text) : null
    },
    async set(key, value) {
      await init()
      await db
        .prepare('INSERT INTO kv (key, part, text) VALUES (?, 0, ?) ON CONFLICT (key, part) DO UPDATE SET text = excluded.text')
        .bind(key, JSON.stringify(value))
        .run()
    },
    async getBytes(key) {
      await init()
      const { results } = await db.prepare('SELECT bytes FROM kv WHERE key = ? ORDER BY part').bind(key).all()
      if (!results.length) return null
      const parts = results.map((r) => new Uint8Array(r.bytes))
      const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0))
      let at = 0
      for (const p of parts) {
        out.set(p, at)
        at += p.length
      }
      return out
    },
    async setBytes(key, data) {
      await init()
      const bytes = new Uint8Array(data)
      const statements = [remove(key)]
      for (let part = 0, at = 0; at < bytes.length; part++, at += CHUNK) {
        statements.push(db.prepare('INSERT INTO kv (key, part, bytes) VALUES (?, ?, ?)').bind(key, part, bytes.slice(at, at + CHUNK).buffer))
      }
      await db.batch(statements) // batch é transacional
    },
    async delete(key) {
      await init()
      await remove(key).run()
    },
    async list(prefix) {
      await init()
      const { results } = await db.prepare('SELECT DISTINCT key FROM kv WHERE key >= ? AND key < ?').bind(...range(prefix)).all()
      return results.map((r) => r.key)
    },
    // Uma consulta só: o plano gratuito limita o número de consultas por requisição.
    async values(prefix) {
      await init()
      const { results } = await db.prepare('SELECT text FROM kv WHERE key >= ? AND key < ? AND part = 0').bind(...range(prefix)).all()
      return results.map((r) => JSON.parse(r.text))
    },
  }
}
