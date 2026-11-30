#!/usr/bin/env python3
"""Remonta src/ em um index.html unico (igual ao formato publicado hoje).
Uso: python3 montar_site.py   ->  dist/index.html e dist/index_mobile.html (conteudo identico)"""
import re, base64, pathlib
src = pathlib.Path('src'); dist = pathlib.Path('dist'); dist.mkdir(exist_ok=True)
h = (src/'index.template.html').read_text(encoding='utf-8')
def img(m):
    p = src/'img'/m.group(1); ext = {'jpg':'jpeg','svg':'svg+xml'}.get(p.suffix[1:], p.suffix[1:])
    return f"data:image/{ext};base64,{base64.b64encode(p.read_bytes()).decode()}"
h = re.sub(r'\{\{img:([^}]+)\}\}', img, h)
h = re.sub(r'\{\{css:([^}]+)\}\}', lambda m: '<style>'+(src/m.group(1)).read_text(encoding='utf-8')+'</style>', h)
h = re.sub(r'\{\{js:([^}]+)\}\}', lambda m: '<script>'+(src/m.group(1)).read_text(encoding='utf-8')+'</script>', h)
for f in ('index.html','index_mobile.html'): (dist/f).write_text(h, encoding='utf-8')
import shutil
for f in (src/'extras').glob('*'):
    if f.is_dir(): shutil.copytree(f, dist/f.name, dirs_exist_ok=True)
    elif f.name != 'htaccess-sugerido.txt': shutil.copy(f, dist/f.name)
print('ok: dist/index.html e dist/index_mobile.html', len(h), 'bytes')
