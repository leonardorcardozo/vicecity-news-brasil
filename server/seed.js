// Conteúdo inicial. Os fatos citam suas fontes; revise tudo antes de colocar o site no ar.
import { withMedia } from './media.js'

let n = 0
const post = (slug, art, category, verification, publishedAt, data) => ({
  id: `p${++n}`,
  slug,
  category,
  verification,
  publishedAt,
  updatedAt: publishedAt,
  image: `/art/${art}.jpg`,
  cover: 'sunset',
  views: 0,
  status: 'published',
  featured: false,
  author: 'Redação',
  tags: [],
  sources: [],
  ...data,
})

const src = (label, url) => ({ label, url })

const METACRITIC = src('Metacritic', 'https://www.metacritic.com/game/grand-theft-auto-vi/')
const GEMATSU = src('Gematsu', 'https://www.gematsu.com/2026/06/grand-theft-auto-vi-pricing-ultimate-edition-and-pre-order-bonuses-announced')
const ROCKSTAR = src('Rockstar Games — GTA VI', 'https://www.rockstargames.com/VI')

export const seed = {
  settings: {
    siteName: 'ViceCity News Brasil',
    tagline: 'O portal brasileiro de notícias, guias e bastidores de GTA VI',
    contactEmail: 'contato@seudominio.com.br',
    ticker: [
      'GTA VI já está disponível para PS5 e Xbox Series X|S',
      'Metacritic: nota 99 da crítica',
      'Atualização 1.003.000 traz mais de 100 correções',
      'Trilha sonora original chega em 11 de dezembro',
      'GTA VI Online ainda não tem data oficial',
    ],
    event: { label: 'Trilha sonora original de GTA VI', date: '2026-12-11T03:00:00.000Z' },
    social: { youtube: '', instagram: '', tiktok: '', x: '', discord: '' },
  },
  ads: {
    publisherId: '',
    enabled: true,
    testMode: true,
    slots: {
      leaderboard: { enabled: true, slotId: '' },
      infeed: { enabled: true, slotId: '' },
      sidebar: { enabled: true, slotId: '' },
      inArticle: { enabled: true, slotId: '' },
      articleEnd: { enabled: true, slotId: '' },
    },
  },
  subscribers: [],
  posts: [
    /* ---------- Rockstar e notícias ---------- */
    post('gta-vi-recorde-vendas-primeiro-dia', 'record', 'rockstar', 'confirmado', '2026-11-20T15:00:00.000Z', {
      title: 'GTA VI fatura US$ 3,79 bilhões no primeiro dia, informa Take-Two',
      excerpt: 'Segundo a própria empresa, é o maior lançamento já registrado em qualquer mídia de entretenimento.',
      featured: true,
      tags: ['vendas', 'take-two', 'recorde'],
      sources: [
        src('Quartz', 'https://qz.com/gta-vi-day-one-sales-record-take-two-112326'),
        src('The Next Web', 'https://thenextweb.com/news/gta-vi-3-79b-day-one-sales-biggest-launch'),
      ],
      content: `A Take-Two Interactive informou que **Grand Theft Auto VI** somou US$ 3,79 bilhões em vendas no varejo até o fim de 19 de novembro, dia do lançamento no PlayStation 5 e no Xbox Series X|S.

## O que o número representa

De acordo com a companhia, trata-se de um recorde para o lançamento de um produto de entretenimento, em qualquer formato.

## Um detalhe importante

O valor é uma **estimativa da própria Take-Two**. Veículos que cobriram o anúncio destacaram que a empresa não detalhou o método de cálculo e que não há verificação independente.

## O que acompanhar agora

- Os próximos resultados trimestrais da Take-Two
- Novidades sobre o modo online
- O calendário de atualizações da Rockstar`,
    }),
    post('gta-vi-nota-99-metacritic', 'review', 'noticias', 'confirmado', '2026-12-03T03:05:00.000Z', {
      title: 'GTA VI marca 99 no Metacritic e se junta ao topo histórico',
      excerpt: 'Nota da crítica iguala a de The Legend of Zelda: Ocarina of Time, a mais alta já registrada no agregador.',
      featured: true,
      tags: ['review', 'metacritic', 'crítica'],
      sources: [METACRITIC, src('G2A News', 'https://www.g2a.com/news/gta-6-news/gta-vi-reviews-are-in-99-on-metacritic-and-what-critics-agree-on/')],
      content: `**Grand Theft Auto VI** aparece com nota **99 de 100** no Metacritic, com o selo de aclamação universal. Na consulta de 3 de dezembro, a versão de PS5 reunia mais de 150 análises da imprensa.

## Um empate histórico

A nota iguala a de **The Legend of Zelda: Ocarina of Time**, que por décadas ocupou sozinho o topo do agregador.

## O que a crítica elogiou e criticou

Entre as avaliações máximas está a do IGN, com 10 de 10. As ressalvas mais citadas envolvem:

- A limitação a 30 quadros por segundo
- Controles considerados pesados em alguns momentos

## A nota do público é outra

A avaliação dos usuários está bem abaixo da crítica. Explicamos o contraste em uma análise separada.`,
    }),
    post('critica-vs-publico-gta-vi', 'versus', 'noticias', 'analise', '2026-12-03T03:00:00.000Z', {
      title: 'Crítica x público: por que as notas de GTA VI são tão diferentes',
      excerpt: 'Enquanto a imprensa dá 99, a média dos usuários fica perto de 6. O que dá para concluir disso?',
      tags: ['análise', 'metacritic', 'comunidade'],
      sources: [METACRITIC, src('Space4Games', 'https://space4games.com/en/games-en/gta-6-metacritic-reviews-state-news/')],
      content: `Na consulta de 3 de dezembro, o Metacritic mostrava **99** para a crítica e **6.0** para o público, com mais de 120 mil avaliações de usuários.

## Opinião dividida, não apenas negativa

Na mesma consulta, pouco mais da metade das notas de usuários era positiva, e cerca de quatro em cada dez eram negativas. A média baixa vem dessa polarização.

## O que pode explicar

- Críticos e jogadores dão pesos diferentes a desempenho e controles
- Notas extremas, para cima ou para baixo, são comuns em lançamentos muito esperados
- Problemas técnicos das primeiras semanas afetam a impressão inicial

## Nossa leitura

Nenhum dos dois números conta a história toda. Se desempenho é prioridade para você, vale ler análises que falem especificamente de quadros por segundo e acompanhar as notas de atualização.`,
    }),
    post('atualizacao-1-003-000-gta-vi', 'patch', 'noticias', 'confirmado', '2026-12-01T20:00:00.000Z', {
      title: 'Atualização 1.003.000 de GTA VI corrige mais de 100 problemas',
      excerpt: 'Pacote de 30 de novembro foca em estabilidade, áudio e progressão da história, sem conteúdo novo.',
      featured: true,
      tags: ['atualização', 'patch', 'correções'],
      sources: [
        src('Forbes', 'https://www.forbes.com/sites/brianmazique/2026/12/01/rockstars-new-gta-6-update-doesnt-add-anything-it-tries-to-unstick-the-story-the-weather-and-the-crashes/'),
        src('Push Square', 'https://www.pushsquare.com/news/2026/11/first-gta-6-ps5-patch-live-now-get-all-the-details-here'),
        src('ComicBook', 'https://comicbook.com/gaming/news/gta-6-grand-theft-auto-vi-update-patch-notes-ps5-xbox-november-23/'),
      ],
      content: `A Rockstar liberou em 30 de novembro a atualização **1.003.000** de GTA VI, com 117 correções listadas e nenhum conteúdo novo.

## Principais correções

- Áudio ausente ou fora de sincronia
- Telas pretas e travamentos
- Um problema no Capítulo 2 em que o horário do dia parava de avançar

## Tamanho do download

Cerca de 1,18 GB no PS5 e 2,34 GB no Xbox Series X|S.

## A atualização anterior

A versão 1.002.002, de 23 de novembro, já havia tratado travamentos, clima preso, falhas no salvamento automático, ligações que bloqueavam a história e um nível de procurado que não saía.

**Dica:** confira se o console está com a atualização automática ativada.`,
    }),
    post('trilha-sonora-original-gta-vi-11-dezembro', 'music', 'noticias', 'confirmado', '2026-12-02T13:00:00.000Z', {
      title: 'Trilha sonora original de GTA VI chega em 11 de dezembro',
      excerpt: 'Álbum com 30 faixas do duo Justice e convidados terá edições em CD, vinil e streaming.',
      featured: true,
      tags: ['música', 'trilha sonora', 'justice'],
      sources: [src('Screen Rant', 'https://screenrant.com/gta-6-original-score-december-release/')],
      content: `O álbum **Grand Theft Auto VI: Original Score** está previsto para 11 de dezembro.

## O que esperar

A trilha reúne **30 faixas** originais da dupla francesa **Justice**, com participação de outros artistas.

## Formatos

Além das plataformas de streaming, há edições em CD duplo e vinil triplo.

## Por que isso importa

A música sempre foi parte central da identidade da série. Uma trilha lançada à parte dá aos fãs mais uma forma de levar Leonida para fora do console.`,
    }),
    post('radios-de-gta-vi', 'radio', 'noticias', 'guia', '2026-11-29T14:00:00.000Z', {
      title: 'Rádios de GTA VI: conheça algumas estações de Leonida',
      excerpt: 'Do pop ao jazz, um roteiro pelas emissoras que acompanham você ao volante.',
      tags: ['música', 'rádio'],
      sources: [src('Consequence', 'https://consequence.net/2026/11/gta-6-radio-stations-songs-soundtrack/')],
      content: `As rádios são uma tradição de GTA. Levantamentos publicados após o lançamento citam, entre outras:

## Estações

- Vice City FM
- Flash FM
- Stockyard FM
- CircoLoco Records Radio
- The Vault Radio
- Leonida Jazz Radio
- Worldwide FM

## Dica de uso

Testar estações diferentes em cada região muda bastante o clima dos passeios.

*As listas de músicas variam entre as publicações, por isso não reproduzimos um total de faixas.*`,
    }),
    post('precos-edicoes-gta-vi', 'editions', 'rockstar', 'confirmado', '2026-11-19T10:00:00.000Z', {
      title: 'Standard ou Ultimate: as edições e os preços de GTA VI',
      excerpt: 'Nos Estados Unidos, os valores anunciados são US$ 79,99 e US$ 99,99.',
      tags: ['preço', 'edições', 'ultimate'],
      sources: [GEMATSU, ROCKSTAR],
      content: `A Rockstar anunciou em junho os preços de lançamento de GTA VI.

## Valores nos Estados Unidos

| Edição | Preço |
| --- | --- |
| Standard | US$ 79,99 |
| Ultimate | US$ 99,99 |

## O que muda na Ultimate

A Rockstar descreve a edição como uma coleção exclusiva de itens espalhados pela história de Jason e Lucia.

## Antes de comprar

Preços no Brasil variam conforme a loja e a plataforma. Consulte o valor atual na PlayStation Store ou na Microsoft Store.`,
    }),
    post('pacote-vintage-vice-city', 'garage', 'noticias', 'confirmado', '2026-11-24T16:00:00.000Z', {
      title: 'Pacote Vintage Vice City passa a ser vendido separadamente',
      excerpt: 'Antigo bônus de pré-venda agora aparece nas lojas digitais por US$ 4,99.',
      tags: ['dlc', 'pré-venda', 'vice city'],
      sources: [src('GTABoom', 'https://www.gtaboom.com/gta-6-just-turned-a-preorder-bonus-into-a-499-add-on-040b'), GEMATSU],
      content: `Quem não garantiu o jogo na pré-venda agora pode comprar o **Vintage Vice City Pack** por US$ 4,99.

## O que vem no pacote

- Um Vapid Stanier 1955 em duas cores, com garagem
- Roupas e penteados para Jason e Lucia
- Uma estampa tropical para armas

## Diferença em relação ao bônus

A versão avulsa não inclui o período de GTA+ oferecido em algumas pré-vendas digitais.`,
    }),

    /* ---------- Veículos ---------- */
    post('veiculos-bonus-gta-vi', 'fleet', 'veiculos', 'confirmado', '2026-11-27T12:00:00.000Z', {
      title: 'Do Cheetah ao Squalo: veículos citados nas edições especiais',
      excerpt: 'Carros, moto, caiaque e lancha aparecem entre os bônus de GTA VI.',
      tags: ['carros', 'ultimate', 'veículos'],
      sources: [src('GTA6 Fans', 'https://gta6fans.net/vehicles/')],
      content: `A Rockstar divulgou poucos nomes de veículos oficialmente. Os exemplos mais claros estão nos bônus de edição e pré-venda.

## Sobre quatro rodas

- Grotti Cheetah 1995
- Vapid Stanier 1955
- Vapid Dominator Buggy 1967
- Vapid Ganado

## Duas rodas e água

- Moto Dinka Enduro
- Caiaque Crest Kayak
- Lancha Shitzu Squalo`,
    }),
    post('tipos-de-veiculos-gta-vi', 'highway', 'veiculos', 'guia', '2026-11-26T15:00:00.000Z', {
      title: 'Terra, água e ar: como se locomover por Leonida',
      excerpt: 'Um guia rápido sobre os tipos de veículos e quando cada um faz mais sentido.',
      tags: ['veículos', 'dicas'],
      sources: [src('EGamers', 'https://egamers.io/gta-6-vehicle-list-which-types-are-confirmed-likely-or-still-unverified/')],
      content: `Segundo levantamentos da imprensa, GTA VI conta com **carros, motos, bicicletas, barcos, aviões e helicópteros**.

## Na cidade

Motos e carros compactos facilitam desviar do trânsito de Vice City.

## Nas ilhas e pântanos

Barcos abrem atalhos nas Leonida Keys e em áreas alagadas.

## Longas distâncias

Aeronaves encurtam o caminho até o norte do mapa.

## Antes de sair

Um veículo resistente costuma valer mais que um rápido quando há polícia no encalço.`,
    }),
    post('motos-de-gta-vi', 'moto', 'veiculos', 'rumor', '2026-11-23T18:00:00.000Z', {
      title: 'Motos de GTA VI: os modelos que circulam nas listas de fãs',
      excerpt: 'Nomes conhecidos da série aparecem em levantamentos não oficiais.',
      tags: ['motos', 'veículos'],
      sources: [src('Games.gg', 'https://games.gg/grand-theft-auto-vi/guides/gta-6-vehicles-list/')],
      content: `Os modelos abaixo aparecem em listas feitas por fãs. **Não conferimos um a um no jogo**, e as publicações discordam sobre o total de veículos.

## Modelos citados

- Principe Alvino V1
- Western Zombie Chopper
- LCC Avarus
- Maibatsu Manchez
- Maibatsu Sanchez
- Nagasaki Carbon RS

## Encontrou outra?

Mande sua correção pela página de contato.`,
    }),

    /* ---------- Personagens ---------- */
    post('jason-e-lucia-protagonistas', 'duo', 'personagens', 'guia', '2026-11-22T14:00:00.000Z', {
      title: 'Jason e Lucia: quem são os protagonistas de GTA VI',
      excerpt: 'Uma dupla no centro de uma conspiração que atravessa o estado de Leonida.',
      tags: ['jason', 'lucia', 'história'],
      sources: [ROCKSTAR],
      content: `GTA VI é contado a partir de dois pontos de vista: **Jason Duval** e **Lucia Caminos**.

## A dupla

Quando um golpe que parecia simples dá errado, os dois se veem no meio de uma conspiração que se espalha pelo estado. Para sair vivos, precisam confiar um no outro.

## Duas perspectivas

Alternar entre eles muda o ponto de vista sobre os mesmos acontecimentos e é parte central da proposta.

*Este texto evita spoilers da campanha.*`,
    }),
    post('personagens-secundarios-gta-vi', 'crew', 'personagens', 'guia', '2026-11-21T18:00:00.000Z', {
      title: 'Quem é quem: os personagens ao redor de Jason e Lucia',
      excerpt: 'Os nomes apresentados no material de divulgação, para você não se perder.',
      tags: ['elenco', 'história'],
      sources: [src('Leonida Hub', 'https://leonidahub.org/en/lore'), ROCKSTAR],
      content: `Além dos protagonistas, o material de divulgação apresentou um elenco de apoio.

## O elenco

- **Cal Hampton**, amigo de Jason
- **Boobie Ike**, figura conhecida de Vice City
- **Dre'Quan Priest**, ligado ao mundo da música
- **Real Dimez**, dupla musical
- **Raul Bautista**, assaltante experiente
- **Brian Heder**, traficante veterano das Keys

*Sem spoilers sobre o destino de ninguém.*`,
    }),
    post('relacionamento-jason-lucia', 'switch', 'personagens', 'guia', '2026-11-28T11:00:00.000Z', {
      title: 'Como funciona o relacionamento entre Jason e Lucia',
      excerpt: 'Suas atitudes pesam na parceria. Veja o que guias publicados após o lançamento descrevem.',
      tags: ['jason', 'lucia', 'mecânicas'],
      sources: [
        src('SVG', 'https://www.svg.com/2321138/gta-6-relationship-system-explained-jason-lucia/'),
        src('Gaming Dojo', 'https://gamingdojo.net/guides/jason-lucia-relationship/'),
      ],
      content: `A parceria dos protagonistas é um sistema do jogo, não apenas parte do roteiro.

## Quatro níveis

Guias descrevem quatro estágios, que vão de *Running on Empty* até *Hot Together*.

## O que influencia

O comportamento fora das missões principais pesa na relação. Passar muito tempo controlando apenas um dos dois pode reduzir o nível.

## Dica

Divida o tempo entre os dois personagens. O romance é descrito como opcional.`,
    }),

    /* ---------- Guias ---------- */
    post('como-trocar-entre-jason-e-lucia', 'gamepad', 'guias', 'guia', '2026-11-30T12:00:00.000Z', {
      title: 'Como trocar entre Jason e Lucia no controle',
      excerpt: 'Os comandos para alternar de personagem no PS5 e no Xbox Series X|S.',
      tags: ['controles', 'dicas'],
      sources: [
        src('SCUF', 'https://www.scufgaming.com/us/en/gaming/games/grand-theft-auto/can-you-switch-between-jason-and-lucia/'),
        src('Gaming Dojo', 'https://gamingdojo.net/guides/jason-lucia-relationship/'),
      ],
      content: `## Quando a troca é liberada

A maioria dos guias indica que a troca livre abre no **Capítulo 2**.

## Comandos

1. Segure o direcional para a **direita** para abrir o menu do parceiro
2. Pressione **R1** no PS5 ou **RB** no Xbox

## Atenção

Segure o botão. Um toque rápido pode ter outra função, como detonar explosivos já posicionados.`,
    }),
    post('guia-dinheiro-comeco-gta-vi', 'money', 'guias', 'guia', '2026-11-27T19:00:00.000Z', {
      title: 'Primeiras horas: como não perder dinheiro em GTA VI',
      excerpt: 'Cuidados simples no começo da campanha, sem spoilers de história.',
      tags: ['dinheiro', 'dicas', 'iniciantes'],
      sources: [
        src('Everything Edinburgh', 'https://everythingedinburgh.com/games/gaming/gta-6-how-to-make-money/'),
        src('Red Bull', 'https://www.redbull.com/int-en/gta-6-beginners-guide'),
      ],
      content: `## Dinheiro no bolso corre risco

Antes de ter conta bancária, ser preso ou morrer faz perder o valor que você carrega.

## Não faça "farm" cedo demais

Guias apontam que o dinheiro acumulado no Capítulo 1 não segue adiante. Aproveite a história.

## Guarde uma reserva

Algumas missões só começam quando há um valor mínimo disponível.

## Paciência compensa

As oportunidades mais lucrativas aparecem conforme a campanha avança.`,
    }),
    post('guia-seguranca-conta', 'security', 'guias', 'guia', '2026-11-21T11:00:00.000Z', {
      title: 'Proteja sua conta antes de entrar em Leonida',
      excerpt: 'Passos simples para evitar dor de cabeça com golpes que exploram o hype.',
      tags: ['segurança', 'dicas'],
      content: `Lançamentos grandes atraem golpistas. Faça este checklist.

## Ative a verificação em duas etapas

Na sua conta PlayStation ou Xbox e também na conta Rockstar.

## Use senhas diferentes

Um gerenciador de senhas ajuda a não repetir a mesma em vários serviços.

## Confira o endereço do site

Antes de digitar qualquer dado, veja se o domínio é o oficial.

## Desconfie de promessas

Dinheiro de graça no jogo e downloads para PC são iscas comuns.`,
    }),

    /* ---------- Mapa ---------- */
    post('guia-regioes-de-leonida', 'map', 'mapa', 'guia', '2026-11-25T12:00:00.000Z', {
      title: 'Mapa de Leonida: as seis regiões apresentadas',
      excerpt: 'De Vice City ao Monte Kalaga, um resumo dos cenários do estado fictício.',
      tags: ['mapa', 'leonida'],
      sources: [src('Mobalytics', 'https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-interactive-map'), ROCKSTAR],
      content: `O estado de **Leonida** vai muito além da praia.

## As regiões

| Região | Destaque |
| --- | --- |
| Vice City | Metrópole litorânea |
| Leonida Keys | Arquipélago tropical |
| Grassrivers | Pântanos |
| Port Gellhorn | Cidade costeira decadente |
| Ambrosia | Área rural e industrial |
| Monte Kalaga | Parque nacional |

## Por onde começar

Explore sem pressa: cada área tem clima, trânsito e atividades próprias.`,
    }),
    post('vice-city-guia', 'nightlife', 'mapa', 'guia', '2026-11-23T12:00:00.000Z', {
      title: 'Vice City: neon, praia e vida noturna',
      excerpt: 'A principal cidade de Leonida e o que esperar dela.',
      tags: ['vice city', 'mapa'],
      sources: [ROCKSTAR],
      content: `**Vice City** é o coração urbano de GTA VI, apresentada pela Rockstar como o lado mais sombrio do lugar mais ensolarado dos Estados Unidos.

## O clima

Letreiros em neon, arranha-céus, praia e muito movimento à noite.

## Para aproveitar

- Passeie em horários diferentes
- Repare como as rádios combinam com cada bairro
- Use veículos pequenos nas ruas mais cheias`,
    }),
    post('keys-e-grassrivers', 'keys', 'mapa', 'guia', '2026-11-24T10:00:00.000Z', {
      title: 'Keys e Grassrivers: o lado selvagem de Leonida',
      excerpt: 'Pontes sobre águas claras e pântanos cheios de vida selvagem.',
      tags: ['keys', 'grassrivers', 'natureza'],
      sources: [src('Mobalytics', 'https://mobalytics.gg/gamebase/guides/grand-theft-auto-6-interactive-map')],
      content: `## Leonida Keys

Um arquipélago tropical ligado por pontes. Lugar natural para andar de barco.

## Grassrivers

Região de áreas alagadas inspirada nos Everglades da Flórida.

## Cuidado

Perto da água, atenção à vida selvagem. Jacarés não negociam.`,
    }),

    /* ---------- Online e rumores ---------- */
    post('gta-vi-online-ainda-sem-data', 'online', 'online', 'rumor', '2026-11-28T18:00:00.000Z', {
      title: 'GTA VI Online: o que se sabe sobre o modo multiplayer',
      excerpt: 'Não há data oficial. Reportagem da Bloomberg indica expectativa para 2027.',
      tags: ['online', 'multiplayer'],
      sources: [src('VICE', 'https://www.vice.com/en/article/how-long-will-gta-6-online-take-to-come-out/')],
      content: `A Rockstar **ainda não anunciou** uma data para o modo online de GTA VI.

## O que circula

Uma reportagem atribuída à Bloomberg aponta que o multiplayer é esperado em algum momento de 2027. Até que a Rockstar confirme, trate a informação como **não oficial**.

## Cuidado com golpes

Enquanto não houver anúncio, desconfie de:

- Convites para um "beta" do online
- Sites que pedem login da sua conta Rockstar, PSN ou Xbox
- Ofertas de dinheiro virtual antecipado`,
    }),
    post('perguntas-gta-vi-online', 'highway', 'online', 'analise', '2026-12-02T18:00:00.000Z', {
      title: 'Cinco perguntas que o GTA VI Online ainda precisa responder',
      excerpt: 'Data, progressão, economia: o que vale observar quando o anúncio vier.',
      tags: ['online', 'análise'],
      content: `Sem informações oficiais, estas são as dúvidas que consideramos mais importantes.

## Quando chega?

Não há data confirmada.

## O progresso do GTA Online atual conta?

A Rockstar não se pronunciou.

## Como será a economia?

O equilíbrio entre jogar e pagar vai definir a recepção.

## Haverá servidores privados?

É um desejo frequente da comunidade.

## Em quais plataformas?

Hoje o jogo base está apenas no PS5 e no Xbox Series X|S.`,
    }),
    post('versao-pc-nao-confirmada', 'monitor', 'rumores', 'rumor', '2026-11-30T16:00:00.000Z', {
      title: 'Versão de GTA VI para PC segue sem confirmação',
      excerpt: 'Rumores falam em 2027, mas a Rockstar não anunciou nada.',
      tags: ['pc', 'rumor'],
      content: `Até o momento, GTA VI está disponível apenas no **PlayStation 5** e no **Xbox Series X|S**.

## O rumor

Comentários de supostos informantes apontam para uma edição de PC no primeiro trimestre de 2027. **Nada disso foi confirmado** pela Rockstar ou pela Take-Two.

## Como acompanhar

Considere oficial apenas o que for publicado nos canais da Rockstar Games.`,
    }),
    post('edicao-em-disco-rumor', 'gamepad', 'rumores', 'rumor', '2026-11-26T09:00:00.000Z', {
      title: 'Edição em disco de GTA VI pode chegar depois, segundo relatos',
      excerpt: 'No lançamento, a caixa física veio com código de download.',
      tags: ['mídia física', 'rumor'],
      sources: [
        src('Insider Gaming', 'https://insider-gaming.com/gta-6-disc-release/'),
        src('Push Square', 'https://www.pushsquare.com/news/2026/12/no-disc-no-buy-gta-6s-code-in-box-is-already-usas-biggest-physical-release-of-2026'),
      ],
      content: `A versão em caixa de GTA VI foi lançada **sem disco**, apenas com um código para download.

## O que se comenta

Há relatos de que uma edição com disco poderia sair em dezembro. **A informação não está confirmada.**

## Se você coleciona mídia física

Espere um anúncio oficial antes de decidir.`,
    }),
  ].map(withMedia),
}
