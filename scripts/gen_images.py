#!/usr/bin/env python3
"""画像生成(Gemini API)→ サイト用 webp に変換して public/images/ に保存する。

使い方(GitHub Actions から実行):  python scripts/gen_images.py
- 作る画像の一覧は scripts/image-jobs.json。
- すでに public/images/<id>.webp がある画像は、作り直さない(force: true を付けた時だけ作り直す)。
- API の鍵は、環境変数 GEMINI_API_KEY から読む(コードやログには出さない)。
"""
import base64
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JOBS = os.path.join(ROOT, "scripts", "image-jobs.json")
USAGE = os.path.join(ROOT, "scripts", "image-usage.json")  # 月ごとの生成枚数の記録(使いすぎの防止用)
MAX_PER_RUN = int(os.environ.get("MAX_PER_RUN", "8"))       # 1回の実行で作る最大枚数
MONTHLY_MAX = int(os.environ.get("MONTHLY_MAX", "60"))      # 1か月に作る最大枚数
OUT = os.path.join(ROOT, "public", "images")
ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def call_api(key, model, prompt, aspect):
    """画像を1枚作り、PNG/JPEG のバイト列を返す。失敗したら、原因を表示して例外にする。"""
    last = None
    for modalities in (["IMAGE"], ["TEXT", "IMAGE"]):
        body = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "responseModalities": modalities,
                "imageConfig": {"aspectRatio": aspect},
            },
        }
        req = urllib.request.Request(
            ENDPOINT.format(model=model),
            data=json.dumps(body).encode("utf-8"),
            headers={"Content-Type": "application/json", "x-goog-api-key": key},
            method="POST",
        )
        for attempt in range(3):
            try:
                with urllib.request.urlopen(req, timeout=180) as r:
                    data = json.load(r)
                break
            except urllib.error.HTTPError as e:
                text = e.read().decode("utf-8", "replace")[:800]
                last = f"HTTP {e.code}: {text}"
                if e.code == 429 and "limit: 0" in text:
                    raise RuntimeError("無料枠では、このモデルのAPIは使えません(支払いの設定が必要です): " + text[:300])
                if e.code in (429, 500, 502, 503) and attempt < 2:
                    time.sleep(10 * (attempt + 1))
                    continue
                data = None
                break
        else:
            data = None
        if data is None:
            continue
        for cand in data.get("candidates", []):
            for part in cand.get("content", {}).get("parts", []):
                inline = part.get("inlineData") or part.get("inline_data")
                if inline and inline.get("data"):
                    return base64.b64decode(inline["data"])
        last = "画像が返ってきませんでした: " + json.dumps(data, ensure_ascii=False)[:600]
    raise RuntimeError(last or "不明なエラー")


def save_webp(raw, job_id, crop_bottom, widths=(1400, 800)):
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    w, h = im.size
    if crop_bottom:
        im = im.crop((0, 0, w, int(h * (1 - crop_bottom))))
    for i, tw in enumerate(widths):
        tw = min(tw, im.width)
        th = round(im.height * tw / im.width)
        name = f"{job_id}.webp" if i == 0 else f"{job_id}-{widths[i]}.webp"
        im.resize((tw, th), Image.LANCZOS).save(os.path.join(OUT, name), "WEBP", quality=80, method=6)
        print(f"  保存: public/images/{name} ({tw}x{th})")
    return im.size


def main():
    if len(sys.argv) > 2 and sys.argv[1] == "--selftest":
        with open(sys.argv[2], "rb") as f:
            print("画像の変換だけを確認:", save_webp(f.read(), "selftest", 0.06))
        return 0
    key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not key:
        print("エラー: GEMINI_API_KEY が設定されていません(GitHub の Secrets を確認してください)")
        return 1
    with open(JOBS, encoding="utf-8") as f:
        cfg = json.load(f)
    model = cfg.get("model", "gemini-3.1-flash-lite-image")
    force_all = os.environ.get("FORCE") == "1"
    os.makedirs(OUT, exist_ok=True)
    month = time.strftime("%Y-%m", time.gmtime())
    try:
        with open(USAGE, encoding="utf-8") as f:
            usage = json.load(f)
    except FileNotFoundError:
        usage = {}
    run_count = 0
    failed = 0
    for job in cfg["jobs"]:
        jid = job["id"]
        if os.path.exists(os.path.join(OUT, f"{jid}.webp")) and not (force_all or job.get("force")):
            print(f"スキップ(すでにある): {jid}")
            continue
        if run_count >= MAX_PER_RUN:
            print(f"停止: 1回の上限({MAX_PER_RUN}枚)に達しました。残りは、次の実行で作ります")
            break
        if usage.get(month, 0) >= MONTHLY_MAX:
            print(f"停止: 今月の上限({MONTHLY_MAX}枚)に達しました。上限を変える場合は、MONTHLY_MAX を見直してください")
            break
        print(f"生成: {jid}")
        try:
            raw = call_api(key, model, job["prompt"], job.get("aspect", "16:9"))
            save_webp(raw, jid, job.get("crop_bottom", 0.0))
            run_count += 1
            usage[month] = usage.get(month, 0) + 1
            with open(USAGE, "w", encoding="utf-8") as f:
                json.dump(usage, f, ensure_ascii=False, indent=2)
        except Exception as e:  # noqa: BLE001
            failed += 1
            print(f"  失敗: {e}")
    print(f"完了(今回 {run_count} 枚 / 今月 {usage.get(month, 0)} 枚 / 失敗 {failed} 件)")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
