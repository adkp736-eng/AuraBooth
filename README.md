# AuraBooth

Zero-backend, offline-first Pinterest-core photobooth and aesthetic Normal Cam built with pure HTML, CSS, and vanilla JavaScript.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)](https://YOUR-SITE-NAME.netlify.app)
[![Repository](https://img.shields.io/badge/GitHub-adkp736--eng%2FAuraBooth-181717?style=flat-square&logo=github)](https://github.com/adkp736-eng/AuraBooth)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-334155?style=flat-square)](#how-it-works--tech-stack)
[![License](https://img.shields.io/badge/License-MIT-64748b?style=flat-square)](LICENSE)

## Screenshots

| Normal Cam | Strip Editor |
| --- | --- |
| ![Normal Cam preview](screenshots/normal-cam.png) | ![Strip Editor preview](screenshots/strip-editor.png) |

## Features

- **5 UI Themes:** Instant CSS custom property switching persisted in `localStorage` — Coquette Cream & Rose, Icy Y2K Chrome, Frutiger Aero Sky, Matcha & Scrapbook, and Streetwear Slate & Silver.
- **Dual Capture Modes:**
  - **Normal Cam:** Single-photo camera with `1:1`, `4:5`, `9:16`, and `Full` aspect ratios, timer (`Off`, `3s`, `10s`), front/rear flip, mirror toggle, optional date stamp, soft vignette, film grain, and 1-tap Send to Strip.
  - **Photobooth Strips:** `1-Cut` Polaroid, `2-Cut`, `3-Cut`, and `4-Cut` (`Life4Cuts`-style) layouts with countdown capture, per-slot retake, and `multiple`-file batch gallery upload.
- **Filter Library (18 Total):** 10 Instagram-inspired looks (`Clarendon`, `Valencia`, `Gingham`, `Juno`, `Lark`, `Oslo`, `Jakarta`, `Tokyo`, `Aden`, `Crema`), 7 film/editorial presets (`Sony Digicam`, `Kodak Gold 200`, `Soft Angel Glow`, `Coquette Pastel`, `Dark Moody`, `VHS 98`, `Clean Minimal`), plus Original Clean. Includes synced `0%–100%` **Filter Intensity** and **Soft Glow** sliders and press-and-hold **Before/After Compare**.
- **13 Switchable Frames:** Classic White, Coquette Lace, Y2K Chrome, Pink Gingham, Sky Gingham, 35mm Film Roll (`01A`–`04A`), Cafe Receipt (barcode + footer), Scrapbook Dot-Grid & Tape, Frutiger Aero Aqua, Cow Print, Leopard Indie, Retro Checkerboard, and Custom Solid/Gradient Studio.
- **Stickers, Text, Doodles & Music Widget:**
  - 54 inline SVG stickers and retro text badges across 3 categories.
  - Editable **Now Playing** Music Widget (custom title, artist, square cover upload or 4 presets, progress slider, 3 card styles: Frosted Glass, Dark Vinyl, Coquette Pastel).
  - Draggable/rotatable/scalable custom text (4 fonts, 5 ink colors) and a lightweight vector doodle brush with Undo and Clear.
- **Export & Sharing:**
  - Watermark-free HD PNG export (`1200px` wide) and `1080×1920` **IG Story (9:16)** export matching the active theme.
  - **Vibe Recipes:** Encode/decode theme, frame, filter, intensity, glow, and date stamp state as a compact `AURA:<base64>` string for sharing looks.
- **Offline PWA & Android Wrapper:** Installable via `manifest.json` + service worker (`sw.js`), with an optional zero-AndroidX WebView wrapper in `android_app/`.

## How It Works / Tech Stack

| Component | Implementation |
| --- | --- |
| **Image Pipeline** | HTML5 `<canvas>` with hardware-accelerated `ctx.filter` compositing; uploaded and captured images are downscaled immediately (`1100px` max side) to avoid holding multi-megapixel bitmaps in memory. |
| **Camera Capture** | WebRTC `navigator.mediaDevices.getUserMedia` sharing a single active stream across Photobooth and Normal Cam modes so duplicate video decoders are never opened. |
| **Overlays & Doodles** | Hybrid rendering: base frame and filtered photos render to a cached `<canvas>`, while stickers, text, and music widgets use GPU-composited `transform`/`opacity` DOM layers during editing. Doodles store normalized vector strokes instead of full-canvas pixel snapshots, keeping Undo O(1) in memory and crisp at HD export resolution. |
| **Audio Feedback** | Web Audio API synthesizes countdown ticks and a bandpass-filtered noise shutter click at runtime — zero external MP3 assets. |
| **Offline Vault** | Compressed JPEG thumbnails stored in `localStorage` with `QuotaExceededError` handling that trims the oldest entry or surfaces a clean prompt instead of failing silently. |
| **Offline Caching** | Service worker (`sw.js`) uses stale-while-revalidate for the app shell (`index.html`, `style.css`, `app.js`, `manifest.json`, `icon.svg`) with `updateViaCache: 'none'`. |

**Low-RAM design (2–3 GB devices):** No JS framework runtime, no heavy animation libraries, no per-pixel CPU loops on every frame, cached filtered slot canvases, single shared camera stream, and GPU-only `transform`/`opacity` transitions.

## Run Locally

WebRTC camera access and service workers require HTTP(S) rather than `file://`.

```bash
git clone https://github.com/adkp736-eng/AuraBooth.git
cd AuraBooth
python3 -m http.server 8000
```

Open `http://localhost:8000` in a modern browser. (Any static server such as `npx serve .` works equally well.)

## Deploy on Netlify

No build step is required.

1. Sign in to [Netlify](https://app.netlify.com/) and select **Add new site → Import an existing project**.
2. Connect GitHub and select `adkp736-eng/AuraBooth`.
3. Configure build settings:
   - **Branch:** `main`
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.`
4. Click **Deploy site**, then replace the placeholder `https://YOUR-SITE-NAME.netlify.app` link at the top of this README with your live URL.

HTTPS is provisioned automatically, enabling mobile WebRTC camera access and PWA installation via **Add to Home screen**.

## Project Structure

```text
AuraBooth/
├── index.html          # App shell (Booth, Studio, Normal Cam, Vault)
├── style.css           # Multi-theme CSS variables and responsive desktop/mobile layout
├── app.js              # Camera, filters, frames, stickers, music widget, doodles, export
├── manifest.json       # Standalone PWA manifest
├── sw.js               # Stale-while-revalidate service worker
├── icon.svg            # Vector app icon
├── android_app/        # Native Android WebView wrapper (API 24–35)
├── LICENSE             # MIT License
└── README.md
```

## License

[MIT](LICENSE)
