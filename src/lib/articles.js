// 記事の一覧(data/articles.json)。src/pages/ に置かれた(公開した)記事だけを返す。
import list from '../data/articles.json';

const files = Object.keys(import.meta.glob('../pages/**/*.astro')); // 中身は読み込まない
export const published = list.filter((a) => files.includes(`../pages/${a.path.slice(1, -1)}.astro`));
export const themes = ['選び方・基本', '場面別', '製品の比較', '使い方・困ったとき', '聴く読書'];
