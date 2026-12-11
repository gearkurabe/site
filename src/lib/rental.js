// レンタル(レンティオ、バリューコマースMyLink)のリンク。pid は2026-12-11に管理画面で発行したコード(リンク先: トップページ)。
// 規約: 画像は使わない(文字リンクのみ)。価格・キャンペーンは載せない(載せる場合は掲載時点の日付を併記)。
// 社名・サービス名をページのタイトル・URLに入れない(リスティング・極端なSEOの禁止)。本文中での言及は可。
const SID = '3790391';
const PID = '892773046';
export const rentalCheckedAt = '2026-12-11';
// レンティオの商品ページで、取り扱いを確認できた機種(2026-12-11)。取り扱い終了のOpenFit(初代)や、一覧にない機種は入れない。
export const rentalIds = ['shokz-openmove', 'shokz-openrun', 'shokz-openrun-pro-2'];

export const rental = {
  url: `https://ck.jp.ap.valuecommerce.com/servlet/referral?sid=${SID}&pid=${PID}&vc_url=${encodeURIComponent('https://www.rentio.jp/')}`,
  pixel: `https://ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=${SID}&pid=${PID}`,
  label: '買う前にレンタルで試す',
};
