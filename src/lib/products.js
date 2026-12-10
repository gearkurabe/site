// 両ジャンルの機種を、idで引けるようにまとめる。
import genres from '../data/genres.json';
import openEar from '../data/open-ear.json';

export const allProducts = [
  ...genres['bone-conduction'].products.map((p) => ({ ...p, page: `/bone-conduction/${p.id}/` })),
  ...openEar.products.map((p) => ({ ...p, page: p.detail ? `/open-ear/${p.id}/` : `/open-ear/#${p.id}` })),
];
export const byId = (id) => allProducts.find((p) => p.id === id);
