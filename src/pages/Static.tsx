import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useSite } from '../lib/site'
import { WRITERS } from '../lib/writers'
import { usePageTitle } from '../lib/utils'

function Page({ title, children }: { title: string; children: ReactNode }) {
  const { settings } = useSite()
  usePageTitle(`${title} | ${settings.siteName}`)
  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="font-display mb-3 text-5xl tracking-wide uppercase">{title}</h1>
      <div aria-hidden className="bg-sunset mb-8 h-1 w-24" />
      <div className="prose prose-invert max-w-none prose-a:text-aqua">{children}</div>
    </div>
  )
}

export function About() {
  const { settings } = useSite()
  return (
    <Page title="Sobre">
      <img src="/art/skyline.jpg" alt="" width={1280} height={720} className="aspect-video w-full rounded-2xl object-cover" />
      <p>O <strong>{settings.siteName}</strong> é o jornal de quem mora em Leonida: uma página de fãs, não oficial, com notícias reais sobre Grand Theft Auto VI contadas por uma redação fictícia.</p>
      <h2>Linha editorial</h2>
      <p>Cada matéria é marcada como <em>Confirmado</em>, <em>Rumor</em>, <em>Análise</em> ou <em>Guia</em>. Sempre que possível, indicamos as fontes.</p>
      <h2>Independência</h2>
      <p>Não somos afiliados à Rockstar Games nem à Take-Two Interactive. Marcas citadas pertencem a seus donos.</p>
    </Page>
  )
}

export function Newsroom() {
  return (
    <Page title="Redação">
      <p>Quatro personagens fictícios assinam o jornal. As notícias são reais e levam status e fontes.</p>
      <ul className="not-prose mt-8 divide-y divide-line border-y border-line">
        {Object.values(WRITERS).map((w) => (
          <li key={w.name} className="py-6">
            <h2 className="font-display text-3xl tracking-wide">{w.name}</h2>
            <p className="mt-1 text-sm text-aqua">{w.beat}, {w.age} anos</p>
            <p className="mt-3 text-lg">“{w.motto}”</p>
          </li>
        ))}
      </ul>
    </Page>
  )
}

export function Contact() {
  const { settings } = useSite()
  return (
    <Page title="Contato">
      <p>Pautas, correções, direitos autorais ou propostas de publicidade:</p>
      <p><a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a></p>
    </Page>
  )
}

const UPDATED = '7 de dezembro de 2026'

export function Privacy() {
  const { settings, setConsent } = useSite()
  const mail = <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
  return (
    <Page title="Política de privacidade">
      <p>Atualizada em {UPDATED}. Esta política explica quais dados o {settings.siteName} trata, para quê e como você exerce seus direitos pela Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). O site é uma página de fãs de GTA VI, independente e sem vínculo com a Rockstar Games.</p>
      <h2>Quem é o controlador</h2>
      <p>O {settings.siteName} é mantido por uma equipe editorial independente. Para qualquer assunto sobre dados pessoais, escreva para {mail}.</p>
      <h2>Quais dados tratamos</h2>
      <ul>
        <li><strong>Leitura do site:</strong> contamos de forma anônima quantas vezes cada matéria é aberta. O contador não guarda seu nome, e-mail nem endereço IP. Para não contar a mesma visita várias vezes, o navegador guarda um marcador temporário que some quando a aba é fechada.</li>
        <li><strong>Newsletter:</strong> se você se inscrever, guardamos seu e-mail, a data da inscrição e o fato de você ter aceitado esta política. Usamos o e-mail apenas para enviar novidades do site. Você pode sair a qualquer momento.</li>
        <li><strong>Contato:</strong> se você nos escrever, usamos o e-mail e a mensagem para responder.</li>
        <li><strong>Estatísticas de acesso (Cloudflare Web Analytics):</strong> medimos, de forma agregada, páginas vistas, país, tipo de aparelho, origem da visita (por exemplo, um link de rede social) e a velocidade de carregamento. Essa ferramenta não usa cookies nem identifica você, e não cria perfil de navegação. Os dados são processados pela Cloudflare.</li>
        <li><strong>Sua escolha sobre cookies:</strong> ela fica salva no seu próprio navegador, para o aviso não aparecer a cada visita.</li>
        <li><strong>Dados técnicos de acesso:</strong> como qualquer site, o provedor de hospedagem (Cloudflare) processa o endereço IP e dados do navegador para entregar as páginas e proteger o site contra abusos. Isso acontece fora do nosso controle direto e segue as políticas da Cloudflare.</li>
      </ul>
      <h2>Para que usamos (bases legais)</h2>
      <p>Operamos o site e medimos o interesse pelas matérias com base no nosso legítimo interesse. A newsletter e os cookies de publicidade dependem do seu consentimento, que você pode retirar quando quiser.</p>
      <h2>Cookies e publicidade</h2>
      <p>O site só carrega anúncios depois de você aceitar os cookies no aviso. Se você recusar, nenhum cookie de publicidade é instalado e o conteúdo continua disponível.</p>
      <p>Exibimos anúncios do Google AdSense. O Google e seus parceiros podem usar cookies e identificadores para veicular e medir anúncios, inclusive com base em visitas a este e a outros sites. Você pode gerenciar a personalização nas <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Configurações de anúncios do Google</a>. Saiba como o Google <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">usa dados de sites parceiros</a>.</p>
      <h2>Com quem compartilhamos</h2>
      <p>Não vendemos dados pessoais. Eles podem ser tratados por prestadores que mantêm o site funcionando, como a Cloudflare (hospedagem) e o Google (anúncios, se você consentir). Esses prestadores podem processar dados em outros países, observadas as garantias exigidas pela LGPD.</p>
      <h2>Por quanto tempo guardamos</h2>
      <p>O e-mail da newsletter fica guardado até você pedir a saída. Mensagens de contato são apagadas quando o assunto termina. Os contadores de leitura são anônimos e ficam enquanto a matéria existir.</p>
      <h2>Seus direitos</h2>
      <p>Pela LGPD, você pode pedir confirmação do tratamento, acesso, correção, anonimização ou exclusão dos dados, portabilidade, informação sobre compartilhamento e a retirada do consentimento. Escreva para {mail}. Também é possível reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
      <h2>Crianças e adolescentes</h2>
      <p>O site não é direcionado a menores de 13 anos e não pede dados a eles. Se um responsável achar que um menor enviou o e-mail, basta nos avisar para apagarmos.</p>
      <h2>Mudanças nesta política</h2>
      <p>Podemos atualizar este texto. A data no topo mostra a última revisão.</p>
      <button type="button" onClick={() => setConsent(null)} className="btn btn-ghost not-prose">Alterar minha escolha de cookies</button>
    </Page>
  )
}

export function Terms() {
  const { settings } = useSite()
  return (
    <Page title="Termos de uso">
      <p>Atualizados em {UPDATED}. Ao usar o {settings.siteName}, você concorda com estes termos.</p>
      <h2>Quem somos</h2>
      <p>O {settings.siteName} é uma página de fãs de Grand Theft Auto VI. Não somos a Rockstar Games, a Take-Two Interactive nem qualquer empresa ligada a elas, e não temos vínculo, patrocínio ou aprovação delas. Grand Theft Auto, GTA, Rockstar Games e nomes relacionados são marcas dos seus titulares.</p>
      <h2>Conteúdo editorial</h2>
      <p>Publicamos notícias, guias e análises com base em fontes citadas em cada matéria. Cada texto mostra seu status: confirmado, rumor, análise ou guia. Rumores são relatos de terceiros que não foram confirmados pela Rockstar e podem estar errados. O conteúdo é informativo e pode ser atualizado ou corrigido a qualquer momento.</p>
      <p>Os redatores que assinam as matérias são personagens fictícios criados para a voz do site. As informações, porém, são apuradas a partir de fontes reais, indicadas em cada texto.</p>
      <h2>Correções</h2>
      <p>Se você encontrar um erro, escreva pela página de <Link to="/contato">contato</Link>. Corrigimos o texto e, quando a mudança for relevante, avisamos na própria matéria.</p>
      <h2>Direitos autorais</h2>
      <p>Os textos, as ilustrações e a identidade visual do site são originais e não podem ser copiados ou republicados sem autorização, salvo citações curtas com crédito e link para a matéria. Marcas, nomes, personagens e materiais do jogo pertencem aos seus titulares e são citados apenas para informar. Se você é titular de direitos e acredita que algo no site os viola, use a página de <Link to="/contato">contato</Link> e retiraremos ou ajustaremos o conteúdo.</p>
      <h2>Vazamentos e conteúdo não oficial</h2>
      <p>Não hospedamos nem divulgamos links para material vazado, cópias piratas ou programas que burlem as proteções do jogo. Quando um fato sobre vazamento é de interesse público, noticiamos o ocorrido com atribuição à fonte, sem reproduzir o material.</p>
      <h2>Links e anúncios</h2>
      <p>Podemos linkar para sites de terceiros e exibir anúncios do Google AdSense. Não controlamos esses sites nem os anúncios, e não respondemos por eles. Cuidado com ofertas de downloads, chaves e sorteios de GTA VI: muitas são golpes.</p>
      <h2>Uso do site</h2>
      <p>Você pode ler e compartilhar os links das matérias livremente. Não é permitido usar o site para fraude, ataque ao funcionamento dele, coleta automatizada em larga escala ou envio de spam pela newsletter.</p>
      <h2>Limite de responsabilidade</h2>
      <p>Fazemos o possível para manter o conteúdo correto, mas ele é oferecido como está, sem garantia de que esteja sempre atualizado ou livre de erros. Não nos responsabilizamos por decisões tomadas com base nele, como compras ou instalações.</p>
      <h2>Privacidade e lei aplicável</h2>
      <p>O tratamento de dados está descrito na <Link to="/privacidade">política de privacidade</Link>. Estes termos seguem as leis do Brasil.</p>
    </Page>
  )
}

export function NotFound() {
  usePageTitle('Página não encontrada')
  return (
    <div className="container-page py-16 text-center">
      <img src="/art/map.jpg" alt="" width={1280} height={720} className="mx-auto mb-6 aspect-video w-full max-w-md rounded-2xl border border-line object-cover" />
      <p className="font-display text-sunset text-8xl">404</p>
      <h1 className="mt-2 text-xl">Você saiu do mapa de Leonida.</h1>
      <Link to="/" className="btn btn-primary mt-6">Voltar ao início</Link>
    </div>
  )
}
