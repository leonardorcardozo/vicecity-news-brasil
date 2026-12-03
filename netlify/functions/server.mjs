// O mesmo app do servidor Node, rodando como função da Netlify com Netlify Blobs.
import fs from 'node:fs/promises'
import path from 'node:path'
import { getStore } from '@netlify/blobs'
import { createApp } from '../../server/app.js'
import { blobStorage } from '../../server/storage.js'

let app
let ip = 'desconhecido'

export default async function handler(request, context) {
  ip = context.ip ?? ip
  app ??= createApp({
    storage: blobStorage(getStore),
    // Sem as duas variáveis o painel fica desativado (nunca há senha padrão).
    password: process.env.ADMIN_PASSWORD,
    secret: process.env.SESSION_SECRET,
    siteUrl: (process.env.SITE_URL || process.env.URL || new URL(request.url).origin).replace(/\/$/, ''),
    clientIp: (c) => c.env?.ip ?? ip,
    template: () => fs.readFile(path.join(process.cwd(), 'dist', 'index.html'), 'utf8'),
  })
  return app.fetch(request, { ip: context.ip })
}

export const config = {
  path: ['/', '/materia/*', '/api/*', '/uploads/*', '/ads.txt', '/robots.txt', '/sitemap.xml', '/rss.xml'],
}
