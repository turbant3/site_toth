#!/usr/bin/env python3
"""Divide o index.html do site da TOTH (tudo embutido) em arquivos separados.
Uso:  python3 dividir_site.py index.html   ->  cria src/ (template + css + js + img)
Depois, edite os arquivos de src/ e rode montar_site.py para gerar o index.html final."""
import re, sys, base64, hashlib, pathlib
src = pathlib.Path(sys.argv[1]); out = pathlib.Path('src'); (out/'img').mkdir(parents=True, exist_ok=True)
h = src.read_text(encoding='utf-8')
# 1) imagens base64 -> arquivos (marcador {{img:arquivo}})
n = 0
def img(m):
    global n
    ext, data = m.group(1), m.group(2)
    ext = {'jpeg':'jpg','svg+xml':'svg'}.get(ext, ext)
    name = f"{hashlib.md5(data.encode()).hexdigest()[:10]}.{ext}"
    (out/'img'/name).write_bytes(base64.b64decode(data)); n += 1
    return '{{img:%s}}' % name
h = re.sub(r'data:image/([a-z+]+);base64,([A-Za-z0-9+/=]+)', img, h)
# 2) <style> e <script> sem tipo -> arquivos
k = 0
def style(m):
    global k; k += 1; (out/f'estilo{k}.css').write_text(m.group(1), encoding='utf-8'); return '{{css:estilo%d.css}}' % k
h = re.sub(r'<style>(.*?)</style>', style, h, flags=re.S)
j = 0
def script(m):
    global j; j += 1; (out/f'script{j}.js').write_text(m.group(1), encoding='utf-8'); return '{{js:script%d.js}}' % j
h = re.sub(r'<script>(.*?)</script>', script, h, flags=re.S)
(out/'index.template.html').write_text(h, encoding='utf-8')
print(f'{n} imagens, {k} css, {j} js -> src/')
