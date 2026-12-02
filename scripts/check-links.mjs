#!/usr/bin/env node
// ギアクラブ リンク確認スクリプト(依存パッケージなし / Node 18 以上)
// 使い方: node scripts/check-links.mjs [--root .] [--out report] [--concurrency 4]
// ・src と public の中の外部リンクを集めて、1本ずつ確認します。
// ・アフィリエイトのクリック用URL(ck.jp.ap.valuecommerce.com など)は、自分のクリックになるので、
//   アクセスしません。vc_url= の先(実際の商品ページ)だけ確認します。
// ・結果は out/link-report.json と out/link-report.md に書き出します。
// ・壊れているリンク(404/410/名前解決できない等)があると、終了コード 1 で終わります。
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 && args[i + 1] ? args[i + 1] : def; };
const ROOT = opt('root', '.');
const OUT = opt('out', 'report');
const CONC = Number(opt('concurrency', '4'));
const TIMEOUT_MS = Number(opt('timeout', '15000'));
const UA = 'Mozilla/5.0 (compatible; GearkurabeLinkCheck/1.0; +https://gearkurabe.com/)';

const SCAN_DIRS = ['src', 'public'];
const SCAN_EXT = new Set(['.astro', '.json', '.xml', '.md', '.html']);
// 確認しない(自サイト・仕様のURL・広告の表示用/クリック用URL)
const SKIP_HOSTS = [
  'gearkurabe.com', 'www.w3.org', 'www.sitemaps.org', 'localhost-skip.invalid',
  'ad.jp.ap.valuecommerce.com', // 広告の表示用(インプレッション)なので触らない
];
const CLICK_HOSTS = ['ck.jp.ap.valuecommerce.com', 'af.moshimo.com', 'px.a8.net', 'www.amazon.co.jp/dp']; // クリックになるURL
const BOT_BLOCK = new Set([401, 403, 429, 999]); // 巡回を断られた(壊れているとは限らない)

function walk(dir, files = []) {
  let names = [];
  try { names = readdirSync(dir); } catch { return files; }
  for (const n of names) {
    if (n === 'node_modules' || n === 'dist' || n.startsWith('.')) continue;
    const p = join(dir, n);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, files);
    else if (SCAN_EXT.has(extname(n))) files.push(p);
  }
  return files;
}

function collect() {
  const found = new Map(); // url -> {kind, via, where:[]}
  for (const d of SCAN_DIRS) {
    for (const f of walk(join(ROOT, d))) {
      const text = readFileSync(f, 'utf8');
      const lines = text.split('\n');
      lines.forEach((line, i) => {
        const re = /https?:\/\/[^\s"'<>`)\]\\]+/g;
        let m;
        while ((m = re.exec(line))) {
          let u = m[0].replace(/&amp;/g, '&').replace(/[.,;]+$/, '');
          let kind = 'link';
          let via = null;
          let host = '';
          try { host = new URL(u).host; } catch { continue; }
          if (SKIP_HOSTS.some((h) => host === h)) continue;
          if (host === 'ck.jp.ap.valuecommerce.com') {
            const t = new URL(u).searchParams.get('vc_url');
            if (!t) continue; // 広告主ページへ直接飛ぶだけのURL: 触らない
            via = u; u = t; kind = 'affiliate-target';
            try { host = new URL(u).host; } catch { continue; }
          } else if (CLICK_HOSTS.some((h) => (host + new URL(u).pathname).startsWith(h))) {
            continue;
          }
          if (/\.(jpe?g|png|webp|gif)(\?|$)/i.test(u) || host.includes('yimg.jp')) kind = kind === 'link' ? 'image' : kind;
          const key = u;
          const where = `${relative(ROOT, f)}:${i + 1}`;
          if (!found.has(key)) found.set(key, { url: u, kind, via, where: [where] });
          else if (!found.get(key).where.includes(where)) found.get(key).where.push(where);
        }
      });
    }
  }
  return [...found.values()];
}

async function request(url, method) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method, redirect: 'follow', signal: ctl.signal,
      headers: { 'user-agent': UA, accept: '*/*', ...(method === 'GET' ? { range: 'bytes=0-2047' } : {}) },
    });
    try { await res.body?.cancel(); } catch {}
    return { status: res.status, finalUrl: res.url, type: res.headers.get('content-type') || '' };
  } catch (e) {
    const cause = e && e.cause && (e.cause.code || e.cause.message);
    return { error: (e && e.name === 'AbortError') ? 'timeout' : (cause || (e && e.message) || 'error') };
  } finally { clearTimeout(timer); }
}

async function check(item) {
  let r = await request(item.url, 'HEAD');
  if (r.error === undefined && (r.status === 405 || r.status === 501 || r.status === 400 || r.status === 403 || r.status === 404)) {
    const g = await request(item.url, 'GET'); // HEAD を嫌うサイトがあるので GET でも確認
    if (g.error === undefined) r = g;
  }
  for (let t = 0; t < 2 && (r.error !== undefined || r.status >= 500); t++) { // 一時的な不調は再試行
    await new Promise((res) => setTimeout(res, 2000 * (t + 1)));
    r = await request(item.url, 'GET');
  }
  let result;
  if (r.error !== undefined) {
    result = /ENOTFOUND|EAI_AGAIN/.test(String(r.error)) ? 'broken' : 'unknown';
    // 名前解決の失敗は、一時的なこともあるので、次回も続くようなら broken として扱う運用にする
  } else if (r.status === 404 || r.status === 410) result = 'broken';
  else if (BOT_BLOCK.has(r.status)) result = 'unknown';
  else if (r.status >= 500) result = 'unknown';
  else if (r.status >= 400) result = 'broken';
  else result = 'ok';
  // 画像のはずが HTML を返す場合は、画像が消えている可能性が高い
  if (result === 'ok' && item.kind === 'image' && r.type && !/image\//i.test(r.type) && r.status !== 206 && !/octet/i.test(r.type)) result = 'broken';
  return { ...item, result, status: r.status ?? null, error: r.error ?? null, finalUrl: r.finalUrl && r.finalUrl !== item.url ? r.finalUrl : null };
}

async function main() {
  const items = collect();
  const results = [];
  let idx = 0;
  const workers = Array.from({ length: Math.max(1, CONC) }, async () => {
    while (idx < items.length) {
      const it = items[idx++];
      results.push(await check(it));
      await new Promise((res) => setTimeout(res, 300)); // 相手のサイトに負担をかけない
    }
  });
  await Promise.all(workers);
  results.sort((a, b) => a.url.localeCompare(b.url));
  const broken = results.filter((r) => r.result === 'broken');
  const unknown = results.filter((r) => r.result === 'unknown');
  const summary = { checkedAt: new Date().toISOString(), total: results.length, ok: results.length - broken.length - unknown.length, broken: broken.length, unknown: unknown.length };
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, 'link-report.json'), JSON.stringify({ summary, broken, unknown, results }, null, 2));
  const line = (r) => `- ${r.url}\n  - 結果: ${r.status ?? r.error}${r.finalUrl ? `(転送先: ${r.finalUrl})` : ''} / 種類: ${r.kind}\n  - 場所: ${r.where.join(', ')}`;
  const md = [
    `# リンク確認の結果(${summary.checkedAt})`,
    `確認した数: ${summary.total} / 正常: ${summary.ok} / **切れている: ${summary.broken}** / 判断できない: ${summary.unknown}`,
    '',
    broken.length ? '## 切れているリンク\n' + broken.map(line).join('\n') : '## 切れているリンク\nなし',
    '',
    unknown.length ? '## 判断できないリンク(巡回を断られた、一時的な不調など)\n' + unknown.map(line).join('\n') : '',
  ].join('\n');
  writeFileSync(join(OUT, 'link-report.md'), md + '\n');
  console.log(md);
  if (process.env.GITHUB_OUTPUT) {
    const { appendFileSync } = await import('node:fs');
    appendFileSync(process.env.GITHUB_OUTPUT, `broken=${broken.length}\nunknown=${unknown.length}\ntotal=${results.length}\n`);
  }
  process.exit(broken.length ? 1 : 0);
}
main();
