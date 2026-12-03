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

// Modelo inicial: revise com um profissional antes de publicar.
export function Privacy() {
  const { settings, setConsent } = useSite()
  return (
    <Page title="Política de privacidade">
      <h2>Dados que coletamos</h2>
      <p>E-mail (somente se você assinar a newsletter), contagem anônima de visualizações e sua escolha sobre cookies, guardada no seu navegador.</p>
      <h2>Publicidade</h2>
      <p>Exibimos anúncios do Google AdSense. O Google e seus parceiros podem usar cookies para veicular anúncios com base em visitas a este e a outros sites. Você pode desativar a personalização nas <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Configurações de anúncios do Google</a>. Saiba como o Google <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">usa dados em sites parceiros</a>.</p>
      <h2>Seus direitos (LGPD)</h2>
      <p>Você pode pedir acesso, correção ou exclusão dos seus dados pelo e-mail <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>.</p>
      <button type="button" onClick={() => setConsent(null)} className="btn btn-ghost not-prose">Alterar minha escolha de cookies</button>
    </Page>
  )
}

export function Terms() {
  const { settings } = useSite()
  return (
    <Page title="Termos de uso">
      <p>Ao usar o {settings.siteName}, você concorda com estes termos.</p>
      <h2>Conteúdo</h2>
      <p>O material é informativo e pode ser atualizado. Rumores são identificados e não têm garantia de exatidão.</p>
      <h2>Direitos autorais</h2>
      <p>Textos e artes originais não podem ser republicados sem autorização. Imagens e mapas do jogo pertencem à Rockstar Games. Para reportar uma violação, use a página de <Link to="/contato">contato</Link>.</p>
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
