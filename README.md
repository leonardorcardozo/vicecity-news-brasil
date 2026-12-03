# ViceCity News Brasil

Portal de notícias (site de fãs) sobre GTA VI, com espaços para Google AdSense e painel administrativo.

**Stack:** React, TypeScript, Vite, Tailwind CSS, Motion, React Router, Hono, Netlify Functions e Blobs.

## Rodando

```powershell
npm install
npm run dev
```

- Site: http://localhost:5173
- Admin: http://localhost:5173/admin

Sem `ADMIN_PASSWORD` no `.env`, uma senha é gerada em `data/admin-password.txt`. Os dados locais ficam em `data/kv`.

## Produção na Netlify

1. Importe o repositório na Netlify. O `netlify.toml` já define o build.
2. Em *Site configuration → Environment variables*, crie `ADMIN_PASSWORD` (forte) e `SESSION_SECRET` (texto aleatório longo). Opcional: `SITE_URL`, se usar domínio próprio.
3. Faça um novo deploy para as variáveis valerem.

Sem essas duas variáveis o site funciona, mas o painel admin fica desativado.

Matérias, configurações, inscritos e uploads ficam no Netlify Blobs. No primeiro acesso o conteúdo é criado a partir de `server/seed.js`; depois disso, alterar o seed não muda o site no ar. Edite pelo painel.

## Produção em servidor Node

Copie `.env.example` para `.env`, preencha, rode `npm run build` e `npm start`. É preciso disco persistente; faça backup de `data/`.

## AdSense

| Posição | Onde aparece |
| --- | --- |
| Topo | Home (abaixo do destaque) e listagens |
| No feed | Entre os cards, após o 4º e depois a cada 6 |
| Lateral fixa | Desktop, no fim da coluna lateral |
| Dentro da matéria | Antes do 2º subtítulo |
| Fim da matéria | Depois do texto |

No painel (`/admin/anuncios`): informe o `ca-pub-…`, os IDs dos blocos e desligue o modo de teste.
`/ads.txt` é gerado automaticamente. Para a verificação inicial do site, o AdSense também aceita o método `ads.txt`.

## Antes de monetizar

- Revise as matérias iniciais e as fontes; o AdSense exige conteúdo original e de valor.
- Revise Privacidade e Termos (são modelos) e troque o e-mail de contato no painel.
- **Imagens da Rockstar:** há capturas e artes oficiais no site, e a autorização ainda não foi solicitada. A origem de cada uma está em [IMAGENS-CREDITOS.md](IMAGENS-CREDITOS.md).
- Evite um domínio que pareça oficial.
- A newsletter apenas coleta e-mails; o envio depende de um serviço externo (exporte o CSV).

## Artes e ícones

Ilustrações e ícones próprios são gerados por `scripts/generate-art.mjs` (`npm run art`); os mapas anotados por `npm run maps`.
O texto da imagem social está no script; se mudar o nome do portal, atualize-o, junto com `index.html` e `public/manifest.webmanifest`.
