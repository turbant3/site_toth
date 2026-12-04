# Site da TOTH — guia para continuar no Claude Code

Responder sempre em português do Brasil. O dono do projeto é o André (TOTH Soluções Ambientais, Itaboraí-RJ).

## Objetivo do site
Site institucional objetivo e bonito, que gere curiosidade nos leads (vindos de busca ou anúncios) e os leve ao WhatsApp e ao Instagram.
Contatos: WhatsApp (21) 99633-6652 · telefone fixo (21) 3645-4447 · Instagram @tothambiental.
Públicos: indústria, construção e agronegócio. Serviços: licenciamento, EIA/RIMA, EIV/RIV, PRAD, PBA, RAS, RAP, PCA, PGRCC, PGRS, PGRSS, RCA, censo florístico, inventário florestal, diagnósticos geológico/arqueológico/paleontológico, georreferenciamento (aba Agronegócio), educação ambiental, comunicação social e assessoria.

## Onde está o site
- Domínio e hospedagem: HostGator, pasta `public_html` (usuário do servidor: `tothambi`).
- Arquivos no ar: `index.html` e `index_mobile.html` (conteúdo **idêntico**), tudo embutido em um HTML só (CSS, JS e imagens em base64). Existe também `novo/index.html` (teste antigo) e backups `index-antes-*.html` e `index-antigo.html`.
- **A fonte da verdade é o arquivo que está no servidor.** Antes de qualquer edição, baixe o `public_html/index.html` atual (as cópias locais antigas estão desatualizadas).
- O André acessa o cPanel **pelo portal da HostGator** (não pela página direta `br554...:2083`), já logado no navegador dele. Nunca digitar senhas dele; credenciais de FTP/SSH são criadas e guardadas por ele.

## Como trabalhar (fluxo novo)
1. Baixar `index.html` do servidor (FTP/SFTP ou pelo cPanel > Gerenciador de Arquivos) para esta pasta.
2. `python3 dividir_site.py index.html` → cria `src/` com `index.template.html`, `estilo*.css`, `script*.js` e `img/` (logos e imagens como arquivos).
3. Editar os arquivos de `src/`. Iniciar `git init` aqui e commitar a cada mudança.
4. `python3 montar_site.py` → gera `dist/index.html` e `dist/index_mobile.html` (idênticos).
5. Conferir no navegador local, depois `./publicar.sh` (faz backup do que está no ar e envia; preencha HOST e USUARIO antes; teste com `DRY=1`).
6. Abrir `https://tothambiental.com.br/?v=<aleatorio>` e conferir: ordem das seções, imagens carregando, FAQ fechado, marquee de logos.
O divisor e o montador foram testados: dividir e remontar devolve o arquivo byte a byte igual.

## Estrutura da página (ordem das seções)
Ordem definida pelo André em 02/12/2026 (painel de reordenação): hero → `#sobre` (Quem somos) → `#servicos` → `#como` → `#setores` → `#faq` → `#clientes` → `#triagem` → `#contato` → rodapé.
- Menu do topo na mesma ordem: Serviços, Como trabalhamos, Setores, Dúvidas, Por onde começar. "Quem somos" e "Clientes" não estão no menu.
- `#triagem` ("Triagem em 10 segundos") agora vem depois de Clientes e antes do Contato (antes ficava logo após o FAQ). Setor × situação gera a lista de serviços (`LISTAS`/`montarLista` no JS).
- FAQ: sempre carrega **fechado**; só uma pergunta aberta por vez.
- Efeitos A+B publicados: revelar suave ao rolar + grafismos topográficos (linhas SVG).
- Ritmo de cores a manter: nunca dois blocos escuros colados (hero, Como trabalhamos e Clientes são escuros). Setores e Dúvidas ficam seguidos (ambos bege), por isso `#setores + #faq` tem menos espaço no topo.

## Design
Cores: `--ink #0E2E1A`, `--green #1F7A34`, `--orange #FF6600`, `--paper #F3F5EC`. Fontes: Bricolage Grotesque (títulos), Figtree (texto), DM Mono (rótulos).

## Seção de clientes (opção A, publicada)
- Faixa escura, título "Alguns de nossos clientes", rótulo "QUEM CONFIA NA TOTH", logos **brancos** passando da direita para a esquerda (70 s por volta), opacidade .78, linha verde→laranja embaixo. Sem contador/número de clientes (decisão do André: não passar impressão de poucos).
- HTML: `<ul class="cli-tr" id="cliTr">` com `<li class="cli-lg" style="width:Npx"><img src="..." width height alt loading="lazy" decoding="async"></li>`; o JS clona a lista para o loop.
- Imagem do logo: WebP a 1,5× do tamanho exibido, qualidade 60. Largura exibida = `min(sqrt(7600·proporção), 190)` px.
- **Só entram logos de clientes que autorizaram.** Lista atual (31, nesta ordem): BRZ Empreendimentos, Direcional Engenharia, Realiza Construtora, Smart House Construções, Lotecon, Lesor Empreendimentos, Grupo Natus, Cleiton Barreto Advocacia, OAF Assistencial, Parque da Paz, BR Soluções, Brafértil, Tolen Empreendimentos, RDR Engenharia, Nurra Engenharia, Up Inc, Colnorte (Norte Recicla), Eqlive, Fort Caçamba's, WCOSTA Construtora, Hera Construtora, Madeirarte Móveis Planejados, Star Piscinas, Supreme Clean, Prevent Contabilidade, Turbo Truck, Quanta Consultoria, BML Serviços, Hyundai AMX, Nissan Keiko, Ita Histero.
- Removidos a pedido: Tecnofink, Ecologic Ambiental, Phenom Capital, Sugoi.
- Logos de origem: Drive > Marketing e Portfolio > "Logo - Clientes e parceiros" (originais) e "Logos monocromáticos/branco" (versões brancas). Logo novo = salvar nas duas pastas.

## Pendências
- Logos que ainda faltam: Thor Granitos, RAIA Drogasil, AutoZone, Viação Pendotiba, Petrina.
- Ita Histero: o logo veio com só 150 px; pedir versão maior.
- Conferir a aparência no celular (não foi verificada visualmente).
- Considerar separar CSS/JS/imagens em arquivos reais no servidor (WebP) para deixar o site mais leve, em vez de tudo em base64.

## Regras
- Sempre fazer backup antes de sobrescrever (`index-antes-<tema>.html`).
- Não sobrescrever `index_mobile.html` se ele for diferente do `index.html` sem avisar o André.
- Perguntar antes de ações irreversíveis. Nunca expor senhas.

## Mudanças da sessão de 27/11/2026 (ainda NÃO publicadas)
- GA4 `G-MVN4SEZB4J` instalado. Eventos em `src/rastreamento.js`: whatsapp_click, generate_lead, instagram_click, phone_click, email_click, triagem_usada, filtro_servicos, faq_aberta, secao_vista. No GA4, marcar `generate_lead` como evento principal.
- SEO: title, canonical, Open Graph/Twitter, theme-color, schema.org enriquecido. Arquivos novos em `src/extras/` (copiados para `dist/`): og-image.jpg, favicon.ico, robots.txt, sitemap.xml (só a home, https).
- Botão da triagem agora diz "Enviar este resultado no WhatsApp". A triagem continua no final da página (decisão do André).
- `src/extras/htaccess-sugerido.txt`: cache, compressão e https/sem www. Não é enviado pelo publicar.sh; aplicar só depois de olhar o .htaccess atual.
- Pendente: tirar `index-antigo.html` e `novo/` do ar (ou deixar bloqueados pelo robots.txt novo); fontes hospedadas no próprio domínio; aviso de cookies/LGPD para o GA4; Pixel do Meta (falta o ID).

## Mudanças de 30/11/2026
- Publicação automática: GitHub Actions (`.github/workflows/publicar.yml`) envia por FTPS a cada push na `main`. Segredos `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` no GitHub; conta FTP `github-deploy@tothambiental.com.br`. Detalhes em `PUBLICACAO.md`.
- Aviso de cookies (LGPD) com Consent Mode do Google: o GA4 só grava cookies após "Aceitar" (`src/consentimento.js`, escolha em localStorage `toth_cookies`). Link "Preferências de cookies" no rodapé.
- No celular, a bolinha laranja do desenho do hero deixou de ser desenhada (passava por cima do texto).
- Servidor tem cache (`X-Server-Cache`): após publicar, a versão nova pode levar alguns minutos para aparecer.
- Pixel da Meta `1674775357468101` ("Pixel TOTH site", portfólio Toth Soluções Ambientais). Só carrega depois do "Aceitar" do aviso de cookies (`src/consentimento.js`); eventos em `src/rastreamento.js`: PageView, Lead (cliques em WhatsApp/telefone/e-mail) e Triagem (custom). O texto do aviso cita Google Analytics e Pixel da Meta. Não há API de Conversões (desmarcada ao criar o conjunto de dados).
- Fontes hospedadas no próprio site (`src/extras/fonts/` → `dist/fonts/` → `/fonts/` no ar): Bricolage Grotesque, Figtree e DM Mono, só o subconjunto latin. O site não chama mais o Google Fonts (mais rápido e sem enviar o IP do visitante ao Google). Layout conferido: 0 diferenças em 98 elementos. O workflow envia a pasta `fonts/` antes do HTML.
- Limpeza do servidor (30/11/2026): `index-antigo.html`, `index_mobile-antigo.html` e `novo/` foram removidos (cópia por 90 dias no artefato "copia-arquivos-antigos" do workflow "Limpar arquivos antigos do servidor"). Os backups `index-antes-*.html` e `index_mobile-antes-*.html` foram mantidos de propósito (bloqueados no robots.txt). As páginas de março do construtor antigo (blog, contato, midias, mídias, mídias-promo, serviços, post-page e versões _mobile, rss.xml) foram removidas em 30/11/2026 a pedido do André (cópia por 90 dias no artefato `copia-paginas-de-marco`). Restam só `viewer/` e `traditional-editor-files.json` (internos do construtor antigo) e o `.htaccess` do construtor, que roteia `/` para `index_mobile.html` (celular) ou `index.html` (resto): por isso `index_mobile.html` precisa existir e ser idêntico ao `index.html`. Endereços antigos (ex.: /contato) agora dão 404 simples.
- FTP: a conta `github-deploy` entra direto no `public_html`, então `FTP_DIR` é `/`. O envio usa `cmd:fail-exit` (qualquer erro FTP interrompe antes de sobrescrever).
- Workflows: "Publicar site" (automático a cada push na main) e "Limpar arquivos antigos do servidor" (manual, `listar` ou `apagar`).

## Regra de redação (definida pelo André, 30/11/2026)
A TOTH é uma empresa de **serviços ambientais** que oferece **soluções para as demandas ambientais dos clientes**. **Não** descrever a empresa como "engenharia ambiental" nem como "empresa de engenharia" em nenhum texto (site, meta tags, schema, propostas, redes). "Engenheiro agrônomo" (formação do André) e nomes de clientes que contenham "Engenharia" são normais. Termos preferidos: serviços ambientais, soluções ambientais, demandas ambientais, licenciamento e estudos ambientais. O André decidiu (02/12/2026) trocar "Consultoria ambiental" por "Serviços ambientais" no hero, no rodapé, na meta description, no schema.org e na og-image. Usar "serviços ambientais" daqui em diante.

## Seção "Quem somos": história com rolagem (publicada em 02/12/2026)
`#sobre` (classe `qs`) entre "Como trabalhamos" e "Dúvidas". Em telas largas (>= 821 px de largura e >= 620 px de altura) a seção fica fixa e troca de etapa com a rolagem: Quem somos, Missão, Visão e Valores (fundo muda de papel para escuro e verde; curvas de nível giram; trilho lateral). Em celular, sem JavaScript ou com "reduzir movimento" ela é uma sequência comum, toda legível.
- Código: HTML em `src/index.template.html` (`#sobre`), CSS no fim de `src/estilo2.css` (prefixo `qs-`), JS em `src/quemsomos.js`. Todas as classes têm prefixo `qs-` para não colidir com `.step` do "Como trabalhamos".
- Evento GA4 novo: `sobre_etapa` (etapa: quem_somos, missao, visao, valores), uma vez por etapa.
- Texto: título "Soluções ambientais que viabilizam o seu projeto."; sem números em destaque; nome "André B. Pereira"; nada de "engenharia" (regra de redação acima).
- Prévia interativa das 3 propostas de design: artefato "Quem Somos TOTH" (opção 3 escolhida).

## Página de agradecimento (obrigado.html)
- Endereço: https://tothambiental.com.br/obrigado.html (modelo em `src/obrigado.template.html`, montada por `montar_site.py`, enviada e conferida pelo workflow).
- Serve para o Google Ads ("página que o cliente acessa depois de pedir orçamento") e para contar Lead real: dispara `generate_lead` (GA4, método `pagina_obrigado`) e `Lead` (Pixel, só com cookies aceitos).
- Tem `noindex` e não está no sitemap. Os links de contato do site ainda NÃO levam a ela; falta decidir o fluxo (ex.: chat/formulário redirecionando para cá).
