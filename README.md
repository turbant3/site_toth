# Site TOTH Soluções Ambientais

Site institucional estático, construído em Astro.

## Rodando localmente

```bash
npm install
npm run dev       # ambiente de desenvolvimento em http://localhost:4321
npm run build     # gera a versão de produção em /dist
npm run preview   # serve o build de produção localmente
```

## Estrutura do projeto

```
src/
  pages/          # cada arquivo .astro aqui vira uma página do site
    index.astro       -> /
    sobre.astro       -> /sobre
    servicos.astro     -> /servicos
    contato.astro      -> /contato
  components/      # peças reutilizáveis (Header, Footer, Card, etc.)
  layouts/         # layout base (head, SEO, header, footer)
  data/
    services.ts    # TEXTOS DOS SERVIÇOS FICAM AQUI
  styles/
    global.css     # paleta de cores e tipografia do site
  assets/
    toth-logo.png  # logo original (o Astro otimiza automaticamente)
public/
  favicon.png, apple-touch-icon.png, og-image.png
  robots.txt, _headers (headers de segurança para Cloudflare Pages)
```

## Atualizando conteúdo sem mexer no código

- **Textos de serviços** (títulos, descrições, categorias): edite apenas
  `src/data/services.ts`. Não é necessário tocar em nenhum componente.
- **Telefone, WhatsApp, e-mail, endereço**: também estão centralizados em
  `src/data/services.ts`, no objeto `contact`.
- **Cores da marca**: estão todas no topo de `src/styles/global.css`, como
  variáveis (`--color-green-700`, `--color-orange-600` etc.). Alterar ali
  muda o site inteiro de forma consistente.

Depois de qualquer alteração, rode `npm run build` para gerar a nova versão
(ou, se estiver usando deploy automático via Git, basta commitar e enviar —
o Cloudflare Pages builda sozinho).

## Deploy (Cloudflare Pages)

1. Crie um repositório no GitHub e suba este projeto.
2. Em Cloudflare Pages, conecte o repositório.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Aponte o domínio `tothambiental.com.br` para o projeto no Cloudflare Pages.

Todo push na branch principal gera um novo deploy automático, com HTTPS e
CDN global inclusos, sem custo recorrente.

## Próximos passos sugeridos

- Substituir os textos de "Sobre" e eventuais cases por conteúdo revisado
  pela equipe da TOTH.
- Adicionar fotos reais da equipe/atuação (hoje o site usa apenas a
  identidade visual, sem fotografia, para manter a performance).
- Configurar um endpoint real de formulário de contato (ex. Cloudflare
  Worker ou serviço como Formspree) caso um formulário seja adicionado
  futuramente além dos canais diretos (telefone, WhatsApp, e-mail).
- Considerar Decap CMS caso a equipe da TOTH prefira uma interface visual
  de edição em vez de editar `services.ts` diretamente.
