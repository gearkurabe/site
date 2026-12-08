// Amazon(バリューコマースMyLink)のリンクを、ASINから組み立てる。
// pid は Amazon 用の MyLink の値、tag は Amazon アソシエイトのトラッキングID(2026-12-08 NAINS管理画面のMyLinkサンプルより)。
const SID = '3790391';
const PID = '892770035';
const TAG = 'vc-22';

export function amazonLink(asin) {
  if (!asin) return null;
  const target = `https://www.amazon.co.jp/dp/${asin}?tag=${TAG}&linkCode=ure`;
  return {
    url: `https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=${SID}&pid=${PID}&vc_url=${encodeURIComponent(target)}`,
    pixel: `https://ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=${SID}&pid=${PID}`,
    label: 'Amazonで見る',
  };
}
