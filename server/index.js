// Entrada para rodar em Node (desenvolvimento local ou VPS).
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { serve } from '@hono/node-server'
import { getConnInfo } from '@hono/node-server/conninfo'
import { serveStatic } from '@hono/node-server/serve-static'
import { Hono } from 'hono'
import { createApp } from './app.js'
import { fileStorage } from './storage.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
try {
  process.loadEnvFile(path.join(root, '.env'))
} catch {
  /* .env é opcional */
}

const PROD = process.argv.includes('--prod')
const PORT = Number(process.env.PORT) || 3001
const DATA_DIR = process.env.DATA_DIR || path.join(root, 'data')
const SITE_URL = (process.env.SITE_URL || `http://localhost:${PROD ? PORT : 5173}`).replace(/\/$/, '')
fs.mkdirSync(DATA_DIR, { recursive: true })

// Sem variáveis definidas, gera senha e chave e guarda em data/.
function persisted(file, create) {
  const full = path.join(DATA_DIR, file)
  if (!fs.existsSync(full)) fs.writeFileSync(full, create(), { mode: 0o600 })
  return fs.readFileSync(full, 'utf8').trim()
}
const secret = process.env.SESSION_SECRET || persisted('session-secret', () => crypto.randomBytes(32).toString('hex'))
const password =
  process.env.ADMIN_PASSWORD || persisted('admin-password.txt', () => crypto.randomBytes(12).toString('base64url'))
if (!process.env.ADMIN_PASSWORD) {
  console.log(`[admin] ADMIN_PASSWORD não definida. A senha gerada está em ${path.join(DATA_DIR, 'admin-password.txt')}`)
}

const storage = fileStorage(DATA_DIR)

// Migra o formato antigo (data/db.json) na primeira execução.
const legacy = path.join(DATA_DIR, 'db.json')
if (fs.existsSync(legacy) && !(await storage.get('content'))) {
  const db = JSON.parse(fs.readFileSync(legacy, 'utf8'))
  await storage.set('content', { settings: db.settings, ads: db.ads, posts: db.posts.map(({ views: _views, ...p }) => p) })
  await storage.set('views', Object.fromEntries(db.posts.map((p) => [p.id, p.views])))
  for (const s of db.subscribers) {
    await storage.set(`subs/${crypto.createHash('sha256').update(s.email).digest('hex')}`, s)
  }
  console.log('[dados] db.json migrado para data/kv.')
}

const dist = path.join(root, 'dist')
const relativeDist = path.relative(process.cwd(), dist) || '.'

const app = new Hono()
if (PROD) {
  // Arquivos estáticos primeiro; "/" passa pelo app para receber os metadados.
  const files = serveStatic({ root: relativeDist })
  app.use('*', (c, next) => (c.req.path === '/' || c.req.path === '/index.html' ? next() : files(c, next)))
}
app.route(
  '/',
  createApp({
    storage,
    password,
    secret,
    siteUrl: SITE_URL,
    clientIp: (c) => getConnInfo(c).remote.address ?? 'local',
    template: PROD ? () => fs.promises.readFile(path.join(dist, 'index.html'), 'utf8') : null,
  }),
)

serve({ fetch: app.fetch, port: PORT }, () => console.log(`[server] http://localhost:${PORT}${PROD ? ' (produção)' : ' (API)'}`))
