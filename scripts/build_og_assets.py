#!/usr/bin/env python3
"""
Renders the Regency Garden Estate OpenGraph / WhatsApp preview card
(`public/og-invite.jpg`, 1200x630 < 250KB) with a centered 630x630 square
safe-zone for WhatsApp link thumbnails, plus matching sage & ivory `S K`
monogram app icons (`apple-icon.png`, `icon.png`, `favicon.ico`).
"""

import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ART = (ROOT / "public/art").as_uri()
OUT_TMP = Path(tempfile.gettempdir()) / "sanjay-wedding-og"
OUT_TMP.mkdir(parents=True, exist_ok=True)
CHROME = os.environ.get("CHROME") or next(
    (
        c
        for c in (
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            r"C:\Program Files\Google\Chrome\Application\chrome.exe",
            shutil.which("google-chrome") or "",
            shutil.which("chromium") or "",
        )
        if c and Path(c).exists()
    ),
    "google-chrome",
)

OG_HTML = f"""<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400&family=Montserrat:wght@400;500&family=Herr+Von+Muellerhoff&display=swap" rel="stylesheet" />
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #1c2617;
  }}
  .stage {{
    position: relative;
    width: 1200px;
    height: 630px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }}
  .bg {{
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 48%;
  }}
  .scrim {{
    position: absolute;
    inset: 0;
    background: linear-gradient(
      to bottom,
      rgba(20, 26, 17, 0.44),
      rgba(20, 26, 17, 0.25) 50%,
      rgba(20, 26, 17, 0.46)
    );
  }}
  .lace-wrap {{
    position: relative;
    z-index: 3;
    width: 576px;
    height: 576px;
  }}
  .card-paper {{
    position: absolute;
    inset: 19%;
    background: #ece9e4 url("{ART}/cotton-paper.webp") center / 300px repeat;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 20px;
    gap: 5px;
    box-shadow: inset 0 0 24px rgba(72, 60, 48, 0.08);
  }}
  .stitched {{
    position: absolute;
    inset: 9px;
    border: 1px dashed rgba(125, 126, 103, 0.38);
  }}
  .kicker {{
    font-family: "Montserrat", sans-serif;
    font-size: 9.5px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #7d7e67;
    margin-bottom: 2px;
  }}
  .hero-script-name {{
    width: 248px;
    height: auto;
    display: block;
    margin: -6px auto;
  }}
  .hero-script-name.is-krisha {{
    width: 238px;
  }}
  .and {{
    font-family: "Montserrat", sans-serif;
    font-size: 9px;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: #7d7e67;
    margin: 2px 0;
  }}
  .meta {{
    font-family: "Cormorant Garamond", serif;
    font-style: italic;
    font-size: 16px;
    color: #81636c;
    margin-top: 8px;
    letter-spacing: 0.04em;
  }}
  .lace-img {{
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 18px 34px rgba(18, 22, 16, 0.42));
  }}
</style>
</head>
<body>
  <div class="stage">
    <img class="bg" src="{ART}/estate-garden-hero.webp" />
    <div class="scrim"></div>
    <div class="lace-wrap">
      <div class="card-paper">
        <div class="stitched"></div>
        <p class="kicker">You Are Cordially Invited<br/>To The Wedding Of</p>
        <img class="hero-script-name" src="{ART}/script-sanjay.webp" />
        <div class="and">And</div>
        <img class="hero-script-name is-krisha" src="{ART}/script-krisha.webp" />
        <p class="meta">29 January 2027 · Pune</p>
      </div>
      <img class="lace-img" src="{ART}/hero-lace-frame.webp" />
    </div>
  </div>
</body>
</html>
"""

APPLE_ICON_HTML = f"""<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400&family=Pinyon+Script&display=swap" rel="stylesheet" />
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{ width: 512px; height: 512px; overflow: hidden; background: #aeb28f; }}
  .emblem {{
    position: relative;
    width: 512px;
    height: 512px;
    background: #aeb28f url("{ART}/sage-paper.webp") center / cover no-repeat;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }}
  .ring {{
    position: absolute;
    inset: 28px;
    border-radius: 50%;
    border: 2px solid rgba(250, 248, 244, 0.72);
    box-shadow: inset 0 0 0 8px rgba(250, 248, 244, 0.22);
  }}
  .monogram-img {{
    position: relative;
    z-index: 2;
    width: 280px;
    height: auto;
    filter: drop-shadow(0 4px 14px rgba(56, 62, 40, 0.28));
  }}
  .s {{ transform: translateY(-16px); }}
  .k {{ transform: translateY(18px); }}
  .date {{
    position: relative;
    z-index: 2;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
    letter-spacing: 0.28em;
    color: rgba(250, 248, 244, 0.92);
    margin-top: 10px;
  }}
</style>
</head>
<body>
  <div class="emblem">
    <div class="ring"></div>
    <img class="monogram-img" src="{ART}/sk-logo-white.webp" />
    <p class="date">29 · 01 · 27</p>
  </div>
</body>
</html>
"""


def render_page(html: str, name: str, width: int, height: int) -> Path:
    html_file = OUT_TMP / f"{name}.html"
    png_file = OUT_TMP / f"{name}.png"
    html_file.write_text(html, encoding="utf-8")
    subprocess.run(
        [
            CHROME,
            "--headless=new",
            "--disable-gpu",
            "--hide-scrollbars",
            f"--user-data-dir={OUT_TMP / 'chrome-profile'}",
            f"--window-size={width},{height}",
            "--force-device-scale-factor=1",
            "--virtual-time-budget=6000",
            f"--screenshot={png_file}",
            html_file.as_uri(),
        ],
        check=True,
    )
    return png_file


def main():
    og_png = render_page(OG_HTML, "og-invite", 1200, 630)
    og_im = Image.open(og_png).convert("RGB")
    og_out = ROOT / "public/og-invite.jpg"
    og_im.save(og_out, format="JPEG", quality=86, optimize=True, progressive=True)

    cx = (1200 - 630) // 2
    og_im.crop((cx, 0, cx + 630, 630)).save(OUT_TMP / "og-square-crop-preview.jpg", format="JPEG", quality=88)
    print(f"Saved {og_out} ({og_im.size}, {og_out.stat().st_size // 1024} KB)")

    icon_png = render_page(APPLE_ICON_HTML, "apple-monogram", 512, 512)
    icon_im = Image.open(icon_png).convert("RGBA")

    apple_out = ROOT / "src/app/apple-icon.png"
    icon_im.convert("RGB").resize((180, 180), Image.Resampling.LANCZOS).save(apple_out, format="PNG")
    print(f"Saved {apple_out} ({apple_out.stat().st_size // 1024} KB)")

    app_icon_out = ROOT / "src/app/icon.png"
    icon_im.resize((512, 512), Image.Resampling.LANCZOS).save(app_icon_out, format="PNG")
    print(f"Saved {app_icon_out} ({app_icon_out.stat().st_size // 1024} KB)")

    favicon_out = ROOT / "src/app/favicon.ico"
    icon_im.save(favicon_out, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    print(f"Saved {favicon_out} ({favicon_out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
