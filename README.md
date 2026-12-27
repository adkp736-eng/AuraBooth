<div align="center">
  <img src="icon.svg" width="88" height="88" alt="AuraBooth Logo" />
  <h1>AuraBooth</h1>
  <p><strong>Ultra-aesthetic, offline-first web photobooth &amp; photo-strip studio</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Vanilla-HTML%20%7C%20CSS%20%7C%20JS-ff9ebe?style=flat-square" alt="Vanilla Stack" />
    <img src="https://img.shields.io/badge/PWA-Offline%20Ready-7be2ff?style=flat-square" alt="PWA Ready" />
    <img src="https://img.shields.io/badge/Android-APK%20v1.1.0-7fa074?style=flat-square" alt="Android APK" />
    <img src="https://img.shields.io/badge/License-MIT-cbd5e1?style=flat-square" alt="MIT License" />
  </p>
</div>

---

AuraBooth is a lightweight, Pinterest-core photobooth and photo-strip studio built with **pure HTML, CSS, and vanilla JavaScript** — zero frameworks, zero backend, zero login, and zero watermarks. Engineered to run smoothly even on low-RAM Android phones (2–3 GB RAM) and older laptops using GPU-only `transform`/`opacity` animations.

## ✨ Features

### 1. 1-Tap UI Theme Switcher (Saved Locally)
- **Coquette Cream & Rose** — Soft blush pink, warm cream paper cards, pearl borders, serif & handwritten accents
- **Icy Y2K Chrome** — Luminous silver, frosted liquid glass, cool icy-blue aura
- **Frutiger Aero Sky** — Glossy sky-blue & aqua glass bubbles, crisp white specular highlights
- **Matcha & Scrapbook** — Sage green, warm kraft-paper dot-grid journal feel
- **Streetwear Slate & Silver** — Clean architectural concrete, metallic silver borders, minimal type

### 2. Dual Capture Modes
- **Photobooth Strip Mode:** 1-Cut Polaroid, 2-Cut Vertical, 3-Cut Strip, and classic Korean 4-Cut Strip (`Life4Cuts` style) with live WebRTC camera, 3-2-1 countdown, white screen-flash, mirror toggle, front/rear camera flip, per-slot retake, and **batch multi-file gallery upload**.
- **Normal Cam Mode:** Full-screen aesthetic camera for single photos with aspect ratio toggles (`1:1`, `4:5 Post`, `9:16 Story`, `Full`), timer (`Off`, `3s`, `10s`), live filters, optional retro date stamp, soft vignette, film grain, and 1-tap **Send to Strip**.

### 3. 13 Switchable Frames
Classic White Film · Coquette Ribbon & Lace · Y2K Liquid Chrome · Pink Gingham · Sky Gingham · 35mm Film Roll (`01A`–`04A`) · Retro Cafe Receipt (with barcode & `TOTAL: 100% VIBES`) · Scrapbook Dot-Grid & Washi Tape · Frutiger Aero Aqua · Cow Print Indie · Leopard Print Indie · Retro Checkerboard · Custom Color & Gradient Studio.

### 4. 18 Real-Time Filters + Soft Retouch Glow
- **Instagram & Story (10):** `Clarendon`, `Valencia`, `Gingham`, `Juno`, `Lark`, `Oslo`, `Jakarta`, `Tokyo`, `Aden`, `Crema`
- **Pinterest & Film (7):** `Sony Digicam`, `Kodak Gold 200`, `Soft Angel Glow`, `Coquette Pastel`, `Dark Moody`, `VHS 98`, `Clean Minimal`
- **Original Clean** + smooth `0%–100%` **Filter Intensity** and **Soft Glow** sliders.

### 5. Creative Scrapbook Tools
- **54 Stickers & Retro Stamps:** Organized across *Cute & Coquette*, *Y2K & Streetwear*, and *Retro Stamps & Badges*.
- **Editable "Now Playing" Music Widget:** Custom song title, artist, cover art upload or 4 presets (*Vinyl Disc*, *Sunset Blush*, *Aero Aqua*, *Matcha Cream*), progress slider, and 3 widget styles (*Frosted Glass*, *Dark Vinyl*, *Coquette Pastel*).
- **Custom Text & Handwritten Captions:** 4 fonts (*Handwritten*, *Clean Serif*, *Bold Street*, *Receipt Mono*) × 5 ink swatches, draggable/rotatable/scalable anywhere.
- **Doodle / Brush Pen:** Smooth lightweight vector overlay canvas with 5 ink colors, thickness slider, **Undo**, and **Clear Doodles**.
- **Before / After Hold-to-Compare:** Press and hold anywhere on the preview to temporarily view the raw original image.

### 6. Sharing, Export & Offline Storage
- **Download HD Strip / Photo:** Watermark-free high-resolution PNG export baked directly on HTML5 `<canvas>`.
- **Save for IG Story (9:16):** Crisp `1080×1920` story export matching your active UI theme gradient.
- **Vibe Recipe (Copy / Paste Look):** Share your exact Theme + Frame + Filter + Glow + Date combo as a compact `AURA:<base64>` code.
- **Web Audio API Sounds:** Zero-MP3 synthesized countdown beeps and mechanical shutter click with persistent Mute toggle.
- **My Strip Vault:** Offline compressed thumbnail gallery in `localStorage` with graceful quota handling.

## 📱 Mobile & Desktop Responsive
- **Desktop:** Spacious 2-column sticky Live Preview studio.
- **Mobile:** Slim single-row top bar, thumb-reachable fixed bottom navigation bar, Studio Live Preview pinned on top so every edit updates in view, safe `touch-action` vertical scrolling, and `16px` inputs to prevent mobile auto-zoom.

## 🚀 Run Locally (Web / PWA)

Serve over HTTP (required for WebRTC camera access & Service Worker):

```bash
git clone https://github.com/adkp736-eng/AuraBooth.git
cd AuraBooth
python3 -m http.server 8000
```

Then open `http://localhost:8000` in Chrome/Safari/Edge. Tap **"Add to Home Screen"** to install it as an offline PWA.

## 📦 Android App (APK)

A lightweight native Android WebView wrapper lives inside [`android_app/`](android_app/):
- Minimum SDK: **Android 7.0 (API 24)** · Target SDK: **Android 15 (API 35)**
- Zero AndroidX bloat (~74 KB APK)
- Runtime camera permission + WebRTC video capture
- Native multi-file gallery picker
- Direct save to `Pictures/AuraBooth/` via Android `MediaStore`

Check the [**Releases**](https://github.com/adkp736-eng/AuraBooth/releases) tab to download the latest signed `AuraBooth.apk`.

## 🗂️ Project Structure

```text
AuraBooth/
├── index.html          # App shell (Booth, Studio, Normal Cam, Vault)
├── style.css           # Multi-theme frosted-glass & responsive CSS
├── app.js              # Camera, filters, frames, stickers, music widget, export
├── manifest.json       # PWA metadata
├── sw.js               # Offline-first service worker (stale-while-revalidate)
├── icon.svg            # App vector emblem
├── android_app/        # Native Android WebView APK wrapper source
│   ├── AndroidManifest.xml
│   ├── res/
│   ├── src/com/aurabooth/studio/MainActivity.java
│   └── assets/www/
├── .gitignore
├── LICENSE             # MIT License
└── README.md
```

## 📄 License

Released under the [MIT License](LICENSE).
