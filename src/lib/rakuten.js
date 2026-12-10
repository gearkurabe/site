// 楽天市場(バリューコマースMyLink)のリンク。pid は楽天市場用の値(2026-12-10 管理画面で発行したコードより)。
// 商品ページのURLは data/rakuten.json(公式ストアか大手量販店の新品だけ)。ない機種はボタンを出さない。画像は使わない(画面の表記は「画像の使用:不可」)。
import urls from '../data/rakuten.json';
const SID = '3790391';
const PID = '892772083';

export function rakutenLink(id) {
  const target = urls[id];
  if (!target) return null;
  return {
    url: `https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=${SID}&pid=${PID}&vc_url=${encodeURIComponent(target)}`,
    pixel: `https://ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=${SID}&pid=${PID}`,
    label: '楽天で見る',
  };
}
