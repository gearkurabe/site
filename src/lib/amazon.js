// Amazon(バリューコマースMyLink)のリンクを、ASINから組み立てる。
// pid は Amazon 用の MyLink の値、tag は Amazon アソシエイトのトラッキングID(2026-12-08 NAINS管理画面のMyLinkサンプルより)。
const SID = '3790391';
const PID = '892770035';
const TAG = 'vc-22';

// asin があれば商品ページ、search(検索語)があれば検索結果ページへのリンクにする。
// 在庫切れ・他店販売になりやすい機種は search を使い、行き止まりを避ける。
export function amazonLink(asin, search) {
  if (!asin && !search) return null;
  const target = search
    ? `https://www.amazon.co.jp/s?k=${encodeURIComponent(search)}&i=electronics&tag=${TAG}&linkCode=ure`
    : `https://www.amazon.co.jp/dp/${asin}?tag=${TAG}&linkCode=ure`;
  return {
    url: `https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=${SID}&pid=${PID}&vc_url=${encodeURIComponent(target)}`,
    pixel: `https://ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=${SID}&pid=${PID}`,
    label: search ? 'Amazonで探す' : 'Amazonで見る',
  };
}
