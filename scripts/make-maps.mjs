// Marca as regiões sobre o pôster oficial do mapa de Leonida (Rockstar Games).
// Coordenadas em pixels do arquivo de 1920×2628, sobre os nomes impressos no próprio mapa.
// Uso: npm run maps
// Atenção: o pôster de origem foi removido do repositório em 07/12/2026. Para refazer os mapas, o arquivo precisa ser restaurado antes.
import fs from 'node:fs'
import sharp from 'sharp'

const SOURCE = 'public/img/rockstar/leonida-map-poster.jpg'
const OUT = 'public/img/mapas'
fs.mkdirSync(OUT, { recursive: true })

const REGIONS = [
  // quad = quadrante da grade impressa no pôster
  { id: 'vice-city', name: 'Vice City', quad: 'G7', x: 1282, y: 1363, rx: 125, ry: 48, crop: [1370, 1330, 940] },
  { id: 'keys', name: 'Leonida Keys', quad: 'K6 a L3', x: 815, y: 2235, rx: 420, ry: 150, crop: [815, 2200, 1100] },
  { id: 'grassrivers', name: 'Grassrivers', quad: 'I5', x: 863, y: 1739, rx: 95, ry: 34, crop: [863, 1739, 820] },
  { id: 'port-gellhorn', name: 'Port Gellhorn', quad: 'E3', x: 583, y: 937, rx: 115, ry: 62, crop: [610, 940, 820] },
  { id: 'ambrosia', name: 'Ambrosia', quad: 'E6', x: 1064, y: 935, rx: 80, ry: 32, crop: [1064, 940, 820] },
  { id: 'monte-kalaga', name: 'Monte Kalaga', quad: 'C5', x: 952, y: 593, rx: 135, ry: 30, crop: [952, 600, 900] },
]

const PINK = '#ff2f92'
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" font-family="Arial, sans-serif" font-weight="bold">${body}</svg>`)
const ring = (cx, cy, rx, ry, s = 1) =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-width="${14 * s}"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${PINK}" stroke-width="${8 * s}"/>`
const badge = (cx, cy, n, r = 34) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PINK}" stroke="#fff" stroke-width="6"/><text x="${cx}" y="${cy + r * 0.36}" font-size="${r}" fill="#fff" text-anchor="middle">${n}</text>`

// Recortes 16:9 com a região circulada.
for (const r of REGIONS) {
  const [cx, cy, width] = r.crop
  const height = Math.round((width * 9) / 16)
  const left = Math.max(0, Math.min(1920 - width, Math.round(cx - width / 2)))
  const top = Math.max(0, Math.min(2628 - height, Math.round(cy - height / 2)))
  const scale = 1200 / width
  const base = await sharp(SOURCE).extract({ left, top, width, height }).resize(1200, 675).toBuffer()
  const label = `${r.name} · quadrante ${r.quad}`
  await sharp(base)
    .composite([{
      input: svg(1200, 675,
        ring((r.x - left) * scale, (r.y - top) * scale, r.rx * scale, r.ry * scale) +
        `<rect x="20" y="20" width="${label.length * 17 + 40}" height="58" rx="29" fill="#0c0618"/><text x="40" y="59" font-size="30" fill="#fff">${label}</text>`),
    }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(`${OUT}/${r.id}.jpg`)
}

// Mapa completo com as seis regiões numeradas e legenda.
const legend =
  `<rect x="1300" y="90" width="540" height="430" rx="24" fill="#0c0618" opacity=".95"/>` +
  `<text x="1332" y="148" font-size="36" fill="#ffe9a6">REGIÕES</text>` +
  REGIONS.map((r, i) => badge(1355, 200 + i * 55, i + 1, 22) + `<text x="1392" y="${211 + i * 55}" font-size="31" fill="#fff">${r.name} (${r.quad})</text>`).join('')
const marks = REGIONS.map((r, i) => ring(r.x, r.y, r.rx, r.ry) + badge(r.x - r.rx * 0.72, r.y - r.ry * 0.72, i + 1)).join('')
const full = await sharp(SOURCE).composite([{ input: svg(1920, 2628, marks + legend) }]).toBuffer()
await sharp(full).resize(1400).jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/leonida-regioes.jpg`)

// Capa 16:9 com o mapa inteiro.
await sharp(full)
  .resize(1280, 720, { fit: 'contain', background: '#00abc8' })
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${OUT}/leonida-capa.jpg`)

console.log(`${REGIONS.length + 2} mapas gerados.`)
