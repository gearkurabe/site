// 記事の本文や表に出てくる商品名を、最初の1回だけYahoo!ショッピングのリンクにする。
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const SKIP = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'script', 'style', 'button', 'summary', 'title', 'svg', 'nav', 'header', 'footer', 'figcaption']);
const AREA = new Set(['p', 'td', 'th', 'li']);

export function autolink(html, products) {
  const names = [];
  for (const p of products) {
    if (!p.link || p.link.disabled || !p.link.url) continue;
    const full = p.name.replace(/[((].*$/, '').trim();
    const short = full.replace(/^(Shokz|Soundcore|Anker|Sony|Bose|HACRAY|AVIOT|SUUNTO) /, '');
    names.push({ name: full, p });
    if (short !== full && /[A-Za-z]{4,}.*[A-Za-z0-9+]/.test(short) && !/^(SONIC)$/.test(short)) names.push({ name: short, p });
  }
  names.sort((a, b) => b.name.length - a.name.length);
  if (!names.length) return html;
  // 後ろに型番の続き(Pro、Air、2、+ など)がある場合は、別の機種なのでリンクしない
  const re = new RegExp(`(?<![A-Za-z0-9])(${names.map((n) => esc(n.name)).join('|')})(?![A-Za-z0-9+]| ?(?:Pro|Air|Mini|UC|[0-9](?![0-9]*(?:時間|g|円|機種|つ))|第2世代))`, 'g');
  const done = new Set();
  const stack = [];
  return html.split(/(<!--[\s\S]*?-->|<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/).map((part, i) => {
    if (i % 2) {
      const m = /^<(\/?)([a-zA-Z0-9]+)/.exec(part);
      if (m && !/\/>$/.test(part) && !part.startsWith('<script') && !part.startsWith('<style')) {
        const tag = m[2].toLowerCase();
        if (SKIP.has(tag) || AREA.has(tag)) {
          if (m[1]) { const at = stack.lastIndexOf(tag); if (at >= 0) stack.length = at; } else stack.push(tag);
        }
      }
      return part;
    }
    if (!stack.some((t) => AREA.has(t)) || stack.some((t) => SKIP.has(t))) return part;
    return part.replace(re, (hit) => {
      const { p } = names.find((n) => n.name === hit);
      if (done.has(p.id)) return hit;
      done.add(p.id);
      return `<a href="${p.link.url.replace(/&/g, '&amp;')}" target="_blank" rel="sponsored nofollow noopener">${hit}</a>`;
    });
  }).join('');
}
