// ビルド時に、記事ページの商品名へリンクを付ける。
import { autolink } from './lib/autolink.js';
import { allProducts } from './lib/products.js';
import list from './data/articles.json';

const targets = new Set(list.map((a) => a.path));

export const onRequest = async (context, next) => {
  const response = await next();
  const path = context.url.pathname.replace(/\/?$/, '/');
  if (!targets.has(path)) return response;
  const html = await response.text();
  return new Response(autolink(html, allProducts), { status: response.status, headers: response.headers });
};
