# 下書きの公開メモ

## open-ear-vs-bone-conduction.astro
公開時にやること: sitemap追加、関連記事から内部リンク、更新日の確認

## open-ear-shapes.astro(12/9公開済み。src/pages/ へ移動、sitemap・内部リンク追加)
- 内容: オープンイヤーの耳かけ型とイヤーカフ型の違い。数値は open-ear.json から自動生成(手書きの数値なし)。
- 公開時にやること: ①src/pages/ へ移動 ②public/sitemap.xml にURL追加(/open-ear-shapes/)→ `python3 scripts/sitemap_lastmod.py` ③/open-ear/ と /open-ear-vs-bone-conduction/ から内部リンク ④公開後、ブラウザで表示確認(この環境ではビルドできないため、表の自動生成部分は特に) ⑤Search Consoleで登録リクエスト(フルURLで依頼)。
- 公開前の確認: Boseの形の記述(現行Sport Openはcuffed band、旧モデルはearhook)は、公式ページ(英語版)と報道で確認済み。日本のBose公式ページでの形の明記は未確認。

## open-ear-exercise.astro(12/10公開済み。src/pages/ へ移動、sitemap・/open-ear/ と /exercise/ から内部リンク)
- 「片耳5〜12g台が中心」は現データの範囲(5.5〜12.3g)。機種を追加したら見直す。AeroClipの防水の注記も、公式の表記が確認できたら見直す。

## 機種ページ src/pages/open-ear/[id].astro(12/10に13機種を一括公開)
- detail がある機種だけページになる。一覧のカードから自動でリンク。機種を追加したら、sitemap に /open-ear/<id>/ を足して `python3 scripts/sitemap_lastmod.py`。
- 順位の文(「13機種の中で」など)は、機種を増やしたら見直す。根拠のない一文は入れない。

## 12/10に追加した記事の下書き(4本、未公開)
共通の公開手順: ①src/pages/ へ移動 ②public/sitemap.xml にURL追加 → `python3 scripts/sitemap_lastmod.py` ③内部リンク ④公開後にブラウザで表示確認 ⑤ページ一覧のスプレッドシート(https://claude.ai/artifact/HRhwCE7wxNiFiGpwXKCiif)の該当行を更新(ステータス: 制作予定/下書き/公開/リクエスト済み。公開したら「公開」にして公開日を入れる。本人が変えた「リクエスト済み」は上書きしない)。内部リンクは公開済みページにだけ張ってある(下書きどうしのリンクは、両方を公開してから足す)。記事は内容が重なるものを続けて出さない。

### open-ear-how-to-choose.astro(予定URL /open-ear-how-to-choose/)
- 内容: 選び方5つ(形・重さ・防水・連続再生・通話)。表と最長・最軽量などの文は自動生成。
- リンク元: /open-ear/、/open-ear-shapes/。
- 手書きの文(機種を増やしたら見直す): 充電ケースの防水の例、AeroClipの防水の食い違い、再生時間の条件(OpenFit Pro・AeroFit 2 Pro・Bose Sport)。
- open-ear-exercise と、防水・重さ・電池の話が一部重なる(こちらは用途を限らない選び方)。続けて公開しない。

### open-ear-demerits.astro(予定URL /open-ear-demerits/)
- 内容: オープンイヤーの弱点と向かない人。出典は、販売店・比較サービス・レビュー記事が中心(本文に誰の説明かを書いてある)。
- 公開前の確認: 12/12に解決済み。健康の記述は、確認できたWHO・ITUの基準(大人80dB・週40時間)に差し替えた。厚労省リーフレットは使っていない。公開してよい(本人の確認は不要)。
- リンク元: /open-ear/、/demerits/。
- 手書き: 充電ケースの防水の表(`caseWater`)。

### open-ear-connection.astro(予定URL /open-ear-connection/)
- 内容: マルチポイント・コーデック・ワイヤレス充電・急速充電の比較。
- **open-ear.json にない項目は、ファイル内の `info` に持っている**。機種を増やしたら追記する(追記しないと「確認できていない」と表示される)。
- 手書き: 「アプリなどで設定が必要か」の段落。
- 公開前の確認: OpenFit Air 2のワイヤレス充電(米国公式にだけ記載)。

### open-ear-calls.astro(予定URL /open-ear-calls/)
- 内容: 通話マイクの案内の一覧(順位は付けない)。`info` を機種追加時に追記する。
- 制作メモの「通話・会議向け記事は保留」は、13機種のマイクの案内がそろったので下書きにした。聞こえ方の比較はしていない。
- リンク元: /open-ear/、/online-meeting/。

## 12/10に分かった確認事項(公開前に直す・見直す)
- **Soundcore AeroClipの防水**: 一覧のデータはIP55(Anker公式、12/9確認。12/10もシリーズページの表とアイコンでIP55)。2025年4月の発売時の報道(PHILE WEB、ケータイ Watch、Real Sound)はIPX4。理由は未確認。機種ページと選び方の記事には、食い違いを書いてある。
- **OpenFit Air 2の価格**: PHILE WEBは19,800円、ケータイ WatchとReal Sound、e☆イヤホンは19,880円。一覧は19,880円のまま。
- 12/10の実行では、Anker公式の商品ページ(/products/…)とShokz日本公式のガイドは、許可の確認に応答がなく開けなかった。新しい機種の detail の特徴は、メーカー発表・公式FAQ・取扱説明書・販売店・報道が出典。基本スペックの出典(`specSource`)は12/9の確認のまま。
- この環境ではビルドできない。TypeScriptで簡易的にHTML化して構文と表示値を確認しただけなので、公開後の表示確認は必須。

## 一覧ページの方針(12/10、本人の指示)
- 機種が多い一覧ページは、最初から絞り込み(src/components/FinderPicker.astro、kind で条件を切り替え)を検討する。

## 12/10追加の下書き(比較6本、compare-*.astro)
- URL案はファイル名どおり(/compare-openrun/ など)。genres.json / open-ear.json にない仕様はファイル内に手書き。
- 似た比較記事は、公開日を空ける(hook-clip と open-ear-shapes、clip-premium など)。
- 公開前: 参考価格と在庫表示(Bose Ultra Open 第2世代は日本公式で33,600円の表示あり、期間未確認)を見直す。保存コピーで確認したページは開き直す。
- データ側の直し候補(公式で確認してから): OpenRunの充電端子(USB-C版あり)、AeroClipのワイヤレス充電非対応と保証、LinkBuds Clip通話の出典、Bose第2世代のマイク数、AeroFit 2の発売時期。

## 12/10追加の下書き(読み物9本)
- swim-earphone / open-ear-trouble / bone-conduction-headset / shokz-lineup / open-ear-tv / open-ear-pc / open-ear-latency / earphone-lost-one / warranty-fake
- open-ear-tv の「音の遅れ」と open-ear-latency は重なる。見比べて日を空ける。
- 公開前: 手順の秒数・価格・在庫表示は実ページで確認(保存コピーで読んだものがある)。warranty-fake は公開前に本人の目を通す(店名と注意喚起を扱う)。

## 記事の下の購入ボタン・関連記事・記事一覧(12/10)
- src/data/articles.json に path・題名・テーマ・機種idがある。src/pages/<slug>.astro に置くと自動で /guide/ と関連記事に出る(下書き分は登録済み)。新しい記事はここに1件足す。
- 本文や表の商品名(最初の1回)は src/middleware.js がYahoo!のリンクにする(対象は articles.json のページ)。
- **本人の方針: スマホ優先。導線や絞り込みなどのUX/UIは、作る最初の段階で検討し、スマホ幅(375px)で確認する。**

## 12/11 の作業
- 公開: open-ear-connection(/open-ear-connection/)。記事下の「機種の例」は、楽天ページが未確認の C50i を OpenFit 2+ に差し替え。
- open-ear-demerits: 12/12に、健康の記述をWHO・ITUの基準に差し替えた。保留は解除。公開してよい(1日1本の枠内で)。
- 機種追加の下書き10件: src/drafts/models/*.json(JBL 2・HUAWEI・Victor 2・EarFun・Nothing・Shokz 2・Philips)。未確認は各ファイルの unconfirmed、販売ページ候補は salesPageCandidates。
  - 公開時: 購入リンク(楽天・Yahoo!など)は、ページを開いて機種・価格・在庫を確認できたものだけ。確認できなければ公開せず本人に伝える。
  - 公開時: open-ear.json / genres.json へ移し、価格帯・画像・順位や件数の手書きの文を見直す。
- 12/11 本人の回答: 「子ども向け骨伝導の選び方」は見送り(シートに反映済み)。偽物と保証・健康・運転・軟骨伝導は、シートの確認事項欄に返信を書いた(回答待ち)。偽物と保証の確認用プレビュー: https://claude.ai/artifact/1RvCErRAXkNcGvY1KcDYKm (非公開)。
- 次の公開候補(順番): open-ear-calls → open-ear-how-to-choose(運動の記事と重なるので日を空ける)。demerits は本人の回答待ち。
- 機種ページの下書きは、未確認の多い victor-ha-np80t(重さ)・jbl-sense-pro(防水)を後回しにする。

## ear-volume.astro(12/12作成、予定URL /ear-volume/)
- 内容: WHO・ITU・厚労省の基準の整理。確認できたことだけ書いてある(耳をふさがない型が安全、とは書かない)。
- **公開の方針(12/12 本人決定): 公的機関の出典を明示した記事は、本人の確認なしで公開してよい。止まらない。**
- 公開時にやること: ①src/pages/ へ移動 ②sitemap追加→sitemap_lastmod.py ③内部リンク(/care/ と /open-ear/ から) ④表示確認 ⑤シート更新。公開は1日1本まで(12/12は偽物記事を公開済み→12/13以降)。
- 公開前に可能なら: 厚労省ページ本文(JavaScript表示で未読)を読めたら、抜粋の記述を本文と照合する。読めない間は「検索結果の抜粋で確認」の注記を残す。
- open-ear-demerits の80dB・週40時間の記述は、この記事と同じWHO・ITUの基準に差し替え済み。

## 12/12 の定期実行(下書きのみ。12/12は偽物記事を公開済みのため公開なし)
- 記事の下書き: try-before-buy.astro(予定URL /try-before-buy/、articles.json に登録済み)。
  - 公開時: ①src/pages/ へ移動 ②sitemap追加→sitemap_lastmod.py ③内部リンク(/open-ear/・/how-to-choose/ から) ④表示確認 ⑤シート更新。
  - タイトル・URL・見出しに社名を入れない。料金は載せない。レンタル条件の例は、OpenRun Pro 2(オレンジ)の商品ページ(12/12確認、この色は取り扱い終了の表示)。
- 機種データの下書き7件(src/drafts/models/): suunto-aqua、suunto-aqua-light、suunto-wing-2、shokz-openswim、huawei-freearc、ambie-am-tw02、victor-ha-np50t。累計17件(オープンイヤー12、骨伝導5)。未確認は各ファイルの unconfirmed。shape の「確認中」と memory の null は、公開前に表示を確認する。
  - 掲載を急がないもの: shokz-openswim(2022年の情報、現行か不明)、victor-ha-np50t(2023年発売、現行か不明)。
- 気づき: レンティオの OpenRun Pro 2 オレンジは「取り扱い終了」。他の色は未確認なので、機種ページの案内は変えていない。次に機会があれば確認する。

## 機種ページ17件の販売ページ確認(2026-12-12、ブラウザで実施)
- 確認済み(公式または大手のYahoo!ページ、価格・カート表示を確認): ambie AM-TW02(ambie STORE 17,000円)/EarFun Clip 2(eイヤホン 10,990円)/HUAWEI FreeArc(公式 11,800円)/HUAWEI FreeClip 2(公式 29,280円。「FreeClip 2 S」とは別ページ)/Nothing Ear (open)(Nothing Japan 19,800円)/Shokz OpenDots ONE(公式 27,880円)/SUUNTO AQUA Light 22,800円/AQUA 32,880円/WING 2 27,880円(スント公式)
- 取り込み用パッチ: READY-merge-9models-2026-12-12.patch(src/data へ9機種を追加する差分。まだ適用していない)
- 見送り(Yahoo!の公式・大手ページなし): JBL Sense Pro / JBL Soundgear Clips / Philips TAA7607 / Shokz OpenFit 2(OpenFit 2+は別機種) / Shokz OpenSwim(OpenSwim Proのみ。既存) / Victor HA-NP1T2 / NP50T / NP80T(販売店はいずれも大手ではない)
- 取り込み前に必要な作業: 既存ページの「11機種」「13機種」の数え方と「最も軽い/最長」などの最上級の表現(約40か所)、手書きの比較表を、機種追加後の数に合わせて直す

## 12/12 骨伝導3機種の追加(SUUNTO AQUA Light / AQUA / WING 2。骨伝導は14機種)
- READY-merge パッチの genres.json 部分を適用済み。同じパッチを再適用しない。機種ページの本文は details.json(order 12〜14)に移した。オープンイヤー6機種分も公開済み。
- AQUA Light の通話マイク、WING 2 の内蔵メモリ・マルチポイント、3機種の形(AQUAは価格.comの表記のみ)は「確認中」。
- 水泳の下書き(swim-earphone など)は、公開前に IP68 の機種(SUUNTO AQUA / AQUA Light)が増えたことを反映する。

## 12/13 の定期実行
- 公開: open-ear-demerits(/open-ear-demerits/)、open-ear-calls(/open-ear-calls/)。19機種に合わせて表と出典を追記。記事下の機種例は、楽天ページ未確認の C50i を OpenFit 2+ に差し替え(購入リンクは公開済みの機種の既存リンクのみ。新規のリンクなし)。
- calls の表で「確認できていない」の4機種(ambie / EarFun / Nothing / OpenDots ONE)は、出典の取得が許可待ちで失敗。次の機会に別の出典で追記。
- 次の公開候補: ear-volume(予定URL /ear-volume/。公的機関の出典で公開可)、open-ear-how-to-choose。ear-volume の80dBの話は demerits と少し重なる。
- ビルド確認: この環境で npm install / astro build が通った(作業コピーで実行する)。
- 機種データの下書きを追加(5件): panasonic-rb-c10、sennheiser-accentum-clip、hacray-cuffair、ugreen-clipbuds-pro2、kashimura-bl-147(骨伝導)。販売ページの価格・在庫は未確認。掲載には Yahoo! の公式・大手ページの確認が必要(rb-c10 と accentum-clip は候補URLあり。cuffair・ugreen・bl-147 は検索で見つからず)。
- Shokz OpenRun Air 2 Mini は、サイズ違い(約25.9g、他の仕様と価格は同等)のため別ページを作らない。OpenRun Air 2 のページに一文追記する候補(出典: https://www.phileweb.com/news/d-av/202609/16/65965.html )。

## earphone-battery-safety.astro(12/13作成、予定URL /earphone-battery-safety/)
- 内容: ワイヤレスイヤホンの電池の発火を防ぐ使い方・充電と、捨て方。出典は公的機関だけ(消費者庁・東京都環境局と東京消防庁・環境省・NITE。research-log.md のB)。12/13に4件とも開き直して照合した。
- 公開の方針: 公的機関の出典を明示した記事なので、本人の確認なしで公開してよい(12/12 本人決定)。articles.json に登録済み(テーマ「使い方・困ったとき」)。
- 書いていないこと(出典にないため): 骨伝導・オープンイヤーだけの事故件数、充電ケースに限った注意、メーカーごとの回収・下取り。消費者庁の「充電中 37件(75.5%)」は、割合の分母がページに書かれていないので、数字をそのまま載せ、その旨を注記した。
- 公開時にやること: ①src/pages/ へ移動 ②public/sitemap.xml に追加 → `python3 scripts/sitemap_lastmod.py` ③/care/ の「充電で気をつけること」からリンク(この記事からは /care/ へリンク済み) ④表示確認 ⑤シート「ページ一覧」の行を更新。飛行機の記事(/airplane-earphone/)を公開したら、互いにリンクする。
- 公開前に可能なら: 消費者庁ページと NITE の PDF は保存コピーで読んだ。公開の直前に開き直して、件数と文言が変わっていないか確かめる。

## 12/14 の公開(Duet)
- 公開: ear-volume(/ear-volume/)、earphone-battery-safety(/earphone-battery-safety/)。どちらも公的機関の出典のみで、本人の確認なしで公開可(12/12 本人決定)。2本は内容が重ならない(耳と音量 / 電池の発火と捨て方)。
- 公開前に出典を開き直して照合(12/14): WHO(保存コピー 12/14)、ITU H.870(第2版 2022年3月、等エネルギー原則)、消費者庁(保存コピー 12/13)、東京都・東京消防庁、環境省PDF、NITE PDF(保存コピー 12/14)。数値・文言の変更なし。厚労省 e-ヘルスネットは今回もJavaScript表示で本文を読めず、抜粋の注記を残した。
- ear-volume: 出典で裏づけのない文を2か所直した(「まわりの音に負けないよう音量を上げすぎない」を削除、「音量表示は目盛りの場合が多いと思われます」を「機器によって違う」に)。articles.json に未登録だったので追加(テーマ「使い方・困ったとき」)。
- 内部リンク: /care/ → 両記事、/open-ear/ と /open-ear-demerits/ → /ear-volume/。
- sitemap: 2件を追加(lastmod 2026-12-14)。浅いcloneで sitemap_lastmod.py を回すと、git履歴が足りず他のページの日付が変わるため、今回は2行だけ手で足した。
- 次の公開候補: open-ear-how-to-choose(22機種に合わせて手書きの文を見直してから)、try-before-buy。

## 12/15 の定期実行
- 公開: giteki-earphone(/giteki-earphone/)、open-ear-how-to-choose(/open-ear-how-to-choose/、22機種に対応)。コミット dbdf230。Cloudflare Pagesのビルド成功。公開ページの表示は未確認(この環境からサイトに接続できない)。
- how-to-choose の充電ケース防水・IPコードの出典は、開き直せなかった(許可待ち)。ケース防水と再生条件は、公開中の機種ページのデータと一致することを確認。
- 機種データの下書き3件を追加: xiaomi-clip、aviot-te-c1、cheero-smart-neo-charm。内容は research-log 12/13 の確認分。Yahoo!の公式・大手ページは未確認。
- Audibleの再生速度ヘルプ(https://www.audible.co.jp/help/article/set-narration-speed )は、本文が取得できなかった。/nagara-listening/ は「確認できなかった」のまま。聴く読書の拡充は、公式ページを読める手段(ブラウザ)が必要。
- 次の公開候補: try-before-buy、earphone-lost-one。
- scripts/check-links.mjs は外部リンクを確認するので、この環境では終わらない。

## 12/16 の定期実行
- 公開: audible-plan(/audible-plan/、聴く読書)、neck-speaker-tv(/neck-speaker-tv/、ネックスピーカーの1本目。広告リンクなし)。出典はどちらもメーカー・サービスの公式ページ(12/16確認)。内部リンク: /audible/・/nagara-listening/ → audible-plan、/products/・/online-meeting/ → neck-speaker-tv。
- Audibleの退会後の扱いは、調査ログ(12/16)の確認内容。スタンダード880円の税込表記は確認できていない。
- AN-SX8の本体重量は、仕様表の約260gと「使いやすさ」ページの約92gが食い違う(記事に注記)。
- 公式ページは、先にWeb検索でURLを出してから取得すると開ける(直接指定は許可待ちで失敗)。
- sitemap: 浅いcloneのため、2行を手で追加(sitemap_lastmod.py は未実行)。
- 次の公開候補: try-before-buy、earphone-lost-one。

### 検索タイトルの変更(12/16。効果は12/22ごろ以降のCSVで比べる)
理由: 表示回数が多いのにクリック率が低いページを、実際の検索語(search-console-log 12/15)に合わせた。本文の事実は変えていないので、更新日は据え置き。
| ページ | 変更前 | 変更後 |
|---|---|---|
| /connection-trouble/(表示131・クリック1) | 骨伝導イヤホンがつながらないとき\|ペアリングとリセットの確認手順 | 骨伝導イヤホンがペアリングできない・つながらないとき\|Shokz公式の手順とリセット |
| /bone-conduction/shokz-openmove/(表示99・クリック2) | Shokz OpenMoveのスペックと特徴 | Shokz OpenMoveのスペック\|価格・重さ29g・防水IP55・再生6時間 |
| /demerits/(表示50・クリック1) | 骨伝導イヤホンのデメリット6つと、向かない人\|買う前に知っておきたいこと | 骨伝導イヤホンのデメリット6つ\|音漏れ・低音・聞こえにくさと向かない人 |

説明文も3ページとも変更。OpenMoveは details.json の seoTitle / seoDescription(未指定の機種は従来のまま)。価格や仕様を直すときは、この2つも直す。

## 12/16 2回目の定期実行(19時台)
- 公開: neck-speaker-meeting(/neck-speaker-meeting/、ネックスピーカー2本目)、audiobook-jp-plan(/audiobook-jp-plan/、聴く読書。広告リンクなし。audiobook.jp承認後に足す)。この日の公開は計4本(上限)。
- 事実の補足: neck-speaker-tv の AN-SS3 の防水を「IPX4相当」(シャープ使いやすさページ)、SRS-NB10 を「防滴(IPX4)」(ソニー製品カタログ2021.06)に更新。
- audiobook.jp の聴き放題の税込表記、解約後の本の扱い、ポイント期限は未確認(公式ヘルプは未読)。
- sitemap: clone を unshallow し、sitemap_lastmod.py を実行した。

### 検索タイトルの変更(12/16 2回目。効果は12/22ごろ以降のCSVで比べる)
理由: 表示があってクリックが少ない改善候補の残り2ページ。この2ページの検索語は記録にないため、本文の内容(拭き方・乾かし方、IPX4の目安)を疑問の形で出した(推測)。本文は変えていないので更新日は据え置き。
| ページ | 変更前 | 変更後 |
|---|---|---|
| /care/(表示28・クリック0) | 骨伝導イヤホンの手入れと保管\|汗・水濡れ・充電で気をつけること | 骨伝導イヤホンの手入れ方法\|汗の拭き方・水濡れ後の乾かし方と保管 |
| /waterproof/(表示33・クリック1) | 骨伝導イヤホンの防水等級の見方\|IPX4・IPX5・IP67の違い | 骨伝導イヤホンの防水はIPX4で足りる?IPX5・IP67との違いと目安 |

## 12/17 1回目の定期実行(13時台)
- 公開: audible-vs-audiobook-jp(/audible-vs-audiobook-jp/、聴く読書。広告はAudibleのみ)、neck-speaker-latency(/neck-speaker-latency/、ネックスピーカーの音の遅れ)。**この日の公開は2本(残り2本)。**
- /audible-plan/ に「Amazon Music Unlimitedの会員が聴く方法」の節を追加(2025-06-26の発表の報道。現在の条件は公式で未確認と明記)。更新日を12/17に。
- この回は、公式ページ(Sharp・Sony・Audible・audiobook.jp)の取得が許可の応答なしで開けなかった。新記事の公式の事実は、12/16に確認して公開したページと、調査ログ(12/16・12/17)の値を使った(出典欄に確認日を記載)。報道(AV Watch・PHILE WEB・ケータイ Watch)は12/17に取得。
- jbl-soundgear-clips.json の発売日を、報道の「2025年9月25日から順次発売」に直した。
- 次の公開候補: try-before-buy、earphone-lost-one(どちらも下書き)。聴く読書とネックスピーカーの割合をそろえる。

### 検索タイトルの変更(12/17。効果は1週間以上あとのCSVで比べる)
理由: 骨伝導の機種ページで表示がある残り(opencomm2-uc 表示25・クリック1、検索語 openswim pro 5、suunto sonic 5)。型番のあとに、主な仕様を出す。本文の事実は変えていないので更新日は据え置き。変更前はいずれも「<機種名>のスペックと特徴」。
| ページ | 変更後 |
|---|---|
| /bone-conduction/shokz-opencomm2-uc/ | Shokz OpenComm2 UCのスペック\|ブームマイク・通話約16時間・約35g |
| /bone-conduction/shokz-openswim-pro/ | Shokz OpenSwim Proのスペック\|防水IP68・32GB・水中はMP3モード |
| /bone-conduction/suunto-sonic/ | SUUNTO SONICのスペック\|重さ約31g・防水IP55・再生10時間 |

## 12/17 2回目の定期実行(19時台)
- 公開: audiobook-jp-cancel(/audiobook-jp-cancel/、聴く読書)、neck-speaker-vs-open-ear(/neck-speaker-vs-open-ear/、ネックスピーカー)。この日の公開は計4本(上限)。
- audiobook.jpの公式ヘルプ(otobankhelp.zendesk.com)は、検索に出たURLから開けた(保存内容は2026年10月ごろのもの)。購入済みの本は解約後も使える、Web決済は解約操作で聴き放題が止まる。audiobook-jp-plan と audible-vs-audiobook-jp の「確認できていない」を直し、更新日を12/17にした。
- Audibleの公式ページは、この回も許可の応答なしで開けなかった。
- 検索タイトルの変更は、この回はなし(12/15のデータで表示が多いページは対応済み。12/22のCSVで比べる)。
- 次の公開候補: try-before-buy、earphone-lost-one。

## 12/18 1回目の定期実行(13時台)
- 公開: neck-speaker-discontinued(/neck-speaker-discontinued/、ネックスピーカー。公式の生産完了・売り切れ表示と、現行かの確かめ方)。/neck-speaker-tv/ から内部リンク。
- 更新: /audible-plan/ に「プレミアム最初の3か月99円(12/23まで)」の節を追加(報道 PHILE WEB 12/11・ゴリミー 11/19で確認。Amazon・Audibleの公式は未確認と明記)。**12/24以降にこの節と目次の行を削除すること。**
- 見送り: ネタO(ゲーム)は /neck-speaker-latency/ と重なる。ネタV(送信機)は /neck-speaker-tv/ と重なる。ネタW(IPX4)は /waterproof/ と重なる。
- 調査ログの「/open-ear/ の表とカードの価格の食い違い」は誤りではない: 表は定価(listPrice)、カードは販売店の参考価格(referencePrice)で、出典と確認日が別。変更なし。
- ソニー SRS-NS7 は公式で「生産完了」(12/18確認)。WLA-NS7 は現行か未確認。
- 検索タイトルの変更: なし(12/22のCSV比較待ち。新しい検索語のデータなし)。

## 12/18 2回目の定期実行(19時台)
- 公開: earphone-lost-one(/earphone-lost-one/、片耳の紛失・故障)。/care/ から内部リンク。articles.json は登録済み。今日の公開は計2本(残り2本)。
- 出典の開き直しは、公式ページの取得が権限の応答なしで全件失敗し、できなかった。記事内の確認日(2026-12-10)のまま公開(料金・条件は変わるため公式で確認、と本文に明記済み)。
- 見送り: try-before-buy は、レンタル案内の広告リンクが承認前(広告リンクを外す必要あり)で、レンタル商品ページの再確認もできなかったため公開せず。次回、リンクを外して公開候補。
- 新規下書き・検索タイトル変更: なし(12/22のCSV比較待ち。調査ログの新ネタは既存ページと重なる)。

## 12/19 1回目の定期実行(13時台)
- 公開: neck-speaker-game(/neck-speaker-game/、ネックスピーカー。パナソニック SC-GNW10 の公式仕様ページ・製品ページ・取扱説明書(型番 SC-GNW10S、保存コピー)のみ)。/neck-speaker-tv/・/neck-speaker-latency/ から内部リンク。今日の公開は1本(残り3本)。
- 見送り: 調査ログのネタX(Audibleの解約)。Audible公式の退会ヘルプ(help.audible.co.jp/s/article/cancel-membership)が開けず、手順を書けないため。休会ページ(audible.co.jp/help/article/pause-your-membership)は読めたが保存コピー(2026-11-24)で、「12か月に1度、最大3か月」と「年に1度、最大90日」の表記が混在。公式の退会ヘルプを開ける回に再挑戦。
- 見送り: Z(HT-AN7更新)は /neck-speaker-tv/ への1行追記候補だが、更新内容が未確認のため保留。
- SC-GNW10: 防水・価格・発売日・遅延の数値は公式に記載なし。Bluetooth欄は「ー」。
- 検索タイトルの変更: なし(12/22のCSV比較待ち。候補はすべて対応済み)。
- 下書きの try-before-buy はレンタル案内の広告リンクを外す作業が残っている。

## 12/19 2回目の定期実行(19時台)
- 公開: compare-aeroclip(/compare-aeroclip/)、compare-aerofit(/compare-aerofit/)。12/10の下書きを src/pages/ へ移動。Anker公式を出典。仕様は調査ログ12/17の再照合(AeroClip・AeroClip 2・AeroFit 2 Pro は合っている)を使用。更新日を12/19に。/open-ear/ から内部リンク。sitemap 追加(sitemap_lastmod.py が /bone-conduction/compare/ の日付を変えたため、元に戻した)。今日の公開は計3本(残り1本)。
- 見送り: Audibleの解約記事。Audible公式の退会ヘルプは今回も検索に出ず(第三者の解説のみ)。公式を開ける回に再挑戦。
- 検索タイトルの変更: なし(12/22のCSV比較待ち。新しい検索語のデータなし)。
- 次の公開候補: compare-openrun、compare-openfit、compare-shokz-hook-clip、compare-clip-premium(下書き。ほかは「確認できていない」項目あり)。try-before-buy はレンタルの広告リンクを外す作業が残っている。

## 12/20 1回目の定期実行(13時台)
- 公開: compare-shokz-hook-clip(/compare-shokz-hook-clip/、Shokzの耳かけ型とイヤーカフ型)。12/10の下書きを src/pages/ へ。OpenDots ONEが機種に加わっていたため、「この2機種の比較」「ONEなど表にないモデル」の文を直した。OpenDots 2・Airの重さ・再生時間・防水・ワイヤレス充電・Dolby・マイクは、Shokz豪州公式ガイド(海外公式)で再照合し一致(Bluetooth・コーデック・ケース防水は豪州ページに記載なし=従来の出典のまま)。OpenFit系の重さ(7.2/9.4/12.3g)は取得が不完全で、日本公式での再照合は未了。/open-ear-shapes/ から内部リンク。今日の公開は1本(残り3本)。
- 見送り: Nothing Ear (open) の比較表(open-ear.json の listPrice 24,800円は発売時の価格で、noteに2026年5月は19,800円とある)。e☆イヤホンは「定価19,800円・税込」と表示(日付なし)。Nothing公式は開けず。ソート順・「定価が低い順」の文に影響するため、公式を確認できる回に直す。
- 見送り: compare-openrun / compare-openfit / compare-clip-premium(「確認できていない」項目あり)、try-before-buy(レンタルの広告リンクを外す作業が残る)、AA(audiobook.jpの料金。公式の料金ページを開けず、報道・比較LPのみ)、AB(Audible退会。公式ヘルプを開けず)。
- 検索タイトルの変更: なし(12/22のCSV比較待ち)。

## 12/20 2回目の定期実行(19時台)
- 公開・下書き・見直し: 0ページ。この回は、出典URLを開く権限(WebFetch)の確認に誰も応答せず、公式・報道・政府広報の全ページが開けなかった(PROVENANCE_REQUIRED)。WebSearchも見出しだけで本文は読めない。出典を開き直せない記事は、方針どおり公開も下書きの確定もしない。
- 記事案(12/20 16:23の4本)の扱い: ①Audible 3か月99円 → /audible-plan/ に同じ節が既にある(12/23まで。12/24以降は削除)。重なるので新記事にしない。②サピエ図書館・国立国会図書館 → 件数は2021年の数字、公式サイト未確認。③ネックスピーカーの防水IPX4(SRS-NB10)→ Sonyのヘルプを開けず。/waterproof/ と一部重なる(ネックスピーカー限定の切り口なら可)。④ニトリ SNP-11 → ニトリ公式が見つからず、報道も開けず。いずれも「公式を開ける回」に再挑戦。記事案の文書には「公開済み」と書いていない。
- 検索タイトル: waterproof・care は12/17に変更済み(再変更なし)。12/22のCSV比較待ち。
- 足りない素材: 上の②③④の公式ページ(Duetが本文を保存コピーとして記事案に貼ると、制作側が開けなくても書ける)。

## 12/20 3回目の定期実行(23時台)
- 公開・下書き・見直し: 0ページ。この回も、出典URLを開く権限(WebFetch)の確認に応答がなく、公式ページ(shokz.co.jp で試験)が PROVENANCE_REQUIRED で開けなかった。調査ログ(Claude Docs)も本文を取得できなかった。出典を開き直せないため、方針(見直せない文は公開しない)に従い、記事の公開・下書きの確定は見送り。
- 足りない素材: 公式ページの本文の保存コピーを「記事案」に貼る(制作側が開けなくても書ける)。または WebFetch の権限を事前許可に。
- 検索タイトルの変更: なし(12/22のCSV比較待ち)。

## 12/21 1回目の定期実行(13時台)
- 公開: neck-speaker-multipoint(/neck-speaker-multipoint/、ネックスピーカー)。記事案(12/21 10:23)の内容を使用。/neck-speaker-meeting/ の表(SRS-NB10の2台同時接続を「対応」に)とリンクを更新、更新日12/21。
- 下書き(src/drafts、articles.json登録済み): neck-speaker-weight(AN-SX8の約260g/約92gの食い違いを明記)、audiobook-kids、audiobook-mp3-cd。
- **出典の開き直しは今回もできなかった**(WebFetchの許可に応答なし。PROVENANCE_REQUIRED)。記事は、記事案の12/21確認値を使用。公開した multipoint は、HT-AN7(公式記載なし)を表から外した。weight は既存の公開ページ(neck-speaker-tv)の値と一致を確認。
- 食い違い: 記事案(子ども向けページ)は「聴き放題はアプリのみ」、公開済みの /audiobook-jp-plan/ は「アプリとブラウザ」。公式で確かめるまで、kids と mp3-cd は公開しない。
- 見送り: 12/20の案(Audible 99円=/audible-plan/と重複)、サピエ(件数は2021年、公式未確認)。既存の未公開下書き11本は、出典を開けないため見直せず、公開せず。
- 検索タイトルの変更: なし(12/22のCSV比較待ち)。
- 足りない素材: 公式ページを開ける回(または記事案に本文の保存コピー)。

## 12/21 2回目の定期実行(19時台)
- 公開: audible-cancel-after(/audible-cancel-after/、聴く読書。Audible特商法表示・利用規約)、neck-speaker-srs-nb10-exchange(/neck-speaker-srs-nb10-exchange/、ネックスピーカー。ソニー公式お知らせ)。記事案(12/21 16:23)を使用。/audible-plan/ と /neck-speaker-meeting/ から内部リンク。今日の公開は計3本。
- 下書き: audiobook-library(/audiobook-library/、図書館のオーディオブック。横浜市ページの更新日・内容が未確認のため公開せず)。articles.json登録済み。
- **出典の開き直しは今回もできなかった**(WebFetchの許可に応答なし。PROVENANCE_REQUIRED。audible.co.jpで試験)。記事は記事案の12/21確認値のみ。確認できない点は本文に「確認できていない」と明記。
- 量: 3ページ(公開2・下書き1)。目標の10ページに届かない理由は、出典を開き直せず、既存の未公開下書き11本・記事案の残りを見直せないため。薄いページは作らない。
- 検索タイトルの変更: なし(12/22のCSV比較待ち)。
- 足りない素材: 公式ページを開ける回、または記事案に本文の保存コピー。調査ログ(Claude Docs)は本文を取得できなかった。

## 12/21 3回目の定期実行(23時台)
- **この回は出典のページを開けた**(WebFetch が使えた。検索に出たURLから開く)。
- 公開: neck-speaker-ipx4(/neck-speaker-ipx4/、ネックスピーカー。ソニー SRS-NB10 ヘルプガイド日本語版PDFと製品ページ、12/21確認。IPX4は JIS C 0920 の表記で書いた)、audiobook-library(/audiobook-library/、聴く読書。横浜市ページの最終更新日 2026-11-27 を確認、KinoDen の利用案内(岐阜県図書館のサイトのPDF)で聴き方の例を追加)。今日の公開は計5本。
- 内部リンク: /neck-speaker-tv/ → ipx4、/audible-vs-audiobook-jp/ → audiobook-library。
- 下書き(新規): audiobook-barrier-free(サピエ図書館・国立国会図書館。福岡県の案内 2022-11-29 更新と NDL の件数 2026年9月末。サピエ公式は未確認)、neck-pillow-speaker(ニトリ SNP-11。報道3件で一致、ニトリ公式の商品ページは見つからず)。
- 下書き(見直し): audiobook-kids と audiobook-mp3-cd の食い違いを解消。オトバンクの発表(2024-01-16、PR TIMES)で、PCブラウザでは聴き放題作品をストリーミング再生できる。子ども向けページのFAQの「アプリのみ」は古い記載とみて、両方を本文に書いた。mp3-cd はパソコンの節を足して、題を「スマホ以外で聴く方法(パソコン・mp3プレーヤー・CD)」に。どちらも公開してよい状態。
- audiobook.jp ヘルプ(otobankhelp.zendesk.com)は、この回は client_error で開けなかった。
- sitemap: 2行を手で追加(sitemap_lastmod.py は無関係の3ページの日付を変えるため戻した)。
- 検索タイトルの変更: なし(12/22のCSV比較待ち)。
- 次の公開候補: audiobook-kids、audiobook-mp3-cd(聴く読書)、neck-pillow-speaker、neck-speaker-weight(ネックスピーカー)。audiobook-barrier-free は読者層に合うかの判断が残る(公的情報なので公開は可)。
- 注意: dist/ がgit管理下にある。ローカルで astro build すると dist が書き換わるので、コミット前に `git checkout -- dist` で戻す。

## 12/22 1回目の定期実行(13時台)
- 出典は今回も開けた(WebFetch)。
- 公開: neck-speaker-noise(/neck-speaker-noise/、ネックスピーカー。ソニー SRS-NB10 ヘルプガイド、パナソニック SC-WN10 のFAQ・仕様)、audiobook-mp3-cd(/audiobook-mp3-cd/、聴く読書。12/21に見直し済み)。内部リンク: /neck-speaker-latency/ → noise、/audiobook-jp-plan/ → mp3-cd。今日の公開は2本(残り4本)。
- 下書き(新規、記事案 12/22 10:23 から): neck-speaker-sc-wn10(パナソニック公式の仕様。価格・販売状況・マイクは未確認)、iphone-speak-screen(Apple公式ガイド、iOS 27のページで確認)、audiobook-data(文化庁の読書調査と米APAの売上を1本に統合。どちらも単独では薄いため)。
- SRS-NB10 の「接続優先」は、ヘルプガイドでは「充電中に」再生/通話ボタンとマイクミュートを約2秒押す手順。書いてあるとおりに載せた。
- 検索タイトルの変更: なし。12/22の比較に必要なSearch ConsoleのCSV(本人から)がまだ届いていない(search-console-log.md は12/15のデータのまま)。
- 次の公開候補: audiobook-kids、iphone-speak-screen(聴く読書)、neck-pillow-speaker、neck-speaker-sc-wn10、neck-speaker-weight(ネックスピーカー)。audiobook-barrier-free は本人の回答待ち。

## 12/22 2回目の定期実行(19時台)
- 公開: neck-speaker-charging(/neck-speaker-charging/、ネックスピーカー。記事案「充電しながら使える?」と「電池の寿命・交換・捨て方」を1本に統合。シャープ・ソニー・パナソニックの取扱説明書とヘルプ)、smartphone-read-aloud(/smartphone-read-aloud/、聴く読書。下書き iphone-speak-screen に記事案の Android「選択して読み上げ」・Play ブックスを足してURLを変更)。今日の公開は計4本。
- 記事案との違いを直した点: AN-SS3 の充電温度は説明書では「室温5℃以上」(記事案の5〜40℃は AN-SX8 の値)。SC-GNW10 の充電時間は取扱説明書(SC-GNW10S)で約4時間。
- 内部リンク: /neck-speaker-noise/ → charging、/audiobook-library/ → smartphone-read-aloud。
- 下書き(新規): neck-speaker-care(シャープ・パナソニックの説明書)、neck-speaker-wla-ns7(ソニー公式。ネックスピーカーの機種名はWLA-NS7のページになし、HT-AN7のページの記載を引用)、audiobook-apps(App Storeの説明。説明にない機能は「記載なし」)、audiobook-daisy(横浜市・日本障害者リハビリテーション協会)。
- 見直し: audiobook-barrier-free に、記事案(12/22 16:23)のサピエ案の内容(みなサーチ、サピエのIDで国立国会図書館のデータを使える、使えない形式)を統合。サピエ案は新記事にしない(重複)。
- 見送り: 記事案「iPhoneのブックでオーディオブック」(Appleサポートの手順の本文を取得できず、日本語のボタン名も未確認で薄くなる)、記事案「ニトリ SNP-11」(下書き neck-pillow-speaker と重複)。
- 検索タイトルの変更: なし(Search ConsoleのCSV待ち)。

## 12/22 追加の制作(22時台、公開なし)
- 本人「進められるものはどんどん進めてほしい」と、利用枠が余っているため、コーディネーターの依頼で追加の制作。公開は23:17の回で行う。
- 下書き(新規): neck-speaker-where(使ってはいけない場所。シャープ AN-SS3 取扱説明書・ソニー SRS-NB10 ヘルプガイド)、spotify-audiobook-japan(Spotify公式発表 2026-10-07 で日本が対象。開始時期・料金は報道 10/15 時点で未定。**公開前と更新のたびに日本の開始状況を確認**)。
- 見直し: open-ear-pc(任天堂 Switch・米州任天堂 Switch 2 の案内を12/22に照合、一致)、open-ear-tv(ソニー・サンワ 400-BTAD010 を照合、一致。400-BTAD011 は開けず12/10の確認のまま)。どちらも公開可。
- sitemap: 12/16にタイトルを変えた3ページ(connection-trouble・shokz-openmove・demerits)の lastmod を 2026-12-16 に直した(別スレッドの依頼。12/16のタイトル変更を反映)。
- Search Console(12/17〜12/22のCSV、search-console-log.md 末尾): 12/16に変えた3ページは表示1回で判定不能。次のCSV(1/5ごろ)まで、この3ページのタイトルは戻さず変えない。
- サピエ図書館の記事(audiobook-barrier-free)は公開で進める(本人「進められるものは進めて」を受けたコーディネーターの判断)。23:17の回で公開。

## 12/22 3回目(23:17)
- 公開(2本。今日の合計6本): /audiobook-barrier-free/(サピエ図書館・国立国会図書館。NDLと福岡県のページを開き直して一致、更新日・確認日を12/22に)、/neck-speaker-where/(使ってはいけない場所)。
- 内部リンク: /neck-speaker-ipx4/ → where、/audiobook-library/ → barrier-free。ipx4 の sitemap lastmod を12/22に。
- 下書き(新規5本、記事案 12/22 4回目の5案): neck-speaker-pairing(SRS-NB10・AN-SS3。記事案の「はじめては音声ガイダンスのあとも押し続ける」は誤り。ヘルプガイドでは、ペアリング情報がなければ電源を入れると自動でペアリングモード → 直した)、neck-speaker-ht-an7(仕様ページ+特長ページ。記事案の「有線接続ではマイクが使えない」は今回のページで確認できず削除。**WLA-NS7の下書きにリンクしているので、WLA-NS7を先か同時に公開**)、neck-speaker-codec(ソニー WH-1000XM5 ヘルプガイドの説明「すべてのBluetooth機器がSBCに対応」とLDAC解説ページを出典に追加。記事案の「LDAC非対応ならSBCかAACでつながる」という推測の文は書いていない)、google-play-audiobook、audiobook-car(警察庁。イヤホンの規則は都道府県ごとで未確認と明記)。
- 下書きのリンク文を、リンク先の今のタイトルに合わせた(care・sc-wn10 ほか)。
- 検索の改善: 今回はなし。12/17〜12/22のCSVは表示が1日約31と少なく、waterproof・care など未対応の候補は今回の一覧で表示がほとんどない。データが足りないので、次のCSV(1/5ごろ)で選び直す。12/16に変えた3ページは変えていない。

## 12/23 1回目(13:17)
- 公開(2本): /neck-speaker-pairing/(12/22の下書き。ソニー・シャープの説明書は12/22に照合済み)、/google-play-audiobook/(12/22の下書き。Googleのヘルプ・公式ブログ・Android公式は12/22に照合済み)。更新日を12/23に。
- 内部リンク: /neck-speaker-multipoint/ → pairing、/smartphone-read-aloud/ → google-play-audiobook。
- 下書き(新規4本、記事案 12/23 1回目): aozora-roudoku(公式サイト・App Store。提供者は一般社団法人青空朗読。利用料・Android版は未確認)、librivox(公式サイト。日本での著作権の扱いは未確認)、neck-speaker-repair(ソニー・シャープ・パナソニックの修理案内。記事案の「My Sonyから申し込むと保証対象品は送料無料」は今回のページで確認できず削除。ソニーのネックスピーカーの送料は「製品により2,200円または3,300円」)、neck-speaker-broadcast(AN-SX8 取扱説明書。解除の手順と、追加をやり直すときのUSB電源の抜き差しを足した。送信機の端子は取扱説明書の仕様から。記事案の報道の出典は使わない)。
- 使わなかった記事案: 「マイクミュートはパソコン側のミュートとは別」は、公開中の /neck-speaker-meeting/ に同じ内容(ソニーの本体ミュートはソフトと連動しない)があり重なるため、下書きにしない。
- 5本目の下書きを探した: NHKラジオの朗読(公式の配信案内が見つからず)、Alexa の Kindle 読み上げ(日本のAmazonの公式ヘルプが見つからず)、Apple Books(前回と同じく手順を公式で確かめられず)。どれも事実を確かめられず見送り。
- 見直し: neck-speaker-wla-ns7(ソニー公式で価格 8,800円・光デジタル接続を12/23に照合、一致)。HT-AN7 の下書きと一緒に公開できる状態。
- 検索の改善: なし(前回と同じ理由。データ不足、次のCSVは1/5ごろ)。

## 12/23 追加の作業(16時台、公開なし)
- コーディネーターの依頼(利用枠に余裕。公式で裏づけできる題材探しを優先、公開本数は定時の回どおり)。
- 下書き(新規4本、記事案ではなく自分で探した題材): rekion(国立国会図書館の案内 2026-11-11更新。自宅で聴けるのはインターネット公開分のみ確認)、reading-barrier-free-law(文科省・厚労省の第二期基本計画 令和7年3月)、neck-speaker-hearing-aid(国民生活センター 2021-02-25・福岡市消費生活センター 2023-06-08・厚労省資料 令和元年7月。補聴器と混同しないための記事。医療の判断は書かず、相談先だけ)、le-audio(Bluetooth SIG の公式ページ+AN-SX8仕様。AN-SX8がAuracast対応かは未確認と明記)。
- 下書きの見直し: neck-speaker-codec に AN-SX8(SBC・AAC・LC3、Bluetooth 5.3)を追加。AN-SS3 はカタログの表が崩れて確かめきれず未確認のまま。neck-speaker-broadcast に「ブロードキャストモードは LC3・TMAP を使う」を追加(仕様ページ)。**le-audio は codec にリンク、broadcast は le-audio にリンク → codec → le-audio → broadcast の順か同時に公開**。
- 公開済みページの見直し: /airplane-earphone/ — JALが2027年1月1日(日本時間)搭乗分からモバイルバッテリーの上限を160Wh→100Wh以下に変更(JAL国内線の「制限があるもの」ページで確認。お知らせページはrobotsで開けず、ITmedia 2026-12-11で発表日12/9とIATA規則改訂を確認)。「可能性がある」の文を確定の内容に直し、更新日とsitemapを12/23に。/neck-speaker-tv/ の AN-SX8 の数値(約260g・約16時間・約3時間30分・送信機約85g)は仕様ページと一致、変更なし。
- 見送った題材: Kindle のアシストリーダー(日本の公式ヘルプが見つからず)、AN-SX8 単独の仕様記事(/neck-speaker-tv/ と重なる)。

## 12/23 内部リンクの点検(18時台)
- 公開中98ページ(ビルド結果)の本文のリンクを集計。サイト内リンクが1本もない孤立ページはなし。すべての記事が、広告リンクのあるページ(一覧・機種ページなど)へ1クリックで行ける。
- 行き止まり: /bone-conduction/compare/(比較表)から機種ページへのリンクがなかった → 表の機種名を各機種ページへのリンクにした(src/pages/[genre]/compare/index.astro。ページのテンプレートで、共通部品ではない)。
- 入ってくるリンクが1本だけ(/guide/ を除く)だった9ページに、関連ページからリンクを追加: pairing・charging・srs-nb10-exchange(← /neck-speaker-tv/)、pairing(← /neck-speaker-noise/)、where(← /neck-speaker-vs-open-ear/)、google-play-audiobook・audiobook-mp3-cd・audible-cancel-after(← /audible-vs-audiobook-jp/)、earphone-lost-one(← /warranty-fake/)、audiobook-barrier-free(← /smartphone-read-aloud/)。
- 広告リンクの案(本人に確認中。まだ入れていない): ①ネックスピーカーの記事には広告リンクが1本もない → /neck-speaker-tv/・/neck-speaker-game/・/neck-speaker-meeting/ の機種(SRS-NB10・HT-AN7・AN-SS3・AN-SX8・SC-WN10・SC-GNW10)に、ほかのページと同じAmazon検索リンク(MyLink)と、Yahoo!ショッピング・楽天の文字ボタンを足す ②聴く読書の記事(/audiobook-library/・/smartphone-read-aloud/・/google-play-audiobook/・/audiobook-mp3-cd/)は noFooterBanner でAudibleのバナーが出ていない → バナーを出す。/audiobook-barrier-free/ は対象の読者を考えて出さない案。
- 12/16にタイトルを変えた3ページは触っていない。
- 12/23 本人が「両方入れる」を選択 → 反映: /neck-speaker-tv/・/neck-speaker-meeting/・/neck-speaker-game/ に「機種を探す」の節(Amazon検索リンク、MyLink pid 892770035、広告の表示つき)。Yahoo!・楽天は商品ページのURLが要る(rakuten.json と同じく公式店か大手量販店の新品だけ)ので、この環境では確かめられず未追加。聴く読書の4本(/audiobook-library/・/smartphone-read-aloud/・/google-play-audiobook/・/audiobook-mp3-cd/)は noFooterBanner を外してAudibleのバナー(PR表示つき)を出した。
- 12/23 本人が広告を増やす案「AとB全部」を選択 → 反映:
  - A1 ネックスピーカーの記事10本(charging・noise・latency・multipoint・ipx4・pairing・where・discontinued・vs-open-ear・srs-nb10-exchange)に「機種を探す」(Amazon検索、記事に出てくる機種だけ)。
  - A2 /bicycle-earphone/・/airplane-earphone/・/ear-volume/・/giteki-earphone/・/earphone-battery-safety/ に articles.json の products(「機種の例」、mentioned:false)を設定 → 記事の下にYahoo!・Amazon・楽天のボタンと広告の表示。
  - A3 /audible-cancel-after/・/audiobook-jp-plan/・/audiobook-jp-cancel/ で noFooterBanner を外し、Audibleのバナー(PR表示)。
  - B1 /bone-conduction/compare/ に「買う(広告)」の列(Yahoo!・Amazon・楽天の文字リンク、表の上に広告の表示)。
  - B2 新しい部品 src/components/InlineBuy.astro(記事の途中に置く購入ボタン、広告の表示つき)を作り、compare-aeroclip・compare-aerofit・compare-shokz-hook-clip の最初の比較表のすぐ下に置いた。
  - B3 ネックスピーカーの記事13本の「機種を探す」の下に RentalNote(confirmed=false、「家電レンタルサービスで先に試す方法」。題名・見出しにはサービス名を入れない)。
  - /audiobook-barrier-free/ は読者を考えて広告なしのまま。

## 12/23 2回目(19:17)
- 公開(2本。今日の合計4本): /neck-speaker-repair/(12/23の下書き。ソニー・シャープ・パナソニックの修理案内は12/23に照合済み)、/audiobook-car/(警察庁。12/22に照合済み)。広告の方針(12/23本人承認)に合わせ、repair に「買い替えを考えるときは」(Amazon検索)+レンタル案内、car はAudibleのバナーを表示。
- 内部リンク: /neck-speaker-charging/ → repair、/nagara-listening/ → audiobook-car。
- 下書き(新規5本、記事案 12/23 2回目・3回目): onsei-kyozai(文科省)、neck-speaker-at-nsp300bt(取扱説明書。表記は BT300NSP-AT。codec の下書きにリンク)、kikoyell-tv(公式+PHILE WEB。つなぎ方は報道)、neck-speaker-callsign(ソニー公式3ページ)、audible-app-store-price(Audible公式は12/23、App Storeは11/17取得のページしか読めず → **公開前に App Store の表示を開き直す**)。
- 使わなかった記事案: れきおん(下書き rekion と同じ)、Spotify(下書き spotify-audiobook-japan と同じ。確認日だけ12/23に更新)、Audibleのポッドキャスト(今の条件を公式で確かめられず、薄くなる)、テレビの端子で選ぶ(公開中の /neck-speaker-tv/ の「テレビとのつなぎ方」と重なる)、ペースメーカー(公開中の /neck-speaker-where/ に統合 → パナソニック SC-GNW10S の15cm・総務省の指針15cmを追記、更新日とsitemapを12/23に)。
- 検索の改善: なし(次のCSV 1/5ごろ)。

## 12/23 夜の追加作業(22時台、コーディネーター経由)
- 公開済みの見直し(57d6e59、ビルド成功): 「機種を探す」のあるネックスピーカー記事12本の目次に、その節への行を追加。テレビ用の選び方に「迷ったときの目安」(送信機付き/軽さ/連続再生/ブラビアの立体音響)を追加し、更新日とsitemapを12-23に。飛行機の記事と技適の記事に、比較表・一覧への案内を追加。題名・説明文は変えていない。
- 新しい下書き3本(記事案 12/23 4回目から):
  - neck-speaker-400-sp096(サンワ 400-SP096、取扱説明書で確認。2台同時は「本製品2セット」)。広告あり(機種を探す+レンタル案内)。
  - edge-read-aloud(@ITの解説が出典。Microsoft公式は未確認なので、公開前に手順を確かめる)。Audibleバナーあり。
  - roudoku-copyright(著作権の要約。法律に近いので、公開前に本人の確認が要る)。aozora-roudoku(下書き)にリンクしているので、同時か後に公開。
- 記事案のうち「読書の調査62.6%」は下書き audiobook-data と、「補聴器との違い」は下書き neck-speaker-hearing-aid と重なるため、新しく作らなかった。
- 12/23 23時前: roudoku-copyright を直して公開(本人OK)。第38条第1項は公衆送信を含まない(第2条第7項の定義も)と条文で明記、戦時加算(文化庁Q&A 問7〜9)と相互主義を追加、翻訳は二次的著作物(第2条第1項第11号・第28条)と明記。下書きの aozora-roudoku へのリンクは外した。今日の公開は5本目 → 23:17の回は1本まで。audiobook-barrier-free からリンク。
- 本人が決めた公開の決まり(12/23): 法律・規約に触れる記事も、違反する表現でなければ自己判断で公開してよい。迷う一文は削って公開。本人に聞くのは、記事全体の構成に法律・条例・規約の問題がありそうなときと、記事の主旨にあたる部分で判断が要るときだけ。
- 12/23 23時前(コーディネーター経由の点検): ①広告の表示の抜け(本文中の商品名の自動リンクは src/middleware.js で後から付くため、Base.astro の条件では拾えなかった)→ middleware で、<main> の最初の広告リンクより前に「広告」の表示がなければ本文の先頭に足すようにした(新しい記事にも自動で効く)。②/bone-conduction/compare/ の description を表の中身(機種数・比べる項目)から作る形に変更(/bone-conduction/ は変えていない)。③apple-touch-icon.png(180×180、favicon と同じ図柄)を追加し、Base の head に link を1行追加。site-check.mjs の NG は0件。

## 12/23 3回目(23:17)
- Duetの点検文書(3サイト総点検)は、ギアクラブの分がまだ未記入(pending)。次回また見る。
- 公開1本(今日は5本済みのため): neck-speaker-400-sp096。テレビ用の選び方の「迷ったときの目安」から「2人で同時に聴きたい」でリンク。
- 新しい下書き5本: neck-speaker-an-ss3(公式の仕様表+2023年カタログ)、neck-speaker-an-sx8(同。重さ260g/92gの食い違いを明記)、neck-speaker-srs-nb10(2021年カタログ。マルチポイントは multipoint 記事のソニー案内)、alexa-kindle-read-aloud(2018年の報道が出典。公開前にAmazon公式で今の手順を確認)、library-taimen-roudoku(港区の都立中央図書館の案内・神戸市。広告なし)。
- 調べたが使わなかったもの: Audibleのギフト(ヘルプが米国向けの内容で、日本の手順を確かめられない)。
- 記事案の新しい案はなし(12/23 4回目の案は夜の追加作業で処理済み)。タイトル変更なし。

## 12/24 1回目(13:17)
- 点検文書(Duet)のギアクラブの分はまだ未記入。
- /audible-plan/ の「最初の3か月99円」の節(12/23で終了)を、目次・出典とともに削除。更新日とsitemapを12-24に。
- 公開2本: neck-speaker-an-ss3(テレビ用の選び方から「軽さ」でリンク)、library-taimen-roudoku(広告なし。audiobook-barrier-free からリンク)。
- 新しい下書き2本(記事案 12/24 1回目): iphone-books-audiobook(Appleの英語版ガイド。公開前に日本語版でボタン名を直す)、neck-speaker-sanwa-3models(サンワダイレクトの比較表)。
- 下書きの見直し: alexa-kindle-read-aloud に記事案の内容(対象の本、同期、ルビ、英国ヘルプの Kindle Assistive Reader・Alexa+ では不可)を PC Watch と英国ヘルプで確かめて追加。
- 記事案の 400-BTSH017BK は、出典が2020年の報道だけで販売中か確かめられないため使わない。

## 12/24 2回目(19:17)
- 公開2本: neck-speaker-sc-gnw30(パナソニック仕様ページとAV Watchで確認。記事案の「Bluetoothは遅れが出るとパナソニックの発表」は発表文を開けず削除。neck-speaker-game からリンク)、chrome-reading-mode(Google の日本語ヘルプで確認。smartphone-read-aloud からリンク)。
- 新しい下書き7本(記事案 12/24 2回目・3回目): word-read-aloud(英語ヘルプ。公開前に日本語のボタン名を確認)、mac-speak-selection(英語ガイド。同)、neck-speaker-kikoe-zqs30(プレスリリース・報道。販売中か未確認)、neck-speaker-vs-temoto(記事案の「選ぶときの目安」は推測なので、確かめる点の一覧に置き換え)、neck-speaker-recall(消費者庁・NITE。広告なし)、radiko-timefree(報道のみ。公開前にradiko公式で条件を確認)、ai-audiobook(Google Play ヘルプ・TechCrunch)。
- 下書きの出典は記事案の確認に頼っている分がある。公開前に出典を開き直す。

## 12/24 3回目(23:17)
- 点検文書(Duet)のギアクラブの指摘を公式で確認して修正: HT-AN7はマルチポイント対応(ソニー特長ページ)→ neck-speaker-multipoint の表に追加。SUUNTO SONIC(コーデックSBC、5分で約3時間、通常価格22,880円)、WING 2(デュアルデバイス接続あり)、AQUA Light(5分で3時間)を details.json で修正。AeroClip 2(ケース込み52.7g、ケースは防水でない、保証18か月+6か月)を compare-aeroclip と open-ear.json で修正。
- 点検の残り(未確認): Nothing Ear (open)・RB-C10・LinkBuds Clip・EarFun Clip 2 の価格、OpenDots ONE のコーデックと防水、Anker 各機種の保証とワイヤレス充電、Shokz 2機種の保証、AVIOT WB-P1 の価格。次回以降に公式で確認。
- 公開2本: neck-speaker-recall(NITEの件数を資料どおり558件・バッテリー113件2位に直して公開。広告なし。repair からリンク)、ai-audiobook(Google Play ヘルプで確認。google-play-audiobook からリンク)。12/24の公開は6本で上限。
- 新しい下書き3本(記事案 12/24 4回目): windows-narrator(マイクロソフト公式。付録Bは英語版で確認)、acrobat-read-aloud(アドビ英語ページ。日本語のメニュー名は公開前に確認)、neck-speaker-fire-tv-google-tv(Fire TV と Google TV は1本にまとめた。Amazon純正機器の日本語メニューは未確認)。
- 記事案「ネックスピーカーの捨て方」は earphone-battery-safety の「捨てるときの注意」と重なるため使わない。
- 下書きのテストビルドは src/pages/zt-*.astro に写して行う(__t_ は Astro が無視するのでビルドされない)。

## 12/25 1回目(13:17)
- 点検文書(Duet)を確認。新しく「5. ギアクラブの素材」(17機種・記事案10本)があった。OpenSwim と OpenSwim Pro は swim-earphone の下書き、骨伝導+空気伝導の型と OpenComm 2 UC は bone-conduction-headset の下書きと重なるので、新しくは作らない(下書きを公開するときに Duet の値で見直す)。
- 公開2本: windows-narrator(smartphone-read-aloud からリンク)、neck-speaker-fire-tv-google-tv(neck-speaker-tv からリンク)。
- 新しい下書き5本: radiru-kikinogashi(記事案。App Store の NHK の説明。アプリ名は今「NHK ONE らじるらじる」)、apple-watch-audiobook(記事案。Apple 英語ガイド、日本の App Store の Audible は Apple Watch 対応・watchOS 26.0 以降)、neck-speaker-pc-no-sound(記事案。マイクロソフトの日本語ページと Apple の英語ガイド。記事案の「会議アプリの設定」は推測のため削除)、wired-neck-speaker-headset(Duet。SC-GN01 と HS-BC05CBK、公式仕様)、sony-float-run(Duet。ソニー公式。IPX4は製品ページ、急速充電とマルチポイントは記載なし)。
- 見直し: le-audio の下書きに「Windows 11 のパソコンで使うとき」の節を追加(記事案「会議で音が悪くなる」をこちらに統合。マイクロソフト公式2ページ)。下書き全部の eyebrow を英語の表記(AUDIOBOOK・NECK SPEAKER・OPEN-EAR)にそろえた。
- 点検の残り: Nothing Ear (open)・EarFun Clip 2 の価格は公式の販売ページが見つからず、今の注記(報道と販売店)のまま。Anker 各機種の保証、Shokz 2機種の保証、AVIOT WB-P1 は次回。

## 12/25 2回目(19:17)
- 公開2本: radiru-kikinogashi(nagara-listening からリンク)、neck-speaker-pc-no-sound(neck-speaker-meeting からリンク)。12/25の公開は4本。
- 新しい下書き6本(記事案 12/25 2回目・3回目): nhk-gogaku(App Store の NHK の説明。週刊アスキー2020の機能紹介は古いので使わない)、apple-podcasts-listen(Apple 日本語サポートと iOS 26 英語ガイド)、neck-speaker-ipad(Apple 英語ガイド)、neck-speaker-chromebook(Google 英語ヘルプ。記事案の「音の機器は選んでつなぐ前提(推測)」は削除)、neck-speaker-android(Android 英語ヘルプ。出力の切り替えは、ヘルプの説明が Wi-Fi のキャスト機器向けだったため本文に入れず未確認に)、auracast(Bluetooth SIG FAQ と Google ブログ)。
- 使わなかった記事案: 読書バリアフリー法(下書き reading-barrier-free-law と重なる)、KinoDen(公開中の audiobook-library が岐阜県図書館の案内で KinoDen を説明済み)。
- 下書きの公開順の案: auracast は le-audio と同時か後(le-audio → broadcast の順と合わせる)。

## 12/25 3回目(23:17)
- 公開2本: neck-speaker-guide(ネックスピーカーの記事まとめ。点検文書3章「ネックスピーカーの入り口ページがない」から。公開中の20本を4つに分けて並べた。neck-speaker-tv・neck-speaker-vs-open-ear からリンク。**ネックスピーカーの記事を公開したら、このページの一覧にも足す**)、apple-watch-audiobook(audible-plan からリンク)。12/25の公開は6本で上限。
- 見直し: neck-speaker-fire-tv-google-tv に Fire TV の AV同期の調整(Amazon 英語ヘルプ)を追記し、記事案「Fire TV の音ズレ」をここに統合。genres.json の SUUNTO SONIC の参考価格を公式の通常価格22,880円に直した(12/24に details.json だけ直していた)。
- 新しい下書き3本: browser-read-aloud-smartphone(記事案の Android Chrome と iPhone Safari の2本を1本に。Google・Apple の日本語ヘルプ)、neck-speaker-apple-tv(記事案。Apple 日本語ガイドと英語サポート)、compare-nwm(Duet 5章。nwm 公式3ページ。価格はセール価格の表示のみ)。
- 点検文書3章のうち使わなかったもの: メガネとの併用(how-to-choose・open-ear-shapes に記述があり、公式の情報は Shokz の英語ブログ1本だけで薄い)、音漏れの専用ページ(公式の数値がなく demerits と重なる)、聴く読書の全サービス比較(各社の料金を公式で確かめ直す必要があり、次回以降)。
- 下書きは12/28夜の回までの公開に足りる(残り50本以上)。

## 12/26 1回目(13:17)
- 点検文書10章・13章の直す所を公式で確かめて修正: OpenRun Air 2・OpenSwim Pro・OpenComm 2 UC・SUUNTO 4機種の保証(details.json)、OpenComm 2 UC の在庫表示(USB-Cは売り切れ)、RB-C10 の防滴IPX4相当とコーデックSBC/AAC、OpenFit Pro の24ヶ月保証、Nothing Ear (open) の価格を19,800円(報道。公式の価格ページは見つからず)、open-ear の表の見出し「定価」→「価格の目安」、compare-aeroclip(10分で3時間はAeroClip 2だけ。保証18ヶ月+6ヶ月を両方に)、radiru-kikinogashi(MYらじるの変更は6.1.0、2024/01/09)、neck-speaker-400-sp096(サンワダイレクトで「廃止完売」)、airplane-earphone(ANAも1/1から100Wh。国交省の案内)。
- 点検の残り: AVIOT WB-P1 は listPrice に公式15,950円が入っていて、一覧の表示は販売店の参考価格(表示の部品を変える必要があるので保留)。EarFun Clip 2 は listPrice 9,990円と referencePrice 10,990円(販売店)で、表示は販売店の値。earphone-battery-safety には Wh の記載がなく直す所なし。Audible の4か月99円(1/4まで)は未反映。
- 公開2本: nhk-gogaku(radiru-kikinogashi からリンク)、wired-neck-speaker-headset(neck-speaker-meeting と neck-speaker-guide からリンク)。12/26の公開は2本。
- 新しい下書き5本(点検文書8章): neck-speaker-switch(任天堂の豪州・米国・台湾のサポート。日本語の項目名は未確認)、neck-speaker-one-side(マイクロソフト日本語。Mac・スマホは未確認のため入れていない)、tv-kaisetsu-housou(総務省の指針と実績、シャープの説明書。広告なし)、gemini-notebook-audio(NotebookLM は2026/7に Gemini Notebook に改名。Google 日本語ヘルプ)、flier-audio(flier 公式。音声がどのプランかは未確認)。
- 8章で使わなかった案: Read & Listen(日本の作品が対象か確認できず)、Siri で Audible(日本のヘルプが開けない)、iPhone の拡大鏡の読み上げ(予告だけ)、Meta Quest(英語のみで機種の記載なし。次回以降)、Windows 11とMacにつなぐ(pc-no-sound・pairing と重なる)。

## 12/26 2回目(19:17)
- 点検文書は前回から変更なし(rev 28)。記事案の文書に12/26の3回分(14案)が増えていた。
- 公開2本: neck-speaker-codec(le-audio の前に公開。neck-speaker-guide・neck-speaker-latency からリンク)、apple-podcasts-listen(nhk-gogaku からリンク)。12/26の公開は4本。
- 新しい下書き5本(記事案 12/26): onsei-code(兵庫県・App Store。広告なし)、neck-speaker-volume(AOSP・ソニー・シャープ。開発者向けオプションの出し方は書かない)、neck-speaker-battery-check(ソニー・シャープの説明書・Apple。記事案の「AN-SS3も声で残量を知らせる」は説明書で確かめられず削除)、audible-clip(Audible カナダ版ヘルプ。日本語のメニュー名は未確認)、bluetooth-range(サンワサプライ・NTT東日本・ソニー)。
- 記事案の「NotebookLM の音声解説」は 12/26 1回目の gemini-notebook-audio と同じなので新しく作らない。「Bluetooth のコーデック」は今回公開した neck-speaker-codec と重なるので見送り。
- 記事案の残り(次回): 日常生活用具の給付、Audible のダウンロード削除、車で Audible(audiobook-car と重なるか確認)、Spotify のポッドキャスト、Echo で Audible(alexa-kindle-read-aloud と重なるか確認)、Bluetooth 5.x、プロファイル。

## 12/26 3回目(23:17)
- 点検文書は変更なし(rev 28)。記事案の文書に「12/26 4回目」(3案)が増えていた。
- 公開2本: le-audio(neck-speaker-guide・neck-speaker-codec からリンク)、browser-read-aloud-smartphone(smartphone-read-aloud からリンク)。12/26の公開は6本で上限。次は auracast(le-audio の後)を公開できる。
- 見直し: audiobook-car に「Audibleを車で聴くつなぎ方とカーモード」を追記(記事案「車で Audible」を、新しいページにせずここへ統合。Audible カナダ版ヘルプ)。
- 新しい下書き4本: podcast-spotify-youtube-music(記事案の Spotify と YouTube Music の2案を1本に)、neck-speaker-share-two(記事案の iPhone「オーディオを共有」と Windows「Shared audio」の2案を1本に。記事案の「他社製は使えないと考えられる(推測)」は書かない)、bluetooth-profile(記事案のプロファイルと Bluetooth 5.x を1本に。5.x の Core 6.0 の機能などは薄いので入れない)、nichijo-seikatsu-yougu(江戸川区・兵庫県。広告なし)。
- 下書きどうしのリンク: bluetooth-profile → bluetooth-range、nichijo-seikatsu-yougu → onsei-code・audiobook-daisy。リンク先を先か同時に公開する。
- 見送り: Echo で Audible(2018年の報道だけで、公式ヘルプを開けない)、Audible のダウンロード削除(米国版ヘルプの本文が読めない)。下書きが4本なのは、残りの記事案を2本ずつ1本にまとめたため(重なる薄いページを避けた)。

## 12/27 1回目(13:17)
- 点検文書は変更なし(rev 28)。記事案の文書に「12/27 1回目」(3案)が増えていた。
- 公開2本: auracast(le-audio・neck-speaker-guide からリンク)、onsei-code(audiobook-barrier-free からリンク。広告なし)。
- 新しい下書き2本(記事案): audible-gift(Audible.co.jp の利用条件)、neck-speaker-auto-off(ソニー・シャープの説明書、パナソニックのよくある質問。neck-speaker-battery-check の下書きにリンク → 同時か後に公開)。
- 見送り: Read & Listen(12/26にも見送り。ヘルプは英語で、日本で使えるかが書かれていない。記事の主旨にあたるため書けない)。
- 下書きの見直し: audiobook-daisy を横浜市立図書館のページ(2024-10-24更新)で確かめ直し、内容は一致。公開できる。nichijo-seikatsu-yougu は onsei-code が公開されたので、audiobook-daisy と同時か後に公開できる。
- 下書きが2本だけなのは、記事案が3案で、そのうち1案が日本での可否を確かめられないため。ほかの新しいネタは、公式で確かめられ、これまでの下書き(60本以上)と重ならないものが見つからなかった。

## 12/27 2回目(19:17)
- 点検文書は変更なし。記事案の文書に「12/27 2回目」(5案)と「3回目」(3案)が増えていた。
- 公開2本: audiobook-daisy(audiobook-barrier-free からリンク。広告なし)、neck-speaker-battery-check(neck-speaker-guide・neck-speaker-charging からリンク)。次は neck-speaker-auto-off(battery-check にリンク)と nichijo-seikatsu-yougu(daisy・onsei-code にリンク)を公開できる。
- 新しい下書き4本(記事案): voicy(App Store・Voicy のプレスリリース)、amazon-music-audible(AV Watch の報道2本。英国ヘルプの「選び直せる日」は日本の案内でないので書かない)、neck-speaker-clear-voice(パナソニック・シャープの公式、きこエールと木聲は既存の下書きの出典。neck-speaker-hearing-aid の下書きにリンク → 同時か後に公開)、neck-speaker-skin(シャープ・パナソニックの説明書。安全の記事なので広告なし)。
- 見直し: 下書き podcast-spotify-youtube-music に Amazon Music の節を追加(記事案「Amazon Music でポッドキャスト」を統合。BCN+R・AV Watch。米国ヘルプの再生速度は日本で確かめられないので書かない)。タイトルに Amazon Music を足した(下書きなので比較対象なし)。
- 見送り: Audible のキッズプロフィール(日本で使えるか確かめられない。記事案にも「確かめられない場合は公開しない」とある)、Kindle の VoiceView(米国のヘルプだけで、日本の端末で使えるかが主旨にあたるため)、JVC SP-A7WT(機種ページはチャット側の担当。今の販売状況も不明)。

## 12/27 3回目(23:17)
- 点検文書は変更なし。記事案の文書に「12/27 4回目」(4案)が増えていた。
- 公開2本: neck-speaker-auto-off(neck-speaker-guide・neck-speaker-battery-check からリンク)、nichijo-seikatsu-yougu(onsei-code からリンク。広告なし)。12/27の公開は6本で上限。
- 見直し: smartphone-read-aloud に「Android:読み上げモードアプリ」の節を追加(記事案「Android のリーディングモード」を新しいページにせず統合。日本語のヘルプはあるが、日本語の文章を読めるかは未確認と書いた)。
- 新しい下書き2本(記事案): audiobook-comprehension(SAGE Open 2016・Frontiers 2013 の要旨。audible-clip の下書きにリンク)、neck-speaker-temperature(ソニー・シャープの説明書。neck-speaker-care の下書きにリンク)。リンク先の下書きを先か同時に公開する。
- 見送り: ネックスピーカーの音漏れ(公開中の neck-speaker-vs-open-ear に「周りの人にも聞こえる」と同じ内容がある)。

## 12/28 1回目(13:17)
- 点検文書は変更なし(rev 28)。記事案に「12/28 1回目」(4案)が増えていた。
- 公開2本: bluetooth-range・bluetooth-profile(同時公開。neck-speaker-guide・neck-speaker-codec・neck-speaker-noise からリンク)。
- 新しい下書き2本(記事案): audible-language-learning(英語と他言語の2案を1本に統合。Audibleの各ページとケンブリッジのCEFRページを開いて確認。独12冊すべて対象、中6冊中5冊、仏14冊中9冊)、neck-speaker-yupack(日本郵便のページとPDF。保存コピーのため本文に注記)。
- 見送り: PSEマークの案。記事の主旨「ネックスピーカー本体がPSEの対象か」が経済産業省の資料で確かめられない(案にも推測の一文があった)。
- 下書きが2本なのは、新しい記事案が4案で、うち2案を統合、1案を見送ったため。

## 12/28 外部リンクの別タブ点検(本人の指摘、コーディネーター経由)
- ビルド結果の全ページを調べ、別タブにならない外部リンクは2ページ17件(what-is-bone-conduction の出典3件、/bone-conduction/compare/ の出典14件=[genre]/compare/index.astro)。両方を直した。下書きに漏れはなし。
- 再発防止: src/middleware.js の externalBlank() が、ビルド時に全ページの外部リンク(gearkurabe.com 以外の http(s)://・//)に target="_blank" と rel="noopener" を付ける。書き忘れても別タブになる。

## 12/28 広告の表示の文字の大きさ(コーディネーター依頼、ブックライブの提携条件)
- 広告の表示(PRの札、「このページには広告(アフィリエイトリンク)が含まれます」、ボタン・表の近くの「広告(アフィリエイトリンク)です」、Audible・Amazonの参加者表記、フッターの広告の説明)に専用クラス ad-label を付け、Base.astro で font-size:1rem(本文と同じ)にした。PRの札(.ad-pr)も1rem。
- 下書きと gen.py、middleware の自動の表示にも ad-label を付けた。新しい記事の広告の表示にも必ず class="ad-label" を付ける。
- 確認: ad-label-size.cjs で広告の表示の小さい文字は0件(残りは出典の題名の「PR TIMES」など広告でない行)。スマホ幅375pxで横にはみ出しなし。

## 12/28 3回目(23:17)
- 点検文書が rev 32 に更新(15章 新しい記事案 ギアクラブ20本、点検の指摘4件)。記事案の文書に「12/28 4回目」(4案)。
- 点検の指摘を直した: nhk-gogaku の audiobook.jp の節は、特設ページの商品が2020・2021年度版だけで古いため削除(19:17の回で足したもの)。「NHKラジオ第2」は公式どうしで表記が分かれるため波の名前を外し、未確認に理由を書いた。neck-speaker-codec に AN-SS3(SBC・AAC・LC3、Bluetooth 5.3。取扱説明書26ページ)を追加し、未確認の行を削除。an-ss3 のページは元から正しかった。
- 公開2本: neck-speaker-care・neck-speaker-temperature(neck-speaker-guide・neck-speaker-charging・care からリンク)。12/28の公開は6本で上限。
- 新しい下書き4本: neck-speaker-phone(記事案「電話に出る」+15章#1 通話オーディオルーティング)、tokutei-rokuonbutsu(15章#11。広告なし)、windows-spatial-sound(15章#8)、youtube-background-listen(15章#17)。
- 記事案のflierは下書き flier-audio と重なる(公式で料金と7日間無料の条件が同じことを確認)。Audible オーディオファーストは報道だけで公式未確認、iPhone のモノラルは日本語のメニュー表記が未確認で、どちらも次回以降。
- 15章の残り(#2〜7、#9〜10、#12〜16、#18〜20)は次の回から使う。#16(著作権法37条)は roudoku-copyright と重なるか確かめてから。

## 12/28 文字の大きさの見直し(本人がマンガドコロで出した指摘を、ギアクラブにも反映)
- 読ませる文字は本文と同じ大きさ、免責は控えめ、の考え方。記事の要点などの囲み .note を 0.9rem → 1rem(本文と同じ)。レンタルの案内(.rental-note)は共通部品なので 0.9rem のまま。
- 免責・補足(.meta の更新日、画像のクレジット、出典の一覧)は小さいまま。広告の表示(ad-label)は提携先の条件があるので 1rem のまま。

## 12/29 文字サイズの共通ルールを既存ページに適用(本人、new-site-launch.md 333行)
- 注意書き(出典・確認日・免責・計算の前提): .meta と .sources を 0.78rem のグレーに。
- 読ませる文字を本文と同じ大きさに: 一覧のカードの説明(t.blurb・f.lead → .lead-text)、アイコンカードの説明と「対処」、場面カードの説明、ピックアップの一言、聴く読書の案内バナー、運営者の体験の囲み(5ページ)、関連記事への誘導(CrossLink)、記事内の機種の「スペックと特徴を見る」、棒グラフの機種名と値、スペックの札、方式の図の段、機種の絞り込み。
- 読む人が損をする条件を注意書きから本文へ: 機内でのスマホの扱い(airplane-earphone)、MP3を自分で入れる必要(骨伝導の一覧)、LDACはiOSで使えない(compare-aeroclip・compare-aerofit)、事業者は産業廃棄物(earphone-battery-safety)。
- そのまま: 広告の表示(提携条件で1rem)、ボタン・レンタルの案内・ヘッダー(共通部品)、札やバッジ。

## 12/29 1回目(13:17)
- 点検文書は rev 32 のまま。記事案に「12/29 1回目」(5案)。
- 公開2本: audible-language-learning(audible-plan・nhk-gogaku からリンク)、neck-speaker-yupack(neck-speaker-guide・neck-speaker-charging からリンク)。
- 見直し4ページ(点検文書15章の案を既存ページに統合): google-play-audiobook にファミリー ライブラリ(#13。未確認の行を解消)、audiobook-barrier-free に国会図書館の全文テキストデータ(#15)、ear-volume に iPhone の「ヘッドフォンの安全性」(#5)、apple-podcasts-listen にサブスクリプション(#20)。
- 新しい下書き4本: neck-speaker-voice-assistant(記事案)、neck-speaker-an-sc1(記事案)、am-radio-kyushi(15章#18、広告なし)、google-nest-listen(15章#2+#19)。voice-assistant は an-sc1・neck-speaker-phone の下書きにリンク → 3本は同時か順に公開。
- 見送り: 記事案の Audible 3本(端末から削除、リスト、ライブラリに作品がない)。日本版ヘルプの本文を読めず、海外版だけでは日本のメニュー名を確かめられない(これまでと同じ判断)。

## 12/30 振り替え(12/29 19:17・23:17 の回が止まったため、12/30 朝に1回分)
- 点検文書は rev 32 のまま。記事案に「12/29 2回目」「3回目」(10案)。
- 公開2本: librivox(既存の下書きを作品数と入手方法で更新。audible-language-learning・audiobook-mp3-cd からリンク)、neck-speaker-volume(既存の下書きにパソコン・テレビ・iPhone の確認を追記。neck-speaker-guide・pc-no-sound・ear-volume・battery-check からリンク)。
- 見直し: neck-speaker-battery-check に音声ガイダンスの一覧と AN-SX8 の案内の切り方(記事案「音声ガイダンス」は薄いので節として統合)。
- 新しい下書き4本: neck-speaker-tv-bluetooth(記事案 BRAVIA+AQUOS・ビエラを統合)、neck-speaker-sound-mode(記事案)、roudoku-cd-import(記事案 Windows+Mac を統合。iPhone へ入れる案は英語版しか読めず、項目名を確かめられないため未確認に)、chromebook-read-aloud(15章#12)。
- 記事案の iPhone のブック・LibriVox・音が小さい は、既存の下書き iphone-books-audiobook・librivox・neck-speaker-volume と重なる → 既存に統合。
- 記事案の iPhone の項目名は「大きな音を抑える」とあったが、日本語版では本体スピーカーの設定。ヘッドホンは「大きな音量を低減」(ear-volume で確認済み)で書いた。
- 15章#7 バックグラウンドサウンドは Apple の日本語ページが検索で見つからず保留。

## 12/30 1回目(13:17)
- 点検文書は rev 34(17・18章を追加。ギアクラブの分は別の文書「3サイト 改善案・点検・新しいデータ(12/29調査)」https://claude.ai/artifact/4SKvCxSJRtGRqEqZdpM59R の依頼1・2・5・11)。
- 依頼11(機種ページの照合)のうち急ぎ度「高」「中」を公式で確かめて直した: OpenComm2 UC(USB-A・USB-Cとも売り切れ表示なし、「日本の公式ページは確認できていません」を削除、仕様の出典を日本公式に)、AVIOT WB-P1(価格を公式15,950円に)、EarFun Clip 2(価格を公式9,990円にそろえ、ケースは防水でない・保証18+6か月)、Nothing Ear (open)(ケースもIP54、10分で10時間、公式価格)、OpenDots ONE(SBC・AAC、Bluetooth 5.4、ケースは防水なし、保証24か月)、RB-C10(オープン価格と書き添え)。WB-E1M の重さを公式の約35.5g(ブームマイク同梱)に直し、commute・exercise の表も修正。
- 依頼11の残り(急ぎ度「低」: Anker 4機種の保証、OpenDots Air・OpenFit Air 2 の保証、OpenDots 2 のマイク数、AN-SS3 の色ごとの販売状況、SC-GNW10/10S の型番、Bose の価格)は次の回以降。
- 公開2本: tokutei-rokuonbutsu(audiobook-barrier-free・audiobook-daisy からリンク)、neck-speaker-switch(記事案「Switch 2」は既存の下書きと重なるので統合。neck-speaker-guide・neck-speaker-game からリンク)。
- 見直し: audiobook-jp-plan に App Store のアプリ内課金の表示(記事案「Webとアプリで値段が違う?」は薄いので節として統合)。
- 新しい下書き2本: neck-speaker-ps5(記事案。neck-speaker-tv-bluetooth の下書きにリンク → 同時か後に公開)、compare-aviot(依頼5の記事案#5)。
- 見送り: 記事案の Mac(日本語版の Apple・ソニーのページが見つからず項目名を確かめられない)、Audible のダウンロード設定(カナダ版の英語ヘルプしかない。これまでと同じ判断)。
- 依頼5の記事案30本(機種の比較・聴く読書の料金など)は次の回から使う。

## 12/30 追加の回(Pro。本人の依頼でこの1回だけ)
- 機種データ: Anker 4機種の保証(18か月+会員で6か月)、C50i・AeroClipはワイヤレス充電非対応、AeroClipの充電時間(公式)と非公式の「10分で3時間」を削除、OpenDots Air・OpenFit Air 2の保証24か月、OpenDots 2のマイク構成。HACRAY の公式ページ(hacray.com/hr62019/、/p30/)が見つかったので、Orca 13,500円・SeaHorse 2 13,980円(税込)と出典を公式に。保証期間は公式に記載なし。
- 下書き(点検文書の依頼5の記事案から): compare-suunto(#2。WINGは掲載なしで外した)、compare-hacray(#4。compare-suunto にリンク → 同時か後に公開)、compare-shokz-air(#17)、compare-nb10-ss3(#15。srs-nb10 の下書きとは別。NB10の無償交換ページにリンク)、audiobook-tanpin(#20+#29)。
- #1(OpenRun 3機種)は既存の下書き compare-openrun と同じなので作らず。#3(水泳の比較)は下書き swim-earphone と重なる。#18 チケットプランは月額が公式で読めず保留。#19 支払い方法は公式どうしで食い違い(デビット)、保留。

### 検索の見直し(12/30。Search Console 12/1〜12/28のCSVを受けて。1〜2週間は同じページのタイトルを変え直さない)
| ページ | 変更前 | 変更後 | 中身の変更 |
|---|---|---|---|
| /bone-conduction/shokz-openmove/(100回・11.4位。「shokz openmove」66回・11.0位・クリック0) | Shokz OpenMoveのスペック\|価格・重さ29g・防水IP55・再生6時間 | Shokz OpenMoveの価格とスペック\|OpenRunとの違いと向く人 | 「OpenRunとの違い」の表、色ごとの販売状況(12/30公式)、待機10日・充電時間の表示の食い違い、つながらないとき・手入れへのリンク。commute・exercise・online-meeting・types・demerits・connection-trouble からリンク。[id].astro に details の sections(任意の節)を追加 |
| /connection-trouble/(138回・8.9位) | (タイトルは変えず) | 説明文・見出しの導入を変更 | 症状ごとの対処の表(切れる・片耳・音が出ない・2台目・アプリ)、マルチポイントの手順(OpenRun/Pro FAQ)、ネックスピーカーのペアリングへのリンク。更新日12/30 |
| /airplane-earphone/(6.2位。「骨伝導イヤホン 飛行機」7回) | 飛行機の中で骨伝導・オープンイヤーのイヤホンは使える?\|国交省・JALの案内とモバイルバッテリーの新ルール | 骨伝導イヤホンは飛行機で使える?機内の決まりとモバイルバッテリーの新ルール\|国交省・JALの案内 | なし |
| /neck-speaker-pairing/(9.0位。「srs nb10 ペアリング」「an-ss3 ペアリング」) | ネックスピーカーのペアリングと初期化の方法\|SRS-NB10・AN-SS3の手順を説明書で確かめる | SRS-NB10・AN-SS3のペアリングと初期化\|ネックスピーカーがつながらないときの手順 | なし |
| /types/(8.3位) | 骨伝導イヤホンの形の違い\|… | 骨伝導イヤホンの種類と形の違い\|… | なし |
| /compare-aeroclip/(8.3位。「aeroclip vs aeroclip 2」9位) | AeroClipとAeroClip 2の違い\|… | Anker AeroClipとAeroClip 2の違い\|… | なし |
- /care/(7.4位)は検索語がCSVに出ておらず、12/16にタイトルを変えたばかりなので変えず。demerits(30.7位)も今回は変えず。

## 12/30 19:17の回
- 公開: compare-suunto・compare-hacray(どちらも12/30に公式で確認。この日の公開は6本で上限)。waterproof・exercise からリンク。
- 下書き(依頼5の記事案): compare-openrun-pro2-wing2(#16。compare-suunto にリンク)、audible-no-membership(#23。audiobook-tanpin にリンク → 同時か後に公開)、compare-ht-an7-nb10(#9。ソニー比較表)、compare-freeclip2-freearc(#8。価格は公式に記載なしで載せず)、neck-speaker-audiobook(#27)。
- 見送り: #14(下書き bone-conduction-headset と同じ)、#12(メガネ・ミニサイズ。FAQの記載が少なく薄い)、#30(出典が10月の保存コピーのみ)。

## 12/30 23:17の回(公開なし。12/30は6本で上限)
- 下書き(依頼5の記事案): openswim-pro-music(#10+#26)、compare-earcuff-3(#11)、openrun-charging(#13。充電器の出力の数字はFAQの表記が不自然なので載せず)、audiobook-jp-business(#22)、google-play-audiobook-trouble(#24。audiobook-tanpin にリンク → 同時か後に公開)。
- 点検の依頼2(リンク不足): 33ページに「あわせて読みたい」を追加(孤立に近いページ・逆向きのリンクがない組)。/guide/ に /products/ へのリンク。機種ページ([id].astro 2つ)に「この機種の比較記事」(articles.json の製品の比較で products か alsoFor に機種が入っているもの。compare-shokz-hook-clip に alsoFor 6機種)。ネックスピーカーの記事の関連記事を、ほかのネックスピーカーの記事4本と「記事まとめ」へのリンクに(ArticleExtras.astro)。
- 依頼2の残り: ヘッダー・フッターに /neck-speaker-guide/ と /audible/ を足す案(共通部品なので変えず)、/guide/ の見出しにネックスピーカーを分ける案、earfun-clip-2 の /open-exercise/ は実在のリンクを確認していない。

## 12/31 13:17の回
- フッターに「ネックスピーカーの記事まとめ」(/neck-speaker-guide/)と「聴く読書(Audible)」(/audible/)を追加(点検の依頼2、コーディネーター経由で本人の包括の指示)。ヘッダーはスマホで窮屈になるため変えず。
- 公開: audiobook-tanpin・audible-no-membership(12/30に公式で確認)。audible・audible-plan・google-play-audiobook・audiobook-jp-plan からリンク。
- 下書き(依頼5): compare-bose-open(#7)、listen-subscription-price(#25。audiobook-tanpin にリンク)、audiobook-jp-speedlearning(#28。767円と年割833円の関係は未確認と明記)、audiobook-earphone(#21。compare-earcuff-3 にリンク → 同時か後)、sleep-earphone-audiobook(#30。compare-earcuff-3 にリンク)。
- 依頼5の30本は、#6(compare-openfit と重なる)・#12(薄い)・#14(bone-conduction-headset と重なる)・#18・#19(公式が不明・食い違い)以外は下書き化か公開済み。
- radiko-timefree の下書きの料金は報道が出典。公式(radiko.jp/premium):エリアフリー385円・タイムフリー30 480円・ダブル865円(税込)。公開前に公式へ差し替え。

## 12/31 19:17の回
- 公開: compare-earcuff-3・compare-nb10-ss3(12/30に公式で確認)。neck-speaker-guide・neck-speaker-an-ss3・neck-speaker-meeting・open-ear-shapes・compare-aeroclip からリンク。12/31の公開は4本。
- 下書き(記事案 rev 79〜84 の12/30〜12/31の案): neck-speaker-warranty(AN-SX8の説明書だけで確認。neck-speaker-disposal にリンク)、neck-speaker-disposal(シャープ説明書・ソニー・政府広報)、neck-speaker-apple-watch(Apple Watch ユーザガイド)、koe-no-kouhou(名古屋市・広島市。広告なし)。
- 見直し: 下書き radiko-timefree の料金を公式(radiko.jp/premium)に差し替え。
- 記事案の見送り: Safari「ページを聞く」(日本語の項目名を確かめられない)、子ども・家族(audiobook.jpの規約とAudibleの日本のヘルプを開けない)、付属品の買い方(メーカーの部品ページを開けない)、明日への声(vol.112の中身が読めず薄い)。Wear OS・百人一首・支払い方法・かけ方・AT-NSP700TV・Meta Quest・Steam Deck・Xbox・ギフトコードは未着手(次の回)。

## 12/31 23:17の回
- 公開: neck-speaker-warranty・neck-speaker-disposal(12/31は6本で上限)。neck-speaker-guide(#safe)・neck-speaker-repair・earphone-battery-safety・neck-speaker-battery-check・neck-speaker-charging からリンク。
- 見直し: disposal に パナソニック SC-GNW10S の説明書を追加。パナソニックは「捨てるときは電池を取り出す(詳細編で方法を確認)」「捨てる前・譲る前に工場出荷設定に戻す」で、シャープ・ソニー(電池は外さない)と違う。タイトルを「内蔵電池の扱いはメーカーで違う」に直した(公開前なので変更前後の比較は不要)。
- 下書き(記事案の残り): neck-speaker-at-nsp700tv(説明書+PHILE WEB。neck-speaker-wear にリンク → 同時か後に公開)、neck-speaker-wear(AT-NSP300BT・700TV・SC-GNW30 の説明書)、neck-speaker-quest(Meta 英語ヘルプ。有線端子は本文を読めず未確認)、hyakunin-isshu-yomiage(App Store 3アプリ)、audiobook-jp-giftcode(ペイメントナビ 2025-11-06。公式の入れ方・有効期限は未確認)。
- 記事案の見送り: Wear OS(日本で使えるか確かめられない。日本のニュースルームは転送で読めない)、Xbox(マイクロソフト公式の明記がなく、出典が2020年の報道だけ)、支払い方法(日本の Audible ヘルプと audiobook.jp の支払いのヘルプを開けない。audiobook-jp-plan に一部あり)、Steam Deck(Valve 公式を読めない)。

## 1/1 13:17の回
- 公開: google-play-audiobook-trouble・neck-speaker-apple-watch(更新日 2027-01-01)。google-play-audiobook・apple-watch-audiobook・neck-speaker-pairing・neck-speaker-guide(#connect)からリンク。1/1は2本。
- 見直し: wired-neck-speaker-headset に SC-GN01 の発売日(2021-10-22)・サウンドモード・USB3.x・再生デバイス名・有機ELモデル非対応・USB給電を追加(パナソニックの発表と特長ページ)。記事案 SC-GN01 は既存ページと重なるため、新しいページにせずここに統合。audiobook-jp-plan にダイナースクラブの60日無料を1行追加。
- 下書き: audiobook-jp-diners(ダイナースクラブ公式・PR TIMES)。
- 新しい記事案は Duet の 1/1 1回目の2本だけ(ギアクラブの記事案40本は点検文書にまだ入っていない)。SRS-NS7 は生産完了で見送り。

## 1/1 19:17の回
- 公開: neck-speaker-at-nsp700tv・neck-speaker-wear(更新日 2027-01-01)。neck-speaker-guide(#models・#safe)・neck-speaker-tv(選び方の箇条)・neck-speaker-care からリンク。1/1は4本。
- 見直し: neck-speaker-discontinued にエレコム SP-TVWN01(公式で「販売終了」)を追加。記事案の SP-TVWN01 は販売終了のため単独のページにせずここへ。
- 下書き(Duet 1/1 2回目・3回目の案): audible-kdrama(公募ガイド・アニメ!アニメ!・ASCII)、mimi-no-toshokan(PR TIMES 5/15・リセマム 12/22。広告なし)。
- 見送り: Bose SoundWear Companion(2018年の報道だけで、Bose公式のページと今の販売状況を確かめられない)。

## 1/1 23:17の回
- 公開: audiobook-jp-diners(19:17の回に公式で確認済み)、audible-year-story(Duet 1/1 4回目の案。ケータイ Watch・Android Authority で確認して、年始の話題なので下書きを経ずに公開)。audible-plan・audiobook-jp-plan・audiobook-jp-cancel からリンク。1/1は6本で上限。
- 記事案の 400-SP096 は公開済みの neck-speaker-400-sp096 と同じ(数字も一致)ので使わない。
- 1/4 9:00〜1/6 8:00 は新しい下書きを作らず、公開待ちの下書きからの公開と点検だけ(コーディネーター経由のProの節約)。

## 1/2 13:17の回
- 点検の直す所(Duet 1/1 タブ「追加調査(3〜6)」): neck-speaker-yupack(旧様式のリチウム電池マークの期限切れ → 新様式の記入事項に書き換え、日本郵便PDFで確認)、google-play-audiobook-trouble(3〜5台は「書籍」の目安で出版社で違う、と直す)、audiobook-jp-plan(ダイナースの開始日の出典をオトバンクの発表に、PR TIMESを出典に追加)。
- 公開: audible-kdrama・neck-speaker-quest(更新日 2027-01-02)。audible-plan・neck-speaker-game・neck-speaker-latency・neck-speaker-guide からリンク。
- 下書き(Duet 記事案40本から): neck-speaker-projector(N2、エプソン説明書。外への出力の仕様は未確認点に)、neck-speaker-usb-bluetooth(N9、エレコム)、audee-end(A1)、audiobook-jp-pc(A2)、dokusho-kansoubun-audiobook(A9、広告なし)。
- 記事案40本の表は点検文書のタブ「1/1 追加調査(3〜6)」(node 9b0e8a84-1d76、行 .23499〜.44576)。既存の下書きと重なるもの: A3(acrobat-read-aloud)、A4(word-read-aloud)、A13(mac-speak-selection)、N3(neck-speaker-vs-temoto)、N6(neck-speaker-tv-bluetooth)、N12(neck-speaker-ps5)。1/4 9:00〜1/6 8:00 は下書きを作らない。

## 1/2 19:17の回
- 点検の直す所(Duet 1/2 タブ「追加調査(次の5件)」の3章): Bose 2機種の参考価格を公式の「特別価格」(24,970円・33,600円、通常価格の表示なし)に、本文を「発売時の価格+今の特別価格」に。listPrice(発売時の価格)は価格帯の分け方に使うので変えず、注記だけ。HACRAY Orca 13,500円・SeaHorse 2 13,980円・OpenSwim Pro 32,880円を公式の値に、SUUNTO SONIC は通常22,880円(この日はセール16,980円)に。400-SP096(直販は廃止完売)を neck-speaker-tv・neck-speaker-guide・neck-speaker-discontinued に反映。AN-SS3 に色ごとの販売状況(ブルー生産完了・ピンク在庫僅少)。
- 見送り: C50i の出典をAnker公式に替える件(公式の比較表はC50iのコーデックが「-」で、公式の記載を確認できず)。HUAWEI FreeArc・FreeClip 2 の表とカードの値の違いは、表=発売時の価格、カード=販売店の値の設計どおりで、公式の価格は読めず変更なし。RB-C10 の「予定」の書き方は公式の今の表示を読めず保留。
- 公開: neck-speaker-broadcast・neck-speaker-share-two(互いにリンク、neck-speaker-tv・guide から)。
- 下書き(記事案40本から): golf-earphone-rule(E4)、aftershokz-shokz(E5)、neck-speaker-av-amp(N8、neck-speaker-projector にリンク → 同時か後に公開)、gogaku-app-booco-abceed(A7+A10)、outlook-read-aloud(A5)。E6(Shokz の修理・電池)は warranty-fake に節を足す形が良い(未着手)。
