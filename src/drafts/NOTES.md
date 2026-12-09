# 下書きの公開メモ

## open-ear-vs-bone-conduction.astro
公開時にやること: sitemap追加、関連記事から内部リンク、更新日の確認

## open-ear-shapes.astro(12/9公開済み。src/pages/ へ移動、sitemap・内部リンク追加)
- 内容: オープンイヤーの耳かけ型とイヤーカフ型の違い。数値は open-ear.json から自動生成(手書きの数値なし)。
- 公開時にやること: ①src/pages/ へ移動 ②public/sitemap.xml にURL追加(/open-ear-shapes/)→ `python3 scripts/sitemap_lastmod.py` ③/open-ear/ と /open-ear-vs-bone-conduction/ から内部リンク ④公開後、ブラウザで表示確認(この環境ではビルドできないため、表の自動生成部分は特に) ⑤Search Consoleで登録リクエスト(フルURLで依頼)。
- 公開前の確認: Boseの形の記述(現行Sport Openはcuffed band、旧モデルはearhook)は、公式ページ(英語版)と報道で確認済み。日本のBose公式ページでの形の明記は未確認。

## open-ear-exercise.astro(12/9作成、未公開)
- 内容: 運動で使うオープンイヤーの選び方(防水・重さ・連続再生・安定感)。表と「最長・最軽量・最高等級」の文は open-ear.json から自動生成。
- 公開順: **open-ear-shapes を先に公開**(この記事から /open-ear-shapes/ にリンクしているため)。
- 公開時にやること: open-ear-shapes と同じ(src/pages/ へ移動、sitemap追加+lastmod、/open-ear/ と /exercise/ から内部リンク、表示確認、登録リクエストはフルURLで依頼)。
- 公開前の確認: 「片耳5〜12g台が中心」は現データの範囲(5.5〜12.3g)。機種を追加したら見直す。

## open-ear-model.astro(12/9作成、未公開)— オープンイヤーの個別機種ページの型
- 公開時: src/pages/open-ear/[id].astro として置く(importのパスは、その置き場所に合わせてある)。/open-ear/<id>/ のURLになる。
- **p.detail(open-ear.json の各機種に追加)がある機種だけ、ページを作る**。確認できた情報が少ない機種は、薄いページにしない。detail の項目: summary / features(公式で確認できたこと) / forWhom(運営者の見立て) / cautions / sources(label・url・note) / checkedAt。
- いま detail があるのは: OpenFit 2+、LinkBuds Clip、Bose Ultra Open 第2世代、Anker AeroClip 2、OpenFit Pro、OpenDots 2、Bose Sport Open の7機種。次の候補: Anker AeroFit 2 Pro、AeroFit 2、OpenDots Air、OpenFit Air 2、Soundcore C50i、旧AeroClip(確認できた情報が少ない機種は作らない)。
- **根拠のない一文を入れない**(12/9: 「耳かけ型は運動向きと案内される製品が多い」を、確認できていないため削除した)。出典に書けない文は、書かない。
- 公開時にやること: ①ルート配置 ②/open-ear/ の一覧(ProductCard)に、detailのある機種へのリンクを追加 ③sitemapに /open-ear/<id>/ を追加+lastmod ④OpenFit 2+ の文中の「13機種の中でOpenFit Proに次いで長い」は、機種を増やしたら見直す ⑤表示確認、登録リクエストはフルURLで。
