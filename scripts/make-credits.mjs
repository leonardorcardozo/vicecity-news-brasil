// Gera IMAGENS-CREDITOS.md: origem de cada imagem de terceiros e onde é usada.
// Uso: npm run credits
import fs from 'node:fs'
import { seed } from '../server/seed.js'

const BASE = 'https://www.rockstargames.com/VI/_next/static/media/'
const QUERY = '?akim=1&imdensity=1&imwidth=1920'
const SCREENSHOTS = 'https://www.rockstargames.com/VI/media/screenshots'
const ARTWORK = 'https://www.rockstargames.com/VI/media/artwork-wallpapers'
const BAIXADO_EM = '03/12/2026'

// Nome do arquivo no site de origem.
const ORIGINALS = `Vice_City_01.135x56yoeu.6t.jpg
Vice_City_05.0~r~o0jzpp4a-.jpg
Vice_City_10.0f1q-xa_4q8r2.jpg
Leonida_Keys_01.0zgz7tveur6y8.jpg
Leonida_Keys_03.0v_3~-9ceyixc.jpg
Port_Gellhorn_01.0fmisvza-5-cq.jpg
Grassrivers_01.1096rw4lbjur_.jpg
Grassrivers_02.0teqs5xe2pem1.jpg
Ambrosia_01.0rqphs0gazkm..jpg
Mount_Kalaga_National_Park_01.0v5fl0f83hjv_.jpg
Jason_Duval_01.07m377xeb6jhq.jpg
Lucia_Caminos_01.0a7yqvewctkfp.jpg
Jason_and_Lucia_01.0naeahss9-1x6.jpg
Jason_and_Lucia_02.0uig00eojlokf.jpg
Jason_and_Lucia_03.15z-.c0tptrzs.jpg
Jason_and_Lucia_04.0m7i~huzhskdw.jpg
Jason_and_Lucia_05.0ypw_.fz.~4k0.jpg
Jason_and_Lucia_06.1035xf1yo78.b.jpg
Jason_and_Lucia_07.1699ivog8~w1n.jpg
Jason_and_Lucia_08.0.bq0bdrl6g5y.jpg
Cal_Hampton_01.0xlil231_osh4.jpg
Boobie_Ike_01.0-wji2pg5anfs.jpg
DreQuan_Priest_01.0_0~wi-ipdj35.jpg
Real_Dimez_01.0djwwboo8-glx.jpg
Raul_Bautista_01.0md1ii-yrn96r.jpg
Brian_Heder_01.0r.ute88os9k-.jpg
ULTIMATE_EDITION_01.16qc1xq5nigg1.jpg
ULTIMATE_EDITION_GROTTI_CHEETAH_01.0a.wy3s_ogjey.jpg
ULTIMATE_EDITION_SQUALO_01.0cim7hj58ypb1.jpg
ULTIMATE_EDITION_VAPID_BUGGY_01.0jxfiql~371ik.jpg
ULTIMATE_EDITION_VAPID_GANADO_RETRO_BUILD_01.062dgvkwdynw5.jpg
VINTAGE_VICE_CITY_PACK_01.05zaof7o1uz.3.jpg
VINTAGE_VICE_CITY_PACK_VAPID_STANIER_01.004m_8d1~qngy.jpg
Leonida_Map_Poster.08ir77j-.26ny.jpg
Official_Cover_Art_landscape.12.uu2irr.2_a.jpg
Jason_and_Lucia_Robbery_landscape.09c8a~do21h4p.jpg`.split('\n')

const localName = (original) => `${original.split('.')[0].toLowerCase().replaceAll('_', '-')}.jpg`

const usedIn = (path) =>
  seed.posts
    .filter((p) => p.image === path || p.content.includes(`(${path})`))
    .map((p) => `${p.title} (\`/materia/${p.slug}\`)`)
    .join('<br>') || '— (não usada em matéria)'

const rows = ORIGINALS.map((original) => {
  const file = localName(original)
  const artwork = /^(Leonida_Map|Official_Cover|Jason_and_Lucia_Robbery)/.test(original)
  return `| \`public/img/rockstar/${file}\` | Rockstar Games | [arquivo](${BASE}${original}${QUERY}) · [página](${artwork ? ARTWORK : SCREENSHOTS}) | ${usedIn(`/img/rockstar/${file}`)} |`
})

const maps = fs
  .readdirSync('public/img/mapas')
  .map((file) => `| \`public/img/mapas/${file}\` | Pôster de Rockstar Games, marcações do portal | derivada de \`leonida-map-poster.jpg\` | ${usedIn(`/img/mapas/${file}`)} |`)

fs.writeFileSync(
  'IMAGENS-CREDITOS.md',
  `# Origem das imagens

Baixadas em ${BAIXADO_EM} do site oficial de GTA VI. **Titular:** Rockstar Games (Take-Two Interactive).

**Autorização: ainda não solicitada.** Fale com o titular antes de publicar o site, especialmente com anúncios.

Canais para contato (confirme nas páginas antes de enviar):

- Rockstar Games: https://www.rockstargames.com
- Take-Two Interactive (empresa controladora): https://www.take2games.com

## Imagens do jogo (${rows.length})

| Arquivo no projeto | Titular | Origem | Usada em |
| --- | --- | --- | --- |
${rows.join('\n')}

## Mapas com marcações (${maps.length})

| Arquivo no projeto | Titular | Origem | Usada em |
| --- | --- | --- | --- |
${maps.join('\n')}

## Imagens que não são de terceiros

As ilustrações em \`public/art/\`, os ícones e \`public/og-default.jpg\` são gerados por \`scripts/generate-art.mjs\`.

Imagens enviadas depois pelo painel não entram nesta lista: registre a origem de cada uma.
`,
)
console.log(`IMAGENS-CREDITOS.md: ${rows.length} imagens e ${maps.length} mapas.`)
