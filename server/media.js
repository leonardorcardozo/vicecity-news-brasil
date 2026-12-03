// Imagens de cada matéria inicial: capa e fotos no corpo do texto.
// Imagens do jogo: © Rockstar Games (ver IMAGENS-CREDITOS.md).
const R = (name) => `/img/rockstar/${name}.jpg`
const M = (name) => `/img/mapas/${name}.jpg`

const OFICIAL = 'Rockstar Games'
const ILUSTRATIVA = 'Rockstar Games · imagem ilustrativa'
const MAPA = 'Mapa oficial da Rockstar Games, com marcações nossas'

// [onde, imagem, legenda] — onde: 'inicio', 'fim' ou o texto do subtítulo (a imagem entra no fim daquela seção).
export const MEDIA = {
  'gta-vi-recorde-vendas-primeiro-dia': {
    cover: [R('official-cover-art-landscape'), `Arte de capa oficial. ${OFICIAL}`],
    images: [['fim', R('jason-and-lucia-robbery-landscape'), 'Ilustração oficial de Jason e Lucia']],
  },
  'gta-vi-nota-99-metacritic': {
    cover: [R('jason-and-lucia-04'), OFICIAL],
    images: [['fim', R('official-cover-art-landscape'), 'Arte de capa oficial de GTA VI']],
  },
  'critica-vs-publico-gta-vi': {
    cover: [R('vice-city-05'), ILUSTRATIVA],
    images: [['fim', R('jason-and-lucia-05'), 'Imagem ilustrativa do jogo']],
  },
  'atualizacao-1-003-000-gta-vi': {
    cover: [R('jason-and-lucia-05'), ILUSTRATIVA],
    images: [],
  },
  'trilha-sonora-original-gta-vi-11-dezembro': {
    cover: [R('real-dimez-01'), 'Rockstar Games · imagem ilustrativa, não é a capa do álbum'],
    images: [],
  },
  'radios-de-gta-vi': {
    cover: [R('ultimate-edition-vapid-ganado-retro-build-01'), ILUSTRATIVA],
    images: [['fim', R('jason-and-lucia-03'), 'Jason e Lucia na estrada']],
  },
  'precos-edicoes-gta-vi': {
    cover: [R('ultimate-edition-01'), `Divulgação da Ultimate Edition. ${OFICIAL}`],
    images: [['O que muda na Ultimate', R('ultimate-edition-grotti-cheetah-01'), "Grotti Cheetah, um dos itens da Ultimate Edition"]],
  },
  'pacote-vintage-vice-city': {
    cover: [R('vintage-vice-city-pack-01'), `Divulgação do Vintage Vice City Pack. ${OFICIAL}`],
    images: [['O que vem no pacote', R('vintage-vice-city-pack-vapid-stanier-01'), 'Vapid Stanier 1955 do Vintage Vice City Pack']],
  },
  'veiculos-bonus-gta-vi': {
    cover: [R('ultimate-edition-grotti-cheetah-01'), `Grotti Cheetah. ${OFICIAL}`],
    images: [
      ['Sobre quatro rodas', R('vintage-vice-city-pack-vapid-stanier-01'), 'Vapid Stanier 1955'],
      ['Sobre quatro rodas', R('ultimate-edition-vapid-buggy-01'), 'Vapid Dominator Buggy'],
      ['Sobre quatro rodas', R('ultimate-edition-vapid-ganado-retro-build-01'), 'Vapid Ganado (versão retrô)'],
      ['Duas rodas e água', R('ultimate-edition-squalo-01'), 'Lancha Shitzu Squalo'],
    ],
  },
  'tipos-de-veiculos-gta-vi': {
    cover: [R('leonida-keys-01'), `Hidroavião sobre as Keys. ${OFICIAL}`],
    images: [
      ['Na cidade', R('jason-duval-01'), 'Jason ao lado de uma moto'],
      ['Nas ilhas e pântanos', R('ultimate-edition-squalo-01'), 'Lancha perto de Vice City'],
      ['Longas distâncias', R('vice-city-01'), 'Jato sobre o letreiro de Vice City'],
    ],
  },
  'motos-de-gta-vi': {
    cover: [R('ambrosia-01'), `Motoqueiros em Ambrosia. ${OFICIAL}`],
    images: [
      ['Modelos citados', R('mount-kalaga-national-park-01'), 'Motos de trilha. O modelo não foi identificado'],
      ['Modelos citados', R('jason-duval-01'), 'Moto esportiva ao lado de Jason. O modelo não foi identificado'],
    ],
  },
  'jason-e-lucia-protagonistas': {
    cover: [R('jason-and-lucia-01'), `Jason e Lucia. ${OFICIAL}`],
    images: [
      ['A dupla', R('jason-duval-01'), 'Jason Duval'],
      ['A dupla', R('lucia-caminos-01'), 'Lucia Caminos'],
    ],
  },
  'personagens-secundarios-gta-vi': {
    cover: [R('boobie-ike-01'), `Boobie Ike. ${OFICIAL}`],
    images: [
      ['O elenco', R('cal-hampton-01'), 'Cal Hampton'],
      ['O elenco', R('boobie-ike-01'), 'Boobie Ike'],
      ['O elenco', R('drequan-priest-01'), "Dre'Quan Priest"],
      ['O elenco', R('real-dimez-01'), 'Real Dimez'],
      ['O elenco', R('raul-bautista-01'), 'Raul Bautista'],
      ['O elenco', R('brian-heder-01'), 'Brian Heder'],
    ],
  },
  'relacionamento-jason-lucia': {
    cover: [R('jason-and-lucia-07'), OFICIAL],
    images: [['Quatro níveis', R('jason-and-lucia-03'), 'Jason e Lucia juntos']],
  },
  'como-trocar-entre-jason-e-lucia': {
    cover: [R('jason-and-lucia-06'), ILUSTRATIVA],
    images: [['fim', R('lucia-caminos-01'), 'Lucia Caminos, uma das personagens jogáveis']],
  },
  'guia-dinheiro-comeco-gta-vi': {
    cover: [R('jason-and-lucia-02'), `Jason e Lucia em um cofre. ${OFICIAL}`],
    images: [],
  },
  'guia-seguranca-conta': {
    cover: [R('raul-bautista-01'), ILUSTRATIVA],
    images: [],
  },
  'guia-regioes-de-leonida': {
    cover: [M('leonida-capa'), MAPA],
    images: [
      ['inicio', M('leonida-regioes'), `As seis regiões no mapa de Leonida. Toque para ampliar. ${MAPA}`],
      ['fim', M('vice-city'), 'Vice City, quadrante G7, no sudeste'],
      ['fim', R('vice-city-10'), 'Vice City'],
      ['fim', M('keys'), 'Leonida Keys, do quadrante K6 ao L3, no extremo sul'],
      ['fim', R('leonida-keys-01'), 'Leonida Keys'],
      ['fim', M('grassrivers'), 'Grassrivers, quadrante I5, no sudoeste'],
      ['fim', R('grassrivers-01'), 'Grassrivers'],
      ['fim', M('port-gellhorn'), 'Port Gellhorn, quadrante E3, na costa oeste'],
      ['fim', R('port-gellhorn-01'), 'Port Gellhorn'],
      ['fim', M('ambrosia'), 'Ambrosia, quadrante E6, no centro-norte'],
      ['fim', R('ambrosia-01'), 'Ambrosia'],
      ['fim', M('monte-kalaga'), 'Parque Nacional do Monte Kalaga, quadrante C5, no norte'],
      ['fim', R('mount-kalaga-national-park-01'), 'Monte Kalaga'],
    ],
  },
  'vice-city-guia': {
    cover: [R('vice-city-10'), `Vice City. ${OFICIAL}`],
    images: [
      ['inicio', M('vice-city'), `Onde fica Vice City: quadrante G7. ${MAPA}`],
      ['O clima', R('vice-city-05'), 'Praia em Vice City'],
      ['O clima', R('vice-city-01'), 'Letreiro de Vice City'],
    ],
  },
  'keys-e-grassrivers': {
    cover: [R('leonida-keys-03'), `Leonida Keys. ${OFICIAL}`],
    images: [
      ['Leonida Keys', M('keys'), `Onde ficam as Keys: extremo sul, do quadrante K6 ao L3. ${MAPA}`],
      ['Leonida Keys', R('leonida-keys-01'), 'Pontes e ilhas das Keys'],
      ['Grassrivers', M('grassrivers'), `Onde fica Grassrivers: quadrante I5. ${MAPA}`],
      ['Grassrivers', R('grassrivers-01'), 'Grassrivers'],
      ['Grassrivers', R('grassrivers-02'), 'Outra vista de Grassrivers'],
    ],
  },
  'gta-vi-online-ainda-sem-data': {
    cover: [R('jason-and-lucia-08'), 'Rockstar Games · imagem ilustrativa, não é do modo online'],
    images: [],
  },
  'perguntas-gta-vi-online': {
    cover: [R('jason-and-lucia-robbery-landscape'), 'Rockstar Games · imagem ilustrativa, não é do modo online'],
    images: [],
  },
  'versao-pc-nao-confirmada': {
    cover: [R('vice-city-01'), 'Rockstar Games · imagem ilustrativa, não é de uma versão para PC'],
    images: [],
  },
  'edicao-em-disco-rumor': {
    cover: [R('official-cover-art-landscape'), `Arte de capa oficial. ${OFICIAL}`],
    images: [],
  },
}

export function withMedia(post) {
  const media = MEDIA[post.slug]
  if (!media) return post
  const markdown = ([, src, caption]) => `![${caption}](${src})`
  const at = (where) => media.images.filter(([w]) => w === where).map(markdown)

  // Divide o texto em seções (a introdução e cada "## subtítulo").
  const sections = post.content.split(/^(?=## )/m).map((section) => {
    const heading = section.match(/^## (.+)$/m)?.[1].trim()
    const images = heading ? at(heading) : []
    return [section.trim(), ...images].join('\n\n')
  })

  return {
    ...post,
    image: media.cover[0],
    imageCaption: media.cover[1],
    content: [...at('inicio'), ...sections, ...at('fim')].join('\n\n'),
  }
}
