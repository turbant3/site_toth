# Site da TOTH Soluções Ambientais

Site institucional de página única (HTML + CSS + JS + imagens embutidos), publicado na HostGator em `tothambiental.com.br`.
A versão anterior em Astro está preservada na branch `astro-antigo`.

- **Guia completo para trabalhar no site:** [LEIA-ME.md](LEIA-ME.md)
- **Editar:** arquivos em `src/` (template, CSS, JS, imagens) e `src/extras/` (favicon, og-image, robots.txt, sitemap.xml).
- **Montar localmente:** `python3 montar_site.py` gera `dist/` (`index.html` e `index_mobile.html` idênticos, mais os extras).
- **Publicar:** a cada envio para a branch `main`, o GitHub Actions monta o site e envia por FTPS para o `public_html`.
  Veja [PUBLICACAO.md](PUBLICACAO.md) para configurar os segredos.

> Este repositório é público. Nunca coloque senhas, tokens ou dados de clientes aqui.
> Só entram no site logos de clientes que autorizaram.
