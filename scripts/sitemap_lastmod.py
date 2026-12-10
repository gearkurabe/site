#!/usr/bin/env python3
"""public/sitemap.xml の各URLに <lastmod> を付ける(再実行して更新できる)。

日付の決め方(「内容を更新した日」の意味で使う):
  1. ページのソースに「更新日 YYYY-MM-DD」があれば、その日付
  2. 機種ページ(/bone-conduction/<id>/)は、genres.json と details.json の、その機種の日付(checkedAt など)の最大
  3. 上記がなければ、ソースファイルの最終コミット日(git)
使い方: ページの内容を更新して「更新日」や確認日を変えたあと、`python3 scripts/sitemap_lastmod.py` を実行して、コミットする。
"""
import json, re, subprocess, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
sm = root / 'public' / 'sitemap.xml'
text = sm.read_text(encoding='utf-8')
DATE = re.compile(r'20\d\d-\d\d-\d\d')

def git_date(p):
    try:
        out = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', str(p)], cwd=root, capture_output=True, text=True).stdout.strip()
        return out or None
    except Exception:
        return None

genres = json.loads((root / 'src/data/genres.json').read_text(encoding='utf-8'))
details = json.loads((root / 'src/data/details.json').read_text(encoding='utf-8'))
products = {p['id']: p for g in genres.values() for p in g.get('products', [])}
max_dates = lambda obj: max(DATE.findall(json.dumps(obj, ensure_ascii=False)) or [None], default=None)

def lastmod(path):
    segs = [s for s in path.split('/') if s]
    if len(segs) == 2 and segs[0] == 'bone-conduction' and segs[1] in products:
        ds = [d for d in (max_dates(products[segs[1]]), max_dates(details.get(segs[1], {}))) if d]
        return max(ds) if ds else None
    if len(segs) == 2 and segs[0] == 'open-ear':
        op = json.loads((root / 'src/data/open-ear.json').read_text(encoding='utf-8'))
        for p in op['products']:
            if p['id'] == segs[1] and p.get('detail'):
                return p['detail']['checkedAt']
    cands = []
    if not segs: cands = ['src/pages/index.astro']
    elif len(segs) == 1 and segs[0] == 'bone-conduction': cands = ['src/pages/[genre]/index.astro']
    elif len(segs) == 2 and segs[0] == 'bone-conduction': cands = ['src/pages/[genre]/compare/index.astro']
    else: cands = [f'src/pages/{segs[0]}.astro']
    for c in cands:
        f = root / c
        if not f.exists(): continue
        m = re.search(r'更新日\s*(20\d\d-\d\d-\d\d)', f.read_text(encoding='utf-8'))
        if m: return m.group(1)
        d = git_date(f)
        if d: return d
    return None

def sub(m):
    loc = m.group(1)
    path = re.sub(r'^https://gearkurabe\.com', '', loc) or '/'
    d = lastmod(path)
    return f'<url><loc>{loc}</loc>' + (f'<lastmod>{d}</lastmod>' if d else '') + '</url>'

new = re.sub(r'<url><loc>([^<]+)</loc>(?:<lastmod>[^<]*</lastmod>)?</url>', sub, text)
sm.write_text(new, encoding='utf-8')
print(new)
