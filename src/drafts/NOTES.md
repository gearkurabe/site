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
- **detail は13機種すべてにある**(12/10に、AeroFit 2 Pro、AeroFit 2、OpenDots Air、OpenFit Air 2、C50i、旧AeroClipを追加)。公開は、1日1〜2機種ずつ。
- **根拠のない一文を入れない**(12/9: 「耳かけ型は運動向きと案内される製品が多い」を、確認できていないため削除した)。出典に書けない文は、書かない。
- 公開時にやること: ①ルート配置 ②/open-ear/ の一覧(ProductCard)に、detailのある機種へのリンクを追加 ③sitemapに /open-ear/<id>/ を追加+lastmod ④OpenFit 2+ の文中の「13機種の中でOpenFit Proに次いで長い」は、機種を増やしたら見直す ⑤表示確認、登録リクエストはフルURLで。

## 12/10に追加した記事の下書き(4本、未公開)
共通の公開手順: ①src/pages/ へ移動 ②public/sitemap.xml にURL追加 → `python3 scripts/sitemap_lastmod.py` ③内部リンク ④公開後にブラウザで表示確認 ⑤登録リクエストはフルURLで。内部リンクは公開済みページにだけ張ってある(下書きどうしのリンクは、両方を公開してから足す)。1日1本程度。

### open-ear-how-to-choose.astro(予定URL /open-ear-how-to-choose/)
- 内容: 選び方5つ(形・重さ・防水・連続再生・通話)。表と最長・最軽量などの文は自動生成。
- リンク元: /open-ear/、/open-ear-shapes/。
- 手書きの文(機種を増やしたら見直す): 充電ケースの防水の例、AeroClipの防水の食い違い、再生時間の条件(OpenFit Pro・AeroFit 2 Pro・Bose Sport)。
- open-ear-exercise と、防水・重さ・電池の話が一部重なる(こちらは用途を限らない選び方)。続けて公開しない。

### open-ear-demerits.astro(予定URL /open-ear-demerits/)
- 内容: オープンイヤーの弱点と向かない人。出典は、販売店・比較サービス・レビュー記事が中心(本文に誰の説明かを書いてある)。
- 公開前の確認: 厚労省サイトのリーフレット(80dB・週40時間)の記述は、健康に関わるので原文を再確認する。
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
- **OpenDots 2の detail の注意点**「通話用マイクの仕様は確認できていません」は古い。PHILE WEB(2026/6/4)に、空気伝導マイク2基+骨伝導マイク1基の記載がある。機種ページ公開前に直す(12/10は、detailの追加のみの指示だったので未修正)。
- **OpenFit Air 2の価格**: PHILE WEBは19,800円、ケータイ WatchとReal Sound、e☆イヤホンは19,880円。一覧は19,880円のまま。
- 12/10の実行では、Anker公式の商品ページ(/products/…)とShokz日本公式のガイドは、許可の確認に応答がなく開けなかった。新しい機種の detail の特徴は、メーカー発表・公式FAQ・取扱説明書・販売店・報道が出典。基本スペックの出典(`specSource`)は12/9の確認のまま。
- この環境ではビルドできない。TypeScriptで簡易的にHTML化して構文と表示値を確認しただけなので、公開後の表示確認は必須。
