// Gera as artes originais do portal (capas, ícones e imagem social).
// Uso: npm run art — nenhum asset da Rockstar é utilizado.
import fs from 'node:fs'
import sharp from 'sharp'

const W = 1280
const H = 720
const OUT = 'public/art'
fs.mkdirSync(OUT, { recursive: true })

// Números pseudoaleatórios com semente: a mesma arte a cada execução.
let seed = 1
const rnd = (min, max) => {
  seed = (seed * 16807) % 2147483647
  return min + ((seed - 1) / 2147483646) * (max - min)
}
const range = (n) => [...Array(n).keys()]

const P = {
  sunset: ['#24104f', '#b32d7e', '#ff9f5a', '#ffe9a6', '#ff4fa7', '#150726'],
  neon: ['#0b0529', '#4c168f', '#ff4fa7', '#ffa3da', '#8b4dff', '#0a031e'],
  ocean: ['#06223f', '#127d8e', '#ffc596', '#fff3bd', '#ff8a65', '#03151f'],
  swamp: ['#0b1f24', '#2c654d', '#e6bd55', '#fff0a6', '#ef873a', '#06120d'],
  night: ['#040211', '#17104a', '#5f3796', '#ebe6ff', '#8a8aff', '#02010a'],
  dawn: ['#2a1a49', '#79599d', '#ffb6a6', '#ffffff', '#ff7db2', '#130b23'],
}

const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`
const circle = (cx, cy, r, fill, extra = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`
const group = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`
const text = (x, y, value, size, fill, extra = '') =>
  `<text x="${x}" y="${y}" font-family="Impact, 'Arial Narrow', sans-serif" font-size="${size}" fill="${fill}" ${extra}>${value}</text>`

const sky = (p) =>
  rect(0, 0, W, H, 'url(#sky)') +
  range(70).map(() => circle(rnd(0, W), rnd(0, 230), rnd(0.6, 1.8), '#fff', `opacity="${rnd(0.15, 0.7).toFixed(2)}"`)).join('') +
  range(4).map(() => rect(rnd(-100, W), rnd(90, 300), rnd(160, 420), rnd(5, 11), p[4], 'rx="5" opacity=".28"')).join('')

const sun = (p, cx = 860, cy = 400, r = 190) =>
  circle(cx, cy, r * 1.5, p[4], 'opacity=".14"') +
  circle(cx, cy, r, 'url(#sun)') +
  range(6).map((i) => rect(cx - r, cy + r * 0.12 + i * r * 0.15, r * 2, 3 + i * 1.8, p[2])).join('')

const palm = (x, y, s, fill) =>
  group(x, y, s, path('M-4 0C-2-50 2-100 14-140l7 2C13-98 8-50 8 0Z', fill) +
    path('M17-140C-5-165-40-160-58-132c25-12 50-14 75-8ZM17-140c-8-30-34-45-62-38 28 6 46 20 62 38ZM17-140c10-32 38-46 66-36-28 4-48 18-66 36ZM17-140c26-20 58-12 72 14-22-14-47-18-72-14ZM17-140c24 2 40 22 38 46-8-22-20-35-38-46ZM17-140c-26 2-42 20-42 46 9-24 23-37 42-46Z', fill))

const palms = (fill) => palm(110, 640, 2.7, fill) + palm(290, 640, 1.7, fill) + palm(1170, 640, 2.2, fill)

function skyline(p, base = 580, from = 250, to = 1080, tall = 260) {
  let out = ''
  for (let x = from; x < to; ) {
    const w = rnd(42, 86)
    const h = rnd(70, tall)
    out += rect(x, base - h, w, h, p[5], 'opacity=".9"')
    if (h > tall * 0.7) out += rect(x + w / 2 - 2, base - h - 34, 4, 34, p[5])
    for (let wy = base - h + 14; wy < base - 18; wy += 22)
      for (let wx = x + 8; wx < x + w - 12; wx += 17)
        if (rnd(0, 1) > 0.66) out += rect(wx, wy, 7, 10, rnd(0, 1) > 0.5 ? p[3] : p[4], 'opacity=".85"')
    x += w + rnd(3, 12)
  }
  return out
}

const ground = (p, y = 580) => rect(0, y, W, H - y, p[5])

const water = (p, y = 500) =>
  rect(0, y, W, H - y, 'url(#water)') +
  range(46).map(() => {
    const yy = rnd(y + 8, H - 8)
    return rect(rnd(560, 1060) - (yy - y) * 0.4, yy, rnd(30, 130), 3, p[3], `rx="2" opacity="${rnd(0.15, 0.65).toFixed(2)}"`)
  }).join('')

const road = (p, top = 500) =>
  rect(0, top, W, H - top, p[5]) +
  path(`M600 ${top}h80L1130 ${H}H150Z`, '#1d1233') +
  path(`M600 ${top}L150 ${H}M680 ${top}L1130 ${H}`, 'none', `stroke="${p[4]}" stroke-width="6"`) +
  range(5).map((i) => path(`M${638 - i} ${top + 12 + i * i * 9 + i * 14}h${4 + i * 2}l${3 + i} ${12 + i * 8}h-${10 + i * 4}Z`, p[3])).join('')

const wheel = (x, y, r, p) => circle(x, y, r, '#05030c') + circle(x, y, r * 0.58, p[4]) + circle(x, y, r * 0.34, '#120a22')

const car = (x, y, s, body, p) =>
  group(x, y, s,
    path('M-230 0v-48q4-22 40-28l78-8 70-52q16-12 40-12h92q24 0 44 16l56 46 52 12q26 8 26 34v40Z', body) +
    path('M-96-86l58-44q10-7 24-7h40v51ZM46-137h40q16 0 30 11l46 40H46Z', '#160d2b') +
    rect(-230, -30, 498, 8, p[3], 'opacity=".7"') + rect(246, -58, 24, 16, p[3], 'rx="5"') + rect(-232, -58, 18, 18, '#ff3355', 'rx="4"') +
    wheel(-140, 4, 52, p) + wheel(160, 4, 52, p))

const moto = (x, y, s, body, p) =>
  group(x, y, s,
    path('M-120 0 -40-70 60-70 120 0M-40-70 0 0H-120M60-70 40-130h46', 'none', `stroke="${body}" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"`) +
    path('M-70-96h70q30-30 70-14l-14 40H-48Z', body) + wheel(-120, 0, 54, p) + wheel(120, 0, 54, p))

const boat = (x, y, s, body, p) =>
  group(x, y, s,
    path('M-230-50H250q-40 62-120 66H-190q-34-18-40-66Z', body) + path('M-70-50l40-54h110l54 54Z', '#1c1236') +
    path('M-22-94h92l34 36H-48Z', p[3], 'opacity=".75"') + rect(-214, -34, 420, 10, p[4]) +
    path('M-240 20q-90 6-170 34M-230 6q-70-6-140 6', 'none', 'stroke="#fff" stroke-width="7" opacity=".6" stroke-linecap="round"'))

const plane = (x, y, s, fill) =>
  group(x, y, s, path('M-90 4q40-26 140-14l60 8q16 8 0 14l-150 6-40 22h-26l18-30-34-8-18-24h22l22 20ZM-6-8l-46-46h28l66 48Z', fill))

const person = (x, y, s, fill, hair = false) =>
  group(x, y, s,
    (hair ? path('M-44-262q4-50 44-50t44 50l8 74q-26 10-30-30h-44q-4 40-30 30Z', fill) : '') +
    circle(0, -262, 34, fill) +
    path('M-52-214q52-24 104 0l16 120-24 4-18-82-4 66 14 106H8L0-92-8 0h-30l14-106-4-66-18 82-24-4Z', fill))

const mountains = (p) =>
  path('M0 520 220 260 360 400 560 170 780 430 940 280 1280 520V720H0Z', p[1], 'opacity=".8"') +
  path('M560 170 500 238l36-12 26 30 28-26 40 18ZM220 260l-44 52 30-8 18 20 24-18 22 10Z', '#fff', 'opacity=".75"') +
  path('M0 600 300 430 560 570 820 440 1280 590V720H0Z', p[5])

const pine = (x, y, s, fill) => group(x, y, s, path('M0-190 46-110H22l44 68H28l50 62H-78l50-62h-38l44-68h-24Z', fill) + rect(-9, 18, 18, 26, fill))

const reeds = (fill) =>
  range(90).map(() => {
    const x = rnd(0, W)
    const h = rnd(30, 120)
    return path(`M${x} ${H - 40}q${rnd(-14, 14)} -${h / 2} ${rnd(-24, 24)} -${h}`, 'none', `stroke="${fill}" stroke-width="${rnd(3, 6)}" stroke-linecap="round"`)
  }).join('')

const gator = (x, y, s, fill, p) =>
  group(x, y, s,
    path('M-260 10q60-44 150-40l30-14q34-4 52 12h90q26-34 60-26 24 6 28 28l90 12q18 12 0 22l-120 8Z', fill) +
    range(9).map((i) => path(`M${-90 + i * 24} -30l12-20 12 20Z`, fill)).join('') +
    circle(152, -28, 9, p[3]) + circle(154, -28, 4, '#000'))

const factory = (p) =>
  [[300, 250], [420, 200], [820, 280]].map(([x, y]) =>
    path(`M${x} 580 ${x + 12} ${y}h36l12 ${580 - y}Z`, p[5]) + rect(x + 12, y + 22, 38, 16, p[4]) +
    range(5).map((i) => circle(x + 36 + i * 38, y - 26 - i * 24, 24 + i * 9, '#fff', `opacity="${(0.28 - i * 0.04).toFixed(2)}"`)).join('')).join('') +
  rect(360, 470, 520, 110, p[5]) + path('M520 470l70-50v50l70-50v50l70-50v50Z', p[5]) +
  range(14).map((i) => rect(385 + i * 35, 500, 18, 24, p[3], 'opacity=".7"')).join('')

const bridge = (p) =>
  rect(0, 470, W, 16, p[5]) + range(9).map((i) => rect(60 + i * 148, 482, 18, 80, p[5])).join('') +
  path('M60 470Q208 400 356 470T652 470T948 470T1244 470', 'none', `stroke="${p[5]}" stroke-width="7"`)

const card = (body) => rect(0, 0, W, H, '#000', 'opacity=".18"') + body

const vinyl = (p) =>
  circle(640, 360, 245, '#0a0614') + range(7).map((i) => circle(640, 360, 230 - i * 22, 'none', 'stroke="#fff" stroke-opacity=".09" stroke-width="3"')).join('') +
  circle(640, 360, 88, 'url(#sun)') + circle(640, 360, 12, '#0a0614') +
  path('M905 150l-40 190-100 78', 'none', 'stroke="#e9e4ff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"') + circle(905, 150, 28, p[4]) +
  [250, 300, 980, 1040].map((x, i) => text(x, 250 + (i % 2) * 210, '♪', 90, p[3])).join('')

const radio = (p) =>
  path('M450 250 800 130', 'none', 'stroke="#e9e4ff" stroke-width="9" stroke-linecap="round"') +
  rect(340, 250, 600, 330, '#1c1038', `rx="40" stroke="${p[4]}" stroke-width="9"`) +
  circle(495, 415, 105, '#07040f') + range(5).map((i) => circle(495, 415, 90 - i * 19, 'none', `stroke="${p[4]}" stroke-width="5" opacity=".7"`)).join('') +
  rect(640, 300, 260, 90, p[3], 'rx="14"') + range(14).map((i) => rect(660 + i * 17, 318, 4, 30, '#1c1038')).join('') + rect(760, 308, 7, 74, '#ff3355') +
  [690, 790, 870].map((x) => circle(x, 480, 34, p[4])).join('')

const star = (x, y, r, fill) =>
  path(range(10).map((i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const rr = i % 2 ? r * 0.44 : r
    return `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`
  }).join('') + 'Z', fill)

const score = (p, big, small) =>
  rect(450, 160, 380, 330, '#0f0922', `rx="36" stroke="${p[4]}" stroke-width="9"`) +
  text(640, 400, big, 230, p[3], 'text-anchor="middle"') + text(640, 460, small, 42, '#fff', 'text-anchor="middle" letter-spacing="8"') +
  range(5).map((i) => star(440 + i * 100, 562, 38, p[3])).join('')

const chart = (p) =>
  range(6).map((i) => rect(310 + i * 112, 520 - (i + 1) * 54, 74, (i + 1) * 54, 'url(#sun)', 'rx="10"')).join('') +
  path('M300 440 460 360 570 380 700 270 800 290 990 120', 'none', 'stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"') +
  path('M940 112h62v62', 'none', 'stroke="#fff" stroke-width="12" stroke-linecap="round"') +
  text(190, 250, '$', 170, p[3]) + text(1050, 420, '$', 120, p[3])

const money = (p) =>
  range(3).map((s) => range(4 + s).map((i) => {
    const x = 330 + s * 220
    const y = 540 - i * 38
    return rect(x, y, 190, 34, '#2f9e6e', 'rx="6"') + rect(x + 74, y, 42, 34, '#f4e8c1') + rect(x + 8, y + 7, 52, 5, '#a8e6c8')
  }).join('')).join('') +
  [[300, 220], [940, 190], [640, 160]].map(([x, y]) => circle(x, y, 56, p[3]) + text(x, y + 24, '$', 70, '#8a5a12', 'text-anchor="middle"')).join('')

const patch = (p) =>
  rect(390, 190, 500, 320, '#0f0922', `rx="30" stroke="${p[4]}" stroke-width="9"`) +
  rect(440, 250, 400, 22, '#fff', 'rx="11" opacity=".2"') + rect(440, 300, 300, 22, '#fff', 'rx="11" opacity=".2"') +
  rect(440, 420, 400, 36, '#fff', 'rx="18" opacity=".18"') + rect(440, 420, 290, 36, 'url(#sun)', 'rx="18"') +
  text(640, 390, 'UPDATE', 66, p[3], 'text-anchor="middle" letter-spacing="10"') +
  group(900, 180, 1, circle(0, 0, 66, p[4]) + path('M0 30V-26M-24-4 0-30 24-4', 'none', 'stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"'))

const box = (x, y, w, h, fill, label, p) =>
  path(`M${x} ${y}l34-30h${w}l-34 30Z`, p[4]) + path(`M${x + w} ${y}l34-30v${h}l-34 30Z`, '#00000088') +
  rect(x, y, w, h, fill, 'rx="4"') + text(x + w / 2, y + h / 2 + 16, label, 44, '#fff', 'text-anchor="middle" letter-spacing="3"') + rect(x + 24, y + h - 54, w - 48, 8, p[3])

const gamepad = (p, x = 640, y = 400, s = 1.5) =>
  group(x, y, s,
    path('M-120-80h240q70 0 92 90l18 78q10 66-40 66-34 0-70-62h-240q-36 62-70 62-50 0-40-66l18-78q22-90 92-90Z', '#1c1038', `stroke="${p[4]}" stroke-width="7"`) +
    path('M-124-34h28v28h28v28h-28v28h-28V22h-28V-6h28Z', '#fff') +
    [[110, -28, p[3]], [142, 4, p[4]], [110, 36, '#4de8e0'], [78, 4, '#8b4dff']].map(([cx, cy, c]) => circle(cx, cy, 17, c)).join('') +
    circle(-40, 52, 24, p[4]) + circle(40, 52, 24, p[4]))

const shield = (p) =>
  path('M640 140 860 220v150c0 130-90 200-220 250-130-50-220-120-220-250V220Z', '#150c2c', `stroke="${p[4]}" stroke-width="12"`) +
  rect(560, 350, 160, 130, p[3], 'rx="20"') + path('M590 350v-45a50 55 0 0 1 100 0v45', 'none', `stroke="${p[3]}" stroke-width="22"`) +
  circle(640, 402, 20, '#150c2c') + rect(632, 410, 16, 38, '#150c2c')

const network = (p) => {
  const nodes = [[290, 220], [420, 470], [900, 180], [1010, 420], [760, 560], [250, 400], [640, 120]]
  return nodes.map(([x, y]) => path(`M640 360L${x} ${y}`, 'none', `stroke="${p[3]}" stroke-width="4" opacity=".6"`)).join('') +
    circle(640, 360, 150, '#140b2c', `stroke="${p[4]}" stroke-width="8"`) +
    path('M490 360h300M640 210v300M640 210q-130 150 0 300M640 210q130 150 0 300M512 285h256M512 435h256', 'none', `stroke="${p[4]}" stroke-width="5"`) +
    nodes.map(([x, y]) => circle(x, y, 38, p[4]) + circle(x, y - 9, 11, '#fff') + path(`M${x - 18} ${y + 20}q18-30 36 0Z`, '#fff')).join('')
}

const monitor = (p) =>
  rect(360, 160, 560, 350, '#0c0719', `rx="22" stroke="${p[4]}" stroke-width="10"`) + path('M590 515h100l24 60H566Z', p[4]) + rect(520, 575, 240, 18, p[4], 'rx="9"') +
  text(640, 420, '?', 250, p[3], 'text-anchor="middle"') + circle(950, 220, 48, p[3]) + text(950, 242, 'PC', 52, '#120a22', 'text-anchor="middle"')

const mapArt = (p) =>
  path('M330 150h620v420H330Z', '#0f2b45', `stroke="${p[3]}" stroke-width="9"`) +
  path('M380 190q120-30 230 10t210-4l60 90-40 80 30 90-60 60q-30 40-90 20l-40-80-90-10-60 60-100-30 20-90-80-80Z', '#2f7d5b') +
  path('M770 466q40 40 20 70M820 500q40 30 90 30', 'none', 'stroke="#2f7d5b" stroke-width="16" stroke-linecap="round" stroke-dasharray="26 22"') +
  path('M440 260q140 90 250 40t150 130', 'none', `stroke="${p[3]}" stroke-width="6" stroke-dasharray="14 12"`) +
  [[480, 250], [700, 320], [820, 420], [560, 380]].map(([x, y]) => path(`M${x} ${y}c-34-38-34-76 0-76s34 38 0 76Z`, p[4]) + circle(x, y - 50, 11, '#fff')).join('')

const versus = (p) =>
  [[430, '99', 'CRÍTICA', '#2f9e6e'], [850, '6.0', 'PÚBLICO', '#d9962b']].map(([x, big, label, c]) =>
    circle(x, 350, 165, c, 'stroke="#fff" stroke-width="10"') + text(x, 410, big, 170, '#fff', 'text-anchor="middle"') + text(x, 585, label, 56, p[3], 'text-anchor="middle" letter-spacing="6"')).join('') +
  text(640, 385, 'VS', 90, p[3], 'text-anchor="middle"')

/* ---------- Cenas ---------- */

const SCENES = {
  skyline: ['sunset', (p) => sun(p) + skyline(p) + ground(p) + palms(p[5])],
  highway: ['sunset', (p) => sun(p, 640, 470, 200) + road(p) + palms(p[5]) + car(640, 640, 0.82, p[4], p)],
  nightlife: ['neon', (p) => sun(p, 640, 380, 150) + skyline(p, 600, 40, 1240, 340) + ground(p, 600) + car(780, 668, 0.55, '#4de8e0', p)],
  keys: ['ocean', (p) => sun(p, 800, 430, 170) + water(p) + bridge(p) + boat(430, 640, 0.65, '#f4f1ff', p) + palm(1180, 720, 2.6, p[5])],
  grassrivers: ['swamp', (p) => sun(p, 520, 430, 160) + water(p, 480) + gator(680, 590, 1, p[5], p) + reeds(p[5]) + palm(1160, 700, 2, p[5])],
  kalaga: ['dawn', (p) => sun(p, 900, 300, 130) + mountains(p) + range(12).map((i) => pine(40 + i * 110 + rnd(-20, 20), 680, rnd(0.55, 1), p[5])).join('')],
  ambrosia: ['swamp', (p) => sun(p, 880, 360, 170) + factory(p) + ground(p) + reeds('#1d3a22')],
  gellhorn: ['dawn', (p) => sun(p, 380, 420, 150) + water(p, 520) + skyline(p, 520, 640, 1200, 150) + boat(430, 610, 0.9, p[5], p)],
  duo: ['sunset', (p) => sun(p, 640, 430, 250) + skyline(p, 600, 0, 1280, 120) + ground(p, 600) + person(560, 680, 1.35, p[5]) + person(720, 680, 1.28, p[5], true)],
  crew: ['neon', (p) => sun(p, 640, 420, 220) + ground(p, 620) + [300, 470, 640, 810, 980].map((x, i) => person(x, 690, 1 + (i % 2) * 0.16, p[5], i % 2 === 1)).join('')],
  garage: ['neon', (p) => sun(p, 640, 360, 220) + skyline(p, 540, 0, 1280, 140) + ground(p, 540) + car(640, 640, 1.35, p[4], p)],
  fleet: ['ocean', (p) => sun(p, 990, 330, 130) + water(p, 470) + rect(0, 440, 640, 80, p[5]) + car(300, 430, 0.7, p[4], p) + boat(910, 590, 0.75, '#f4f1ff', p) + plane(600, 190, 1.3, '#f4f1ff')],
  moto: ['sunset', (p) => sun(p, 640, 400, 220) + road(p) + palms(p[5]) + moto(640, 610, 1.25, p[4], p)],
  music: ['neon', (p) => card(vinyl(p))],
  radio: ['sunset', (p) => ground(p, 590) + radio(p) + palms(p[5])],
  review: ['night', (p) => card(score(p, '99', 'METASCORE'))],
  versus: ['night', (p) => card(versus(p))],
  record: ['sunset', (p) => card(chart(p)) + ground(p, 600)],
  money: ['swamp', (p) => card(money(p)) + ground(p, 574)],
  patch: ['night', (p) => card(patch(p))],
  editions: ['neon', (p) => card(box(340, 250, 240, 320, '#2a1455', 'STANDARD', p) + box(680, 190, 270, 380, '#8e2a72', 'ULTIMATE', p)) + ground(p, 600)],
  gamepad: ['sunset', (p) => card(gamepad(p, 640, 360, 1.7))],
  switch: ['ocean', (p) => card(person(390, 600, 1.4, p[5]) + person(890, 600, 1.34, p[5], true) + path('M510 280h250l-44-40M770 420H520l44 40', 'none', `stroke="${p[3]}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"`))],
  security: ['night', (p) => card(shield(p))],
  online: ['neon', (p) => card(network(p))],
  monitor: ['night', (p) => card(monitor(p))],
  map: ['ocean', (p) => card(mapArt(p))],
}

const svg = (theme, body, w = W, h = H) => {
  const p = P[theme]
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></linearGradient>
<linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[3]}"/><stop offset="1" stop-color="${p[4]}"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[5]}"/></linearGradient>
</defs>${body}</svg>`
}

const jpg = (markup, file) => sharp(Buffer.from(markup)).jpeg({ quality: 84, mozjpeg: true }).toFile(file)

let n = 0
for (const [name, [theme, draw]] of Object.entries(SCENES)) {
  seed = 1000 + n++ * 97
  const p = P[theme]
  await jpg(svg(theme, sky(p) + draw(p)), `${OUT}/${name}.jpg`)
}

// Imagem padrão para compartilhamento em redes sociais (1200×630).
seed = 7
const s = P.sunset
await jpg(
  svg('sunset', sky(s) + sun(s, 640, 450, 210) + skyline(s) + ground(s) + palms(s[5]) +
    rect(0, 0, W, H, '#0c0618', 'opacity=".3"') +
    text(640, 300, 'VICECITY NEWS', 140, '#fff', 'text-anchor="middle" letter-spacing="3"') +
    text(640, 390, 'BRASIL', 70, '#ffe9a6', 'text-anchor="middle" letter-spacing="34"'), 1200, 630),
  'public/og-default.jpg',
)

/* ---------- Ícones ---------- */

const mark = (rounded, inset) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffb457"/><stop offset=".55" stop-color="#ff3d9a"/><stop offset="1" stop-color="#7b2ff7"/></linearGradient></defs>
<rect width="64" height="64" rx="${rounded}" fill="#0c0618"/>
<g transform="translate(32 32) scale(${inset}) translate(-32 -32)">
<circle cx="32" cy="32" r="25" fill="url(#g)"/>
<path d="M5 38h54M5 45h54M5 51h54" stroke="#0c0618" stroke-width="2.6"/>
<g transform="translate(29 56) scale(.27)" fill="#0c0618"><path d="M-6 0C-4-50 0-100 12-140l10 2C16-98 11-50 11 0Z"/><path d="M17-140C-5-165-40-160-58-132c25-12 50-14 75-8ZM17-140c-8-30-34-45-62-38 28 6 46 20 62 38ZM17-140c10-32 38-46 66-36-28 4-48 18-66 36ZM17-140c26-20 58-12 72 14-22-14-47-18-72-14ZM17-140c24 2 40 22 38 46-8-22-20-35-38-46ZM17-140c-26 2-42 20-42 46 9-24 23-37 42-46Z"/></g>
</g></svg>`

fs.writeFileSync('public/favicon.svg', mark(14, 1))
const png = (markup, size) => sharp(Buffer.from(markup)).resize(size, size).png().toBuffer()
fs.writeFileSync('public/apple-touch-icon.png', await png(mark(0, 0.9), 180))
fs.writeFileSync('public/icon-192.png', await png(mark(14, 1), 192))
fs.writeFileSync('public/icon-512.png', await png(mark(14, 1), 512))
fs.writeFileSync('public/icon-maskable.png', await png(mark(0, 0.78), 512))

// favicon.ico com um PNG de 48px embutido.
const small = await png(mark(14, 1), 48)
const header = Buffer.alloc(22)
header.writeUInt16LE(1, 2) // tipo: ícone
header.writeUInt16LE(1, 4) // uma imagem
header.writeUInt8(48, 6)
header.writeUInt8(48, 7)
header.writeUInt16LE(1, 10)
header.writeUInt16LE(32, 12)
header.writeUInt32LE(small.length, 14)
header.writeUInt32LE(22, 18)
fs.writeFileSync('public/favicon.ico', Buffer.concat([header, small]))

// Folha de contato para revisão visual (fora de public/).
if (process.argv[2]) {
  const names = Object.keys(SCENES)
  const tiles = await Promise.all(names.map(async (name, i) => ({
    input: await sharp(`${OUT}/${name}.jpg`).resize(320, 180).toBuffer(),
    left: (i % 4) * 324,
    top: Math.floor(i / 4) * 184,
  })))
  await sharp({ create: { width: 1292, height: Math.ceil(names.length / 4) * 184, channels: 3, background: '#fff' } })
    .composite(tiles).jpeg().toFile(process.argv[2])
}

console.log(`${Object.keys(SCENES).length} artes e ícones gerados.`)
