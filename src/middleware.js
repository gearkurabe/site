// ビルド時に、記事ページの商品名へリンクを付ける。
// あわせて、本文(<main>)に広告リンクがあるのに、その前に広告の表示がないページには、本文の先頭に表示を足す。
import { autolink } from './lib/autolink.js';
import { allProducts } from './lib/products.js';
import list from './data/articles.json';

const targets = new Set(list.map((a) => a.path));
const AD_LINK = /(valuecommerce\.com|a8\.net|moshimo\.com|al\.dmm\.com|linksynergy\.com|rentracks\.jp)/;
const NOTICE = '<p class="meta ad-label">このページには広告(アフィリエイトリンク)が含まれます。</p>';

function addAdNotice(html) {
  const start = html.search(/<main\b[^>]*>/i);
  if (start < 0) return html;
  const open = html.indexOf('>', start) + 1;
  const end = html.indexOf('</main>', open);
  const main = html.slice(open, end < 0 ? undefined : end).replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, '');
  const at = main.search(AD_LINK);
  if (at < 0) return html;
  const before = main.slice(0, at).replace(/<[^>]*>?/g, ' ');
  if (/広告|PR|プロモーション/.test(before)) return html;
  return html.slice(0, open) + NOTICE + html.slice(open);
}

// サイトの外へのリンク(広告・出典など)は、書き忘れがあっても必ず別タブで開くようにする。
function externalBlank(html) {
  return html.replace(/<a\b[^>]*>/gi, (tag) => {
    const m = tag.match(/\shref\s*=\s*["']([^"']*)["']/i);
    if (!m || !/^(https?:)?\/\//i.test(m[1]) || /^(https?:)?\/\/(www\.)?gearkurabe\.com(\/|$)/i.test(m[1])) return tag;
    let t = tag;
    if (/\starget\s*=/i.test(t)) t = t.replace(/\starget\s*=\s*["'][^"']*["']/i, ' target="_blank"');
    else t = t.replace(/^<a\b/i, '<a target="_blank"');
    if (!/\srel\s*=/i.test(t)) t = t.replace(/^<a\b/i, '<a rel="noopener"');
    else if (!/noopener/i.test(t)) t = t.replace(/\srel\s*=\s*(["'])([^"']*)\1/i, (_, q, v) => ` rel=${q}${v} noopener${q}`);
    return t;
  });
}

export const onRequest = async (context, next) => {
  const response = await next();
  const path = context.url.pathname.replace(/\/?$/, '/');
  const type = response.headers.get('content-type') || '';
  if (!targets.has(path) && !type.includes('text/html')) return response;
  let html = await response.text();
  if (targets.has(path)) html = autolink(html, allProducts);
  return new Response(externalBlank(addAdNotice(html)), { status: response.status, headers: response.headers });
};
