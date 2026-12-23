#!/usr/bin/env python3
"""Writes the smart-link pages: go/<source>/index.html for the common sources, and 404.html, which GitHub
Pages serves for any other path, so /go/<anything> works too. Logic is in go.js. Re-run after editing.
    python3 make_go.py
"""
from pathlib import Path

SOURCES = ["youtube", "facebook", "instagram", "whatsapp", "tiktok", "qr", "email"]
PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<link rel="icon" href="/img/favicon.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="stylesheet" href="/style.css">
<title>Carrot Patrol: Bonk the Groundhogs</title>
<meta property="og:title" content="Carrot Patrol: Bonk the Groundhogs">
<meta property="og:description" content="Tap the cheeky groundhogs before they run off with your carrots! Free for iPhone, iPad and Android.">
<meta property="og:image" content="https://carrotpatrol.com/img/share.jpg">
<meta name="twitter:card" content="summary_large_image">
</head>
<body>
<div class="wrap">
<header class="top">
  <a href="/"><img src="/img/icon.png" alt="">Carrot Patrol</a>
</header>
<section class="hero">
  <img class="logo" src="/img/logo.png" alt="Carrot Patrol">
  <p class="tag">Bonk the groundhogs. Save the carrots!</p>
  <p class="status" id="status" hidden>Opening the store…</p>
  <div class="badges">
    <a class="badge" id="ios" href="https://apps.apple.com/app/id6837397329">Download on the App Store</a>
    <a class="badge" id="android" href="https://play.google.com/store/apps/details?id=com.naormelamed.carrotpatrol">Get it on Google Play</a>
  </div>
  <div class="qr" id="qr" hidden><div id="qrcode"></div><p>On a computer? Scan with your phone.</p></div>
  <p class="more"><a href="/">See the game</a></p>
</section>
</div>
<script src="/qrcode.min.js"></script>
<script src="/go.js"></script>
</body>
</html>
"""

root = Path(__file__).parent
(root / "404.html").write_text(PAGE)
for s in SOURCES:
    d = root / "go" / s
    d.mkdir(parents=True, exist_ok=True)
    (d / "index.html").write_text(PAGE)
print("wrote 404.html and go/" + ", go/".join(SOURCES))
