/* ==========================================================================
   AuraBooth — Vanilla JS Studio Engine
   Zero frameworks · Zero backend · Low-RAM optimized · Offline PWA
   ========================================================================== */

(() => {
  'use strict';

  // ── Constants & Configuration ────────────────────────────────────────────
  const STORAGE_THEME = 'aurabooth_theme_v1';
  const STORAGE_VAULT = 'aurabooth_vault_v1';
  const STORAGE_SOUND = 'aurabooth_sound_v1';
  const MAX_PHOTO_DIM = 1100; // Low-RAM guard for 3 GB Android / 2 GB laptops
  const EXPORT_WIDTH = 1200;  // Crisp high-res PNG width (height scales to ~2400–3500px)
  const PREVIEW_WIDTH = 600;
  const MAX_VAULT_ITEMS = 24;

  const THEME_META_COLORS = {
    coquette: '#f6c9d8',
    y2k: '#d7e3f2',
    aero: '#bfeaff',
    matcha: '#dfe6d2',
    streetwear: '#d8dce2'
  };

  const THEME_STORY_PALETTES = {
    coquette:   { a: '#fff0f5', b: '#ffd6e6', c: '#ffe8dc', orb: 'rgba(255,255,255,0.75)', ink: '#6e3d4f' },
    y2k:        { a: '#f4f8fd', b: '#d0e0f5', c: '#e3ecf7', orb: 'rgba(255,255,255,0.8)',  ink: '#243a56' },
    aero:       { a: '#e0f7ff', b: '#8de0ff', c: '#9ef2d5', orb: 'rgba(255,255,255,0.78)', ink: '#0f415c' },
    matcha:     { a: '#f7f4ea', b: '#dce6cc', c: '#efe4cc', orb: 'rgba(255,255,255,0.68)', ink: '#3d4c33' },
    streetwear: { a: '#f1f2f4', b: '#cfd4dc', c: '#e6e8ec', orb: 'rgba(255,255,255,0.7)',  ink: '#22262c' }
  };

  const GRADIENT_PRESETS = [
    { name: 'Blush Cream', a: '#ffd6e6', b: '#fff4df' },
    { name: 'Cotton Candy', a: '#ffcce7', b: '#c7e5ff' },
    { name: 'Liquid Chrome', a: '#e9eff6', b: '#aebbc9' },
    { name: 'Aero Aqua', a: '#8ce6ff', b: '#8af0cd' },
    { name: 'Matcha Latte', a: '#d4e2c2', b: '#f1ead7' },
    { name: 'Lavender Mist', a: '#e2d4ff', b: '#ffd8ec' },
    { name: 'Sunset Peach', a: '#ffd5ba', b: '#ffabc4' },
    { name: 'Slate Silver', a: '#d6dbe1', b: '#8b939e' }
  ];

  // ── 13 Switchable Pinterest-Core Frames ──────────────────────────────────
  const FRAMES = [
    { id: 'classic',      name: 'Classic White',   bg: '#ffffff', ink: '#3b3337', chipCss: 'background:#ffffff; border:2px solid #e7e1e4;' },
    { id: 'coquette',     name: 'Coquette Lace',   bg: '#ffe8f0', ink: '#8f4760', chipCss: 'background:linear-gradient(180deg,#ffeaf2,#ffd8e6); border:2px dotted #d982a0;' },
    { id: 'y2k',          name: 'Y2K Chrome',      bg: '#dfe6f0', ink: '#1d2d45', chipCss: 'background:linear-gradient(135deg,#f8fbff,#b8c6d8 48%,#eef4fc);' },
    { id: 'gingham',      name: 'Pink Gingham',    bg: '#fff0f5', ink: '#8b415a', chipCss: 'background:repeating-conic-gradient(#ffd4e4 0% 25%,#fff7fa 0% 50%) 0 0/14px 14px;' },
    { id: 'gingham_blue', name: 'Sky Gingham',     bg: '#eef8ff', ink: '#295d82', chipCss: 'background:repeating-conic-gradient(#c6e6ff 0% 25%,#f5fbff 0% 50%) 0 0/14px 14px;' },
    { id: 'film35',       name: '35mm Film Roll',  bg: '#17171a', ink: '#e5e7eb', chipCss: 'background:#17171a; border-left:5px dashed #d4d7dd; border-right:5px dashed #d4d7dd;' },
    { id: 'receipt',      name: 'Cafe Receipt',    bg: '#f8f6ee', ink: '#232323', chipCss: 'background:linear-gradient(#faf8f1,#eeeae0); border:1px dashed #666;' },
    { id: 'scrapbook',    name: 'Scrapbook Tape',  bg: '#f6f2e8', ink: '#4e463a', chipCss: 'background:radial-gradient(#c7bfa8 1px,transparent 1px) 0 0/8px 8px,#f6f2e8;' },
    { id: 'aero',         name: 'Frutiger Aero',   bg: '#b9ecff', ink: '#0f415c', chipCss: 'background:linear-gradient(160deg,#d8f7ff,#59c6f5 55%,#7ce8cb);' },
    { id: 'cow',          name: 'Cow Print Indie', bg: '#faf6ef', ink: '#3b2e26', chipCss: 'background:radial-gradient(circle at 22% 35%,#3d2f28 9px,transparent 10px),radial-gradient(circle at 75% 68%,#3d2f28 11px,transparent 12px),#faf6ef;' },
    { id: 'leopard',      name: 'Leopard Indie',   bg: '#efe2ce', ink: '#4d3522', chipCss: 'background:radial-gradient(circle at 28% 35%,#a67346 7px,#4d321c 8px,#4d321c 9px,transparent 10px),radial-gradient(circle at 74% 62%,#b27d4e 6px,#4d321c 7px,#4d321c 8px,transparent 9px),#efe2ce;' },
    { id: 'checker',      name: 'Retro Checker',   bg: '#f7f3eb', ink: '#2b2b2b', chipCss: 'background:repeating-conic-gradient(#2d2f33 0% 25%,#f7f3eb 0% 50%) 0 0/12px 12px;' },
    { id: 'custom',       name: 'Custom Studio',   bg: '#ffd6e6', ink: '#3c2b35', chipCss: 'background:linear-gradient(135deg,#ffd6e6,#d9eeff);' }
  ];

  // ── 18 Categorized Instagram & Pinterest/Film Filters ────────────────────
  const FILTERS = [
    {
      id: 'original',
      cat: 'original',
      name: 'Original Clean',
      desc: 'True-to-life crisp color',
      css: 'none',
      swatch: 'linear-gradient(135deg,#f8d8c8,#d9e8f5 55%,#b8d8be)'
    },
    // ── Famous Instagram & Story Filters (10) ──
    {
      id: 'clarendon',
      cat: 'instagram',
      name: 'Clarendon',
      desc: 'Crisp contrast, cool punch',
      css: 'contrast(1.2) saturate(1.28) brightness(1.04)',
      swatch: 'linear-gradient(135deg,#c2e2ff,#ffe7d6 55%,#6d9ec7)'
    },
    {
      id: 'valencia',
      cat: 'instagram',
      name: 'Valencia',
      desc: 'Warm golden sepia glow',
      css: 'contrast(1.06) brightness(1.06) sepia(0.16) saturate(1.1)',
      swatch: 'linear-gradient(135deg,#ffe2ba,#f2b885 55%,#c49a6c)'
    },
    {
      id: 'gingham',
      cat: 'instagram',
      name: 'Gingham',
      desc: 'Soft hazy retro fade',
      css: 'brightness(1.06) contrast(0.88) hue-rotate(-8deg) saturate(0.88)',
      swatch: 'linear-gradient(135deg,#f3eae4,#e4dce8 55%,#c8d1d9)'
    },
    {
      id: 'juno',
      cat: 'instagram',
      name: 'Juno',
      desc: 'Rich warm flattering tones',
      css: 'contrast(1.14) saturate(1.32) sepia(0.08)',
      swatch: 'linear-gradient(135deg,#ffcf9e,#f08d6c 52%,#6a7f9c)'
    },
    {
      id: 'lark',
      cat: 'instagram',
      name: 'Lark',
      desc: 'Bright airy cool editorial',
      css: 'brightness(1.08) contrast(0.95) saturate(1.08)',
      swatch: 'linear-gradient(135deg,#e8f6ff,#f7fafc 55%,#a6d1c8)'
    },
    {
      id: 'oslo',
      cat: 'instagram',
      name: 'Oslo',
      desc: 'Minimal desaturated brights',
      css: 'brightness(1.09) contrast(0.96) saturate(0.72)',
      swatch: 'linear-gradient(135deg,#eef2f5,#dde3e8 55%,#b8c0c7)'
    },
    {
      id: 'jakarta',
      cat: 'instagram',
      name: 'Jakarta',
      desc: 'Cozy faded vintage sepia',
      css: 'sepia(0.24) contrast(0.96) brightness(1.03) saturate(0.92)',
      swatch: 'linear-gradient(135deg,#ead8c2,#c9a98b 55%,#8f7259)'
    },
    {
      id: 'tokyo_ig',
      cat: 'instagram',
      name: 'Tokyo',
      desc: 'Sharp high-contrast B&W',
      css: 'grayscale(1) contrast(1.32) brightness(1.02)',
      swatch: 'linear-gradient(135deg,#18181b,#71717a 52%,#f4f4f5)'
    },
    {
      id: 'aden',
      cat: 'instagram',
      name: 'Aden',
      desc: 'Soft muted pastel wash',
      css: 'hue-rotate(-14deg) contrast(0.9) saturate(0.84) brightness(1.12)',
      swatch: 'linear-gradient(135deg,#f7dfe8,#e8e3f5 55%,#cfe2db)'
    },
    {
      id: 'crema',
      cat: 'instagram',
      name: 'Crema',
      desc: 'Creamy cohesive aesthetic',
      css: 'contrast(0.92) sepia(0.14) saturate(0.78) brightness(1.06)',
      swatch: 'linear-gradient(135deg,#f5ecdf,#e3d2bc 55%,#b5a088)'
    },
    // ── Pinterest & Film Aesthetics (7) ──
    {
      id: 'sony',
      cat: 'film',
      name: 'Sony Digicam',
      desc: '2000s cool flash & punch',
      css: 'contrast(1.16) saturate(1.12) brightness(1.06)',
      swatch: 'linear-gradient(135deg,#dceeff,#f5e4ff 52%,#7ca6c9)'
    },
    {
      id: 'gold200',
      cat: 'film',
      name: 'Kodak Gold 200',
      desc: 'Warm golden film + grain',
      css: 'contrast(0.98) saturate(1.12) sepia(0.16) brightness(1.04)',
      swatch: 'linear-gradient(135deg,#f7d9a8,#e8b07d 55%,#a69f84)'
    },
    {
      id: 'angel',
      cat: 'film',
      name: 'Soft Angel Glow',
      desc: 'Dreamy pastel bloom/halation',
      css: 'brightness(1.1) contrast(0.9) saturate(0.95)',
      swatch: 'linear-gradient(135deg,#fff4f8,#ffe6ee 50%,#e2f0ff)'
    },
    {
      id: 'coquette',
      cat: 'film',
      name: 'Coquette Pastel',
      desc: 'Airy rosy tint & lifted shadows',
      css: 'brightness(1.08) contrast(0.92) sepia(0.08) saturate(0.94)',
      swatch: 'linear-gradient(135deg,#ffdbe7,#fff0f5 55%,#e8d8df)'
    },
    {
      id: 'moody',
      cat: 'film',
      name: 'Dark Moody',
      desc: 'Quiet luxury deep shadows',
      css: 'contrast(1.2) brightness(0.92) saturate(0.76) sepia(0.08)',
      swatch: 'linear-gradient(135deg,#1d1f24,#4a4542 52%,#a89d91)'
    },
    {
      id: 'vhs',
      cat: 'film',
      name: 'VHS 98',
      desc: 'Scanlines, fade & RGB shift',
      css: 'contrast(0.94) sepia(0.2) saturate(1.18) brightness(1.02)',
      swatch: 'linear-gradient(135deg,#5a3c4f,#d9a18e 50%,#74a8a4)'
    },
    {
      id: 'minimal',
      cat: 'film',
      name: 'Clean Minimal',
      desc: 'Bright natural white balance',
      css: 'brightness(1.05) contrast(1.04) saturate(0.96)',
      swatch: 'linear-gradient(135deg,#ffffff,#f0f2f5 55%,#dce1e7)'
    }
  ];

  // ── 54 Crisp Inline SVG & Styled Badge Stickers ──────────────────────────
  const STICKER_LIB = {
    coquette: [
      { id: 'c_bow', label: 'Pink Bow', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 40 C26 18 6 20 8 40 C10 56 26 56 40 40Z" fill="#ff9ebe" stroke="#c95b7f" stroke-width="3"/><path d="M40 40 C54 18 74 20 72 40 C70 56 54 56 40 40Z" fill="#ff9ebe" stroke="#c95b7f" stroke-width="3"/><path d="M36 44 L22 70 L32 66 L38 72 L40 48Z" fill="#ffb8cf" stroke="#c95b7f" stroke-width="2.5" stroke-linejoin="round"/><path d="M44 44 L58 70 L48 66 L42 72 L40 48Z" fill="#ffb8cf" stroke="#c95b7f" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="40" cy="40" rx="8" ry="7" fill="#ffd6e5" stroke="#c95b7f" stroke-width="3"/></svg>` },
      { id: 'c_ribbon', label: 'Satin Ribbon', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M12 28 C28 14 52 14 68 28 C54 34 26 34 12 28Z" fill="#ffc4da" stroke="#b85376" stroke-width="2.5"/><path d="M32 30 Q40 48 20 68 L30 63 L36 70 Q42 48 40 31Z" fill="#ffa3c4" stroke="#b85376" stroke-width="2.5"/><path d="M48 30 Q40 48 60 68 L50 63 L44 70 Q38 48 40 31Z" fill="#ffa3c4" stroke="#b85376" stroke-width="2.5"/><circle cx="40" cy="30" r="6" fill="#fff0f5" stroke="#b85376" stroke-width="2.5"/></svg>` },
      { id: 'c_wings', label: 'Angel Wings', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M38 44 C28 24 8 20 6 34 C12 36 16 40 12 44 C20 46 22 50 19 54 C28 54 34 52 38 44Z" fill="#ffffff" stroke="#d8a3b8" stroke-width="2.5" stroke-linejoin="round"/><path d="M42 44 C52 24 72 20 74 34 C68 36 64 40 68 44 C60 46 58 50 61 54 C52 54 46 52 42 44Z" fill="#ffffff" stroke="#d8a3b8" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 48 C34 40 34 34 40 38 C46 34 46 40 40 48Z" fill="#ffb3cb"/></svg>` },
      { id: 'c_pearl_heart', label: 'Pearl Heart', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 66 C16 50 10 30 24 20 C32 14 38 20 40 26 C42 20 48 14 56 20 C70 30 64 50 40 66Z" fill="#ffd9e6" stroke="#c96b89" stroke-width="3"/><circle cx="24" cy="24" r="4" fill="#fff"/><circle cx="32" cy="19" r="3.5" fill="#fff"/><circle cx="56" cy="24" r="4" fill="#fff"/><circle cx="61" cy="36" r="3.5" fill="#fff"/><circle cx="40" cy="64" r="4" fill="#fff"/><circle cx="19" cy="36" r="3.5" fill="#fff"/></svg>` },
      { id: 'c_strawberry', label: 'Strawberry', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 68 C20 62 16 40 24 28 C31 20 49 20 56 28 C64 40 60 62 40 68Z" fill="#ff738f" stroke="#b53854" stroke-width="3"/><path d="M26 26 Q34 16 40 22 Q46 16 54 26 Q40 32 26 26Z" fill="#8ad18d" stroke="#47804a" stroke-width="2.5"/><path d="M40 16 L40 22" stroke="#47804a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="38" r="2" fill="#ffe6ec"/><circle cx="44" cy="36" r="2" fill="#ffe6ec"/><circle cx="38" cy="48" r="2" fill="#ffe6ec"/><circle cx="49" cy="48" r="2" fill="#ffe6ec"/><circle cx="31" cy="54" r="2" fill="#ffe6ec"/></svg>` },
      { id: 'c_sakura', label: 'Cherry Blossom', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><g fill="#ffc7dc" stroke="#d16c91" stroke-width="2.2"><path d="M40 38 C30 22 30 8 40 14 C50 8 50 22 40 38Z"/><path d="M40 38 C56 28 70 28 64 38 C70 48 56 48 40 38Z"/><path d="M40 38 C50 54 50 68 40 62 C30 68 30 54 40 38Z"/><path d="M40 38 C24 48 10 48 16 38 C10 28 24 28 40 38Z"/></g><circle cx="40" cy="38" r="7" fill="#ffe57f" stroke="#d18b42" stroke-width="2"/></svg>` },
      { id: 'c_bunny', label: 'Cute Bunny', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><ellipse cx="29" cy="24" rx="7" ry="18" transform="rotate(-10 29 24)" fill="#fff" stroke="#c995a7" stroke-width="2.8"/><ellipse cx="51" cy="24" rx="7" ry="18" transform="rotate(10 51 24)" fill="#fff" stroke="#c995a7" stroke-width="2.8"/><ellipse cx="29" cy="25" rx="3.2" ry="11" transform="rotate(-10 29 25)" fill="#ffc5d8"/><ellipse cx="51" cy="25" rx="3.2" ry="11" transform="rotate(10 51 25)" fill="#ffc5d8"/><circle cx="40" cy="50" r="21" fill="#fff" stroke="#c995a7" stroke-width="2.8"/><circle cx="32" cy="48" r="2.8" fill="#5c3945"/><circle cx="48" cy="48" r="2.8" fill="#5c3945"/><ellipse cx="26" cy="54" rx="4" ry="2.2" fill="#ffc2d6"/><ellipse cx="54" cy="54" rx="4" ry="2.2" fill="#ffc2d6"/><path d="M37 54 Q40 58 43 54" fill="none" stroke="#c96b89" stroke-width="2.2" stroke-linecap="round"/></svg>` },
      { id: 'c_cloud', label: 'Fluffy Cloud', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M22 56 H60 C69 56 72 44 63 40 C63 26 48 22 41 31 C33 24 19 30 20 41 C11 43 13 56 22 56Z" fill="#fff" stroke="#9ec4e6" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="46" r="2.2" fill="#6b8eb0"/><circle cx="48" cy="46" r="2.2" fill="#6b8eb0"/><path d="M37 50 Q40 53 43 50" fill="none" stroke="#6b8eb0" stroke-width="2" stroke-linecap="round"/></svg>` },
      { id: 'c_star', label: 'Pastel Star', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 10 L48 30 L70 31 L53 45 L58 66 L40 54 L22 66 L27 45 L10 31 L32 30 Z" fill="#ffe68c" stroke="#d99f41" stroke-width="3" stroke-linejoin="round"/><circle cx="33" cy="36" r="3" fill="#fff" opacity="0.8"/></svg>` },
      { id: 'c_sparkles', label: 'Sparkle Trio', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M36 12 L42 32 L62 38 L42 44 L36 64 L30 44 L10 38 L30 32 Z" fill="#ffb8d1" stroke="#cf698d" stroke-width="2.4"/><path d="M60 12 L63 21 L72 24 L63 27 L60 36 L57 27 L48 24 L57 21 Z" fill="#ffe899" stroke="#d69c3c" stroke-width="2"/><path d="M58 48 L60 54 L66 56 L60 58 L58 64 L56 58 L50 56 L56 54 Z" fill="#bae0ff" stroke="#5c9ed6" stroke-width="2"/></svg>` },
      { id: 'c_cherries', label: 'Cherry Pair', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M26 52 Q32 24 46 14 Q52 34 54 52" fill="none" stroke="#4f8f53" stroke-width="3.2" stroke-linecap="round"/><path d="M46 14 Q62 12 64 24 Q52 28 46 14Z" fill="#86cf8a" stroke="#4f8f53" stroke-width="2.2"/><circle cx="26" cy="54" r="14" fill="#ff5476" stroke="#b32445" stroke-width="3"/><circle cx="54" cy="54" r="14" fill="#ff5476" stroke="#b32445" stroke-width="3"/><circle cx="21" cy="49" r="3.2" fill="#fff" opacity="0.8"/><circle cx="49" cy="49" r="3.2" fill="#fff" opacity="0.8"/></svg>` },
      { id: 'c_butterfly', label: 'Butterfly', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M38 40 C20 12 6 24 12 42 C6 54 20 68 38 44Z" fill="#ffc9e6" stroke="#b86694" stroke-width="2.5"/><path d="M42 40 C60 12 74 24 68 42 C74 54 60 68 42 44Z" fill="#cfe4ff" stroke="#5c88bd" stroke-width="2.5"/><rect x="37" y="28" width="6" height="28" rx="3" fill="#6b4b5e"/><path d="M38 28 Q32 18 28 18 M42 28 Q48 18 52 18" fill="none" stroke="#6b4b5e" stroke-width="2" stroke-linecap="round"/></svg>` },
      { id: 'c_lace_heart', label: 'Lace Heart', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 66 C16 50 10 30 24 20 C32 14 38 20 40 26 C42 20 48 14 56 20 C70 30 64 50 40 66Z" fill="#fff5f8" stroke="#d97595" stroke-width="4" stroke-dasharray="4 4"/><path d="M40 58 C23 46 19 32 28 26 C34 22 38 26 40 31 C42 26 46 22 52 26 C61 32 57 46 40 58Z" fill="#ff9ebe"/></svg>` },
      { id: 'c_daisy', label: 'Daisy', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><g fill="#ffffff" stroke="#d9c6b0" stroke-width="2"><ellipse cx="40" cy="19" rx="8" ry="13"/><ellipse cx="40" cy="61" rx="8" ry="13"/><ellipse cx="19" cy="40" rx="13" ry="8"/><ellipse cx="61" cy="40" rx="13" ry="8"/><ellipse cx="25" cy="25" rx="8" ry="12" transform="rotate(-45 25 25)"/><ellipse cx="55" cy="55" rx="8" ry="12" transform="rotate(-45 55 55)"/><ellipse cx="55" cy="25" rx="8" ry="12" transform="rotate(45 55 25)"/><ellipse cx="25" cy="55" rx="8" ry="12" transform="rotate(45 25 55)"/></g><circle cx="40" cy="40" r="11" fill="#ffd95c" stroke="#c99326" stroke-width="2"/></svg>` },
      { id: 'c_moon', label: 'Moon & Star', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M48 16 A26 26 0 1 0 64 56 A21 21 0 1 1 48 16Z" fill="#fff0a6" stroke="#cfa142" stroke-width="3" stroke-linejoin="round"/><path d="M56 24 L58 30 L64 32 L58 34 L56 40 L54 34 L48 32 L54 30 Z" fill="#ffb8d1"/></svg>` },
      { id: 'c_blush_heart', label: 'Blush Heart', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 66 C14 48 8 28 24 18 C32 13 38 19 40 26 C42 19 48 13 56 18 C72 28 66 48 40 66Z" fill="#ff7aa2"/><path d="M26 26 Q30 22 35 25" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.85"/></svg>` },
      { id: 'c_rose', label: 'Sweet Rose', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 68 L40 42" stroke="#5b9158" stroke-width="4" stroke-linecap="round"/><path d="M40 54 Q26 48 24 58 Q34 62 40 54Z" fill="#89c987" stroke="#477a45" stroke-width="2"/><circle cx="40" cy="30" r="16" fill="#ff8fb1" stroke="#b54368" stroke-width="2.5"/><path d="M32 30 C32 22 48 22 48 30 C48 38 35 38 35 32" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>` },
      { id: 'c_bear', label: 'Cute Bear', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="22" cy="24" r="9" fill="#d9b492" stroke="#7d5639" stroke-width="2.8"/><circle cx="58" cy="24" r="9" fill="#d9b492" stroke="#7d5639" stroke-width="2.8"/><circle cx="40" cy="44" r="24" fill="#e6c6a8" stroke="#7d5639" stroke-width="2.8"/><ellipse cx="40" cy="52" rx="10" ry="8" fill="#fff5eb"/><circle cx="31" cy="40" r="2.8" fill="#4f3320"/><circle cx="49" cy="40" r="2.8" fill="#4f3320"/><ellipse cx="40" cy="49" rx="3.4" ry="2.4" fill="#5e3c24"/><path d="M36 55 Q40 58 44 55" fill="none" stroke="#5e3c24" stroke-width="2" stroke-linecap="round"/></svg>` }
    ],
    y2k: [
      { id: 'y_chrome_heart', label: 'Chrome Heart', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="ch1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff"/><stop offset="45%" stop-color="#a8b9cf"/><stop offset="70%" stop-color="#eef5ff"/><stop offset="100%" stop-color="#5c6f8a"/></linearGradient></defs><path d="M40 66 C14 48 8 28 24 18 C32 13 38 19 40 26 C42 19 48 13 56 18 C72 28 66 48 40 66Z" fill="url(#ch1)" stroke="#2c3e58" stroke-width="3"/><path d="M25 26 Q31 20 36 25" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>` },
      { id: 'y_cyber_star', label: 'Cyber 4-pt Star', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="cs1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff"/><stop offset="50%" stop-color="#b8cbe2"/><stop offset="100%" stop-color="#5b7394"/></linearGradient></defs><path d="M40 4 Q44 34 76 40 Q44 46 40 76 Q36 46 4 40 Q36 34 40 4Z" fill="url(#cs1)" stroke="#24344c" stroke-width="2.6"/></svg>` },
      { id: 'y_tribal_star', label: 'Tribal Star', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 6 L47 28 L72 18 L52 38 L74 52 L48 48 L44 74 L35 50 L10 60 L28 40 L8 24 L33 28 Z" fill="#1e293b" stroke="#cbd5e1" stroke-width="2.2" stroke-linejoin="round"/></svg>` },
      { id: 'y_barb_heart', label: 'Barbed Heart', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 66 C15 48 9 28 24 19 C32 14 38 20 40 26 C42 20 48 14 56 19 C71 28 65 48 40 66Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="3"/><path d="M8 46 Q40 24 72 36" fill="none" stroke="#1e293b" stroke-width="3.2"/><path d="M22 33 L26 42 M40 27 L42 36 M58 31 L55 40" stroke="#1e293b" stroke-width="2.6" stroke-linecap="round"/></svg>` },
      { id: 'y_smiley', label: 'Smiley Face', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" fill="#ffe14d" stroke="#1c1c1e" stroke-width="3.5"/><ellipse cx="30" cy="33" rx="3.8" ry="6.2" fill="#1c1c1e"/><ellipse cx="50" cy="33" rx="3.8" ry="6.2" fill="#1c1c1e"/><path d="M24 46 Q40 62 56 46" fill="none" stroke="#1c1c1e" stroke-width="3.6" stroke-linecap="round"/></svg>` },
      { id: 'y_melt_smile', label: 'Acid Smile', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M12 38 A28 28 0 1 1 68 38 C68 58 64 70 58 70 C54 70 54 58 48 58 C42 58 42 66 36 66 C30 66 30 56 24 56 C18 56 12 50 12 38Z" fill="#a8ff60" stroke="#1c1c1e" stroke-width="3"/><circle cx="30" cy="33" r="3.5" fill="#1c1c1e"/><circle cx="50" cy="33" r="3.5" fill="#1c1c1e"/><path d="M26 44 Q40 54 54 44" fill="none" stroke="#1c1c1e" stroke-width="3.2" stroke-linecap="round"/></svg>` },
      { id: 'y_bolt', label: 'Lightning Bolt', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M46 6 L18 44 H38 L32 74 L62 34 H42 Z" fill="#70b7ff" stroke="#1b2b44" stroke-width="3" stroke-linejoin="round"/></svg>` },
      { id: 'y_flag', label: 'Checkered Flag', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M18 14 V68" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><rect x="20" y="16" width="44" height="30" rx="2" fill="#fff" stroke="#1e293b" stroke-width="2.5"/><path d="M20 16h11v10H20zM42 16h11v10H42zM31 26h11v10H31zM53 26h11v10H53zM20 36h11v10H20zM42 36h11v10H42z" fill="#1e293b"/></svg>` },
      { id: 'y_8ball', label: '8-Ball', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" fill="#18181b" stroke="#64748b" stroke-width="2.5"/><circle cx="30" cy="24" r="9" fill="#ffffff" opacity="0.22"/><circle cx="40" cy="42" r="14" fill="#ffffff"/><text x="40" y="48" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="19" fill="#18181b">8</text></svg>` },
      { id: 'y_headphones', label: 'Headphones', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M18 46 V38 A22 22 0 0 1 62 38 V46" fill="none" stroke="#334155" stroke-width="6" stroke-linecap="round"/><rect x="12" y="40" width="14" height="24" rx="7" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.5"/><rect x="54" y="40" width="14" height="24" rx="7" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.5"/></svg>` },
      { id: 'y_alien', label: 'Cyber Alien', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M40 70 C20 58 14 38 18 24 C22 10 58 10 62 24 C66 38 60 58 40 70Z" fill="#9df7a8" stroke="#1f3b28" stroke-width="3"/><ellipse cx="30" cy="38" rx="7" ry="10" transform="rotate(-22 30 38)" fill="#18181b"/><ellipse cx="50" cy="38" rx="7" ry="10" transform="rotate(22 50 38)" fill="#18181b"/><circle cx="28" cy="34" r="2" fill="#fff"/><circle cx="48" cy="34" r="2" fill="#fff"/></svg>` },
      { id: 'y_flame', label: 'Silver Flame', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="fl1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9bd6ff"/><stop offset="100%" stop-color="#2c63d6"/></linearGradient></defs><path d="M42 8 C54 24 64 34 62 50 C60 64 50 70 40 70 C26 70 18 60 18 46 C18 36 26 28 30 22 C30 30 36 32 36 24 C38 16 40 12 42 8Z" fill="url(#fl1)" stroke="#1b2d52" stroke-width="2.6"/><path d="M40 66 C32 66 28 60 28 52 C28 46 34 40 40 32 C46 40 52 46 52 52 C52 60 48 66 40 66Z" fill="#eef7ff"/></svg>` },
      { id: 'y_cd', label: 'CD Disc', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="cdg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d8f0ff"/><stop offset="30%" stop-color="#f7d6ff"/><stop offset="60%" stop-color="#d6ffe7"/><stop offset="100%" stop-color="#c4d6f5"/></linearGradient></defs><circle cx="40" cy="40" r="30" fill="url(#cdg)" stroke="#475569" stroke-width="2.5"/><path d="M40 40 L20 18 A30 30 0 0 1 42 10 Z" fill="#fff" opacity="0.55"/><circle cx="40" cy="40" r="11" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><circle cx="40" cy="40" r="5" fill="#fff"/></svg>` },
      { id: 'y_phone', label: 'Flip Phone', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect x="24" y="10" width="32" height="30" rx="6" fill="#d8e3f2" stroke="#2c3e58" stroke-width="2.8"/><rect x="29" y="15" width="22" height="18" rx="3" fill="#63a4ff" stroke="#2c3e58" stroke-width="2"/><rect x="24" y="40" width="32" height="30" rx="6" fill="#eef4fc" stroke="#2c3e58" stroke-width="2.8"/><path d="M32 48h16M32 54h16M32 60h16" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/></svg>` },
      { id: 'y_pixel_heart', label: 'Pixel Heart', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M18 22h14v8h16v-8h14v14h-6v8h-8v8h-8v8h-8v-8h-8v-8h-6z" fill="#ff4f8b" stroke="#1f1f24" stroke-width="3" stroke-linejoin="miter"/><rect x="22" y="26" width="6" height="6" fill="#fff" opacity="0.8"/></svg>` },
      { id: 'y_yinyang', label: 'Yin Yang', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><circle cx="40" cy="40" r="30" fill="#ffffff" stroke="#1e293b" stroke-width="3"/><path d="M40 10 A30 30 0 0 1 40 70 A15 15 0 0 1 40 40 A15 15 0 0 0 40 10Z" fill="#1e293b"/><circle cx="40" cy="25" r="5" fill="#1e293b"/><circle cx="40" cy="55" r="5" fill="#ffffff"/></svg>` },
      { id: 'y_crown', label: 'Chrome Crown', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path d="M14 58 L12 24 L28 38 L40 18 L52 38 L68 24 L66 58 Z" fill="#dbe6f5" stroke="#2c3e58" stroke-width="3" stroke-linejoin="round"/><rect x="14" y="54" width="52" height="8" rx="3" fill="#9fb2cc" stroke="#2c3e58" stroke-width="2.5"/></svg>` },
      { id: 'y_orbit', label: 'Orbit Ring', svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><ellipse cx="40" cy="40" rx="32" ry="12" transform="rotate(-24 40 40)" fill="none" stroke="#3b78d8" stroke-width="3.2"/><circle cx="40" cy="40" r="14" fill="#d8e8ff" stroke="#1e293b" stroke-width="2.8"/><path d="M62 18 L64 23 L69 25 L64 27 L62 32 L60 27 L55 25 L60 23 Z" fill="#1e293b"/></svg>` }
    ],
    badges: [
      { id: 'b_est', label: 'EST. 2026', text: 'EST. 2026', bg: '#18181b', fg: '#ffffff', border: '#18181b', font: 'mono' },
      { id: 'b_grid', label: 'OFF THE GRID', text: 'OFF THE GRID', bg: '#f4f1ea', fg: '#262626', border: '#262626', font: 'mono' },
      { id: 'b_main', label: 'MAIN CHARACTER', text: 'MAIN CHARACTER', bg: '#ffe0ec', fg: '#9c3658', border: '#d97899', font: 'sans' },
      { id: 'b_pov', label: 'POV:', text: 'POV: US', bg: '#e0eeff', fg: '#1e4b85', border: '#6ca0de', font: 'sans' },
      { id: 'b_limited', label: 'LIMITED EDITION', text: 'LIMITED EDITION', bg: '#1c2a3f', fg: '#e2ecfa', border: '#9fb3cc', font: 'mono' },
      { id: 'b_xoxo', label: 'XOXO', text: 'XOXO ♥', bg: '#ff7aa2', fg: '#ffffff', border: '#ff7aa2', font: 'sans' },
      { id: 'b_core', label: 'CORE MEMORY', text: 'CORE MEMORY', bg: '#e5efd9', fg: '#39522e', border: '#7f9e70', font: 'sans' },
      { id: 'b_vibes', label: '100% VIBES', text: '100% VIBES', bg: '#ccf0ff', fg: '#0c4f73', border: '#38a6de', font: 'sans' },
      { id: 'b_approved', label: 'APPROVED', text: 'APPROVED ✓', bg: '#ffffff', fg: '#d9486c', border: '#d9486c', font: 'mono' },
      { id: 'b_nobad', label: 'NO BAD VIBES', text: 'NO BAD VIBES', bg: '#23262b', fg: '#d4f5a6', border: '#23262b', font: 'sans' },
      { id: 'b_digital', label: 'DIGITAL MEMORIES', text: 'DIGITAL MEMORIES', bg: '#edf2f7', fg: '#24354d', border: '#9fb2cc', font: 'mono' },
      { id: 'b_kisses', label: 'KISSES', text: 'KISSES ✿', bg: '#fff0f5', fg: '#b8466c', border: '#e396b0', font: 'serif' },
      { id: 'b_archive', label: "ARCHIVE '26", text: "ARCHIVE '26", bg: '#efe7d8', fg: '#4a3d2d', border: '#8f7c64', font: 'mono' },
      { id: 'b_soft', label: 'SOFT ERA', text: 'SOFT ERA', bg: '#fde8f0', fg: '#8f4460', border: '#f0b6c9', font: 'serif' },
      { id: 'b_iconic', label: 'ICONIC', text: '★ ICONIC', bg: '#2c3e58', fg: '#ffffff', border: '#b8cbe2', font: 'sans' },
      { id: 'b_booth', label: 'PHOTO BOOTH', text: 'PHOTO BOOTH', bg: '#ffffff', fg: '#1e1e22', border: '#1e1e22', font: 'mono' },
      { id: 'b_barcode', label: 'BARCODE', text: '|||| || ||| |||| 26', bg: '#faf8f1', fg: '#1f1f1f', border: '#1f1f1f', font: 'mono' },
      { id: 'b_date', label: 'DATE STAMP', text: formatRetroDate(new Date()), bg: '#18181b', fg: '#ff9e44', border: '#18181b', font: 'mono' }
    ]
  };

  function formatRetroDate(d) {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yy = d.getFullYear();
    return `${dd}.${mm}.${yy}`;
  }

  function findStickerDef(id) {
    for (const cat of Object.keys(STICKER_LIB)) {
      const found = STICKER_LIB[cat].find((s) => s.id === id);
      if (found) return { ...found, category: cat };
    }
    return null;
  }

  // ── App State ────────────────────────────────────────────────────────────
  const state = {
    theme: localStorage.getItem(STORAGE_THEME) || 'coquette',
    view: 'booth',
    layout: 4, // 1, 2, 3, 4
    activeSlot: 0,
    timerSec: 3,
    mirrored: true,
    facingMode: 'user',
    stream: null,
    isCapturing: false,
    photos: [null, null, null, null], // Array of downscaled HTMLCanvasElement (or null)
    filter: 'original',
    filterIntensity: 100,
    frame: 'classic',
    customColorA: '#ffd6e6',
    customColorB: '#d9eeff',
    customMode: 'gradient', // 'solid' | 'gradient'
    caption: 'aura booth memories',
    captionFont: 'hand', // 'hand' | 'serif' | 'mono' | 'clean'
    showDate: true,
    photoRadius: 8,
    stickers: [], // { uid, id, x (0..1), y (0..1), scale, rot, flipX }
    selectedStickerUid: null,
    activeStickerCat: 'coquette',
    activeFilterCat: 'all',
    soundEnabled: localStorage.getItem(STORAGE_SOUND) !== '0',
    softGlow: 0,
    compareUsed: false,
    isComparingStrip: false,
    isComparingNc: false,
    drawMode: false,
    doodleColor: '#ffffff',
    doodleSize: 5,
    stripStrokes: [],
    ncStrokes: [],
    overlayTextFont: 'hand',
    overlayTextColor: '#ffffff',
    ncTexts: [],
    selectedNcTextUid: null,
    musicDraft: {
      title: 'Tu Chahiye',
      artist: 'Atif Aslam',
      coverPreset: 'vinyl',
      coverDataUrl: null,
      progress: 34,
      style: 'glass'
    },
    ncRatio: '4:5',
    ncTimerSec: 3,
    ncDate: false,
    ncVignette: false,
    ncGrain: false,
    ncPhoto: null,
    dateString: formatRetroDate(new Date())
  };

  // Filtered canvas cache keyed by slotIndex + filter + intensity
  let filteredCache = new Map();
  let stickerImgCache = new Map();
  let uidCounter = 1;
  let lastStripMetrics = { w: 600, h: 1720 };

  // ── DOM References ───────────────────────────────────────────────────────
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  const els = {
    html: document.documentElement,
    metaTheme: $('#metaThemeColor'),
    screenFlash: $('#screenFlash'),
    galleryMulti: $('#galleryInputMulti'),
    gallerySingle: $('#galleryInputSingle'),
    ncGalleryInput: $('#ncGalleryInput'),
    navBtns: $$('.mode-btn'),
    themePills: $$('.theme-pill'),
    vaultCount: $('#vaultCount'),
    workspaceGrid: $('#workspaceGrid'),
    viewBooth: $('#viewBooth'),
    viewStudio: $('#viewStudio'),
    viewNormalCam: $('#viewNormalCam'),
    viewVault: $('#viewVault'),
    layoutBtns: $$('[data-layout]'),
    timerBtns: $$('[data-timer]'),
    cameraVideo: $('#cameraVideo'),
    cameraFallback: $('#cameraFallback'),
    fallbackTitle: $('#fallbackTitle'),
    fallbackDesc: $('#fallbackDesc'),
    liveDot: $('#liveDot'),
    camStateText: $('#camStateText'),
    targetSlotHud: $('#targetSlotHud'),
    countdownOverlay: $('#countdownOverlay'),
    countdownNum: $('#countdownNum'),
    btnStartCamInline: $('#btnStartCamInline'),
    btnPickGalleryInline: $('#btnPickGalleryInline'),
    btnLoadDemoInline: $('#btnLoadDemoInline'),
    btnMirrorToggle: $('#btnMirrorToggle'),
    btnFlipCam: $('#btnFlipCam'),
    btnSnapSingle: $('#btnSnapSingle'),
    btnAutoShoot: $('#btnAutoShoot'),
    btnPickGallery: $('#btnPickGallery'),
    btnGoStudio: $('#btnGoStudio'),
    btnClearPhotos: $('#btnClearPhotos'),
    boothFilterBar: $('#boothFilterBar'),
    boothFilterCatBtns: $$('#boothFilterCats [data-fcat]'),
    studioFilterCatBtns: $$('#studioFilterCats [data-fcat]'),
    ncFilterCatBtns: $$('#ncFilterCats [data-fcat]'),
    activeFilterLabel: $('#activeFilterLabel'),
    slotsGrid: $('#slotsGrid'),
    studioTabBtns: $$('.studio-tab-btn'),
    studioPanes: $$('.studio-pane'),
    framesGrid: $('#framesGrid'),
    customColorA: $('#customColorA'),
    customColorB: $('#customColorB'),
    btnApplyCustomSolid: $('#btnApplyCustomSolid'),
    btnApplyCustomGrad: $('#btnApplyCustomGrad'),
    gradientPresets: $('#gradientPresets'),
    studioFiltersGrid: $('#studioFiltersGrid'),
    filterIntensity: $('#filterIntensity'),
    filterIntensityVal: $('#filterIntensityVal'),
    stickerCatBtns: $$('[data-scat]'),
    stickerGrid: $('#stickerGrid'),
    stickerInspector: $('#stickerInspector'),
    btnStickerFlip: $('#btnStickerFlip'),
    btnStickerFront: $('#btnStickerFront'),
    btnStickerDup: $('#btnStickerDup'),
    btnStickerDel: $('#btnStickerDel'),
    stickerScaleSlider: $('#stickerScaleSlider'),
    stickerScaleVal: $('#stickerScaleVal'),
    stickerRotSlider: $('#stickerRotSlider'),
    stickerRotVal: $('#stickerRotVal'),
    btnClearStickers: $('#btnClearStickers'),
    captionInput: $('#captionInput'),
    captionFontBtns: $$('[data-cfont]'),
    toggleDateStamp: $('#toggleDateStamp'),
    dateStampPreview: $('#dateStampPreview'),
    photoRadiusSlider: $('#photoRadiusSlider'),
    photoRadiusVal: $('#photoRadiusVal'),
    stripStage: $('#stripStage'),
    stripCanvas: $('#stripCanvas'),
    stickerLayer: $('#stickerLayer'),
    stripMetaLabel: $('#stripMetaLabel'),
    btnDownloadHD: $('#btnDownloadHD'),
    btnDownloadHDStudio: $('#btnDownloadHDStudio'),
    btnSaveVault: $('#btnSaveVault'),
    btnSaveVaultStudio: $('#btnSaveVaultStudio'),
    vaultGrid: $('#vaultGrid'),
    btnClearVault: $('#btnClearVault'),
    toastContainer: $('#toastContainer'),
    // Normal Cam refs
    normalViewport: $('#normalViewport'),
    normalVideo: $('#normalVideo'),
    normalPreviewCanvas: $('#normalPreviewCanvas'),
    ncVignetteOverlay: $('#ncVignetteOverlay'),
    ncGrainOverlay: $('#ncGrainOverlay'),
    ncDateOverlay: $('#ncDateOverlay'),
    ncLiveDot: $('#ncLiveDot'),
    ncStateText: $('#ncStateText'),
    ncFilterHud: $('#ncFilterHud'),
    ncFallback: $('#ncFallback'),
    ncCountdownOverlay: $('#ncCountdownOverlay'),
    ncCountdownNum: $('#ncCountdownNum'),
    ncRatioBtns: $$('[data-nc-ratio]'),
    ncTimerBtns: $$('[data-nc-timer]'),
    btnNcStartCam: $('#btnNcStartCam'),
    btnNcPickGallery: $('#btnNcPickGallery'),
    btnNcLoadDemo: $('#btnNcLoadDemo'),
    btnNcGalleryTop: $('#btnNcGalleryTop'),
    btnNcMirror: $('#btnNcMirror'),
    btnNcFlip: $('#btnNcFlip'),
    btnNcSnap: $('#btnNcSnap'),
    btnNcRetake: $('#btnNcRetake'),
    btnNcSaveHD: $('#btnNcSaveHD'),
    btnNcSendStrip: $('#btnNcSendStrip'),
    btnNcToggleDate: $('#btnNcToggleDate'),
    btnNcToggleVignette: $('#btnNcToggleVignette'),
    btnNcToggleGrain: $('#btnNcToggleGrain'),
    ncFilterIntensity: $('#ncFilterIntensity'),
    ncFilterIntensityVal: $('#ncFilterIntensityVal'),
    ncActiveFilterLabel: $('#ncActiveFilterLabel'),
    ncFiltersGrid: $('#ncFiltersGrid'),
    // New Core Editing Feature refs
    softGlowSlider: $('#softGlowSlider'),
    softGlowVal: $('#softGlowVal'),
    ncSoftGlowSlider: $('#ncSoftGlowSlider'),
    ncSoftGlowVal: $('#ncSoftGlowVal'),
    stripCompareHint: $('#stripCompareHint'),
    ncCompareHint: $('#ncCompareHint'),
    stripDoodleCanvas: $('#stripDoodleCanvas'),
    ncDoodleCanvas: $('#ncDoodleCanvas'),
    ncTextLayer: $('#ncTextLayer'),
    overlayTextInput: $('#overlayTextInput'),
    btnAddStripText: $('#btnAddStripText'),
    overlayFontBtns: $$('#overlayFontRow [data-tfont]'),
    overlayColorBtns: $$('#overlayColorRow [data-tcolor]'),
    btnStripDrawToggle: $('#btnStripDrawToggle'),
    btnQuickDrawStrip: $('#btnQuickDrawStrip'),
    stripDrawColorBtns: $$('#stripDrawColorRow [data-dcolor]'),
    brushSizeSlider: $('#brushSizeSlider'),
    brushSizeVal: $('#brushSizeVal'),
    btnStripDoodleUndo: $('#btnStripDoodleUndo'),
    btnStripDoodleClear: $('#btnStripDoodleClear'),
    btnNcDrawToggle: $('#btnNcDrawToggle'),
    ncTextInput: $('#ncTextInput'),
    btnNcAddText: $('#btnNcAddText'),
    btnNcDoodleUndo: $('#btnNcDoodleUndo'),
    btnNcDoodleClear: $('#btnNcDoodleClear'),
    // Social & Sharing Feature refs
    btnSoundToggle: $('#btnSoundToggle'),
    btnNcSoundToggle: $('#btnNcSoundToggle'),
    btnSaveStory: $('#btnSaveStory'),
    btnSaveStoryStudio: $('#btnSaveStoryStudio'),
    btnCopyRecipe: $('#btnCopyRecipe'),
    recipeInput: $('#recipeInput'),
    btnPasteRecipe: $('#btnPasteRecipe'),
    // Music Widget & Reset All refs
    musicWidgetBuilder: $('#musicWidgetBuilder'),
    musicLivePreviewWrap: $('#musicLivePreviewWrap'),
    musicCoverInput: $('#musicCoverInput'),
    musicTitleInput: $('#musicTitleInput'),
    musicArtistInput: $('#musicArtistInput'),
    btnMusicUploadCover: $('#btnMusicUploadCover'),
    musicCoverPresetBtns: $$('#musicCoverPresets [data-mcover]'),
    musicProgressSlider: $('#musicProgressSlider'),
    musicTimeLabel: $('#musicTimeLabel'),
    musicStyleBtns: $$('#musicStyleRow [data-mstyle]'),
    btnDropMusicStrip: $('#btnDropMusicStrip'),
    btnDropMusicNormal: $('#btnDropMusicNormal'),
    btnResetAll: $('#btnResetAll'),
    resetConfirmWrap: $('#resetConfirmWrap'),
    btnResetConfirm: $('#btnResetConfirm'),
    btnResetCancel: $('#btnResetCancel')
  };

  // ── Toast Helper ─────────────────────────────────────────────────────────
  function showToast(msg) {
    els.toastContainer.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    els.toastContainer.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 240);
    }, 2000);
  }

  // ── Theme Switcher ───────────────────────────────────────────────────────
  function applyTheme(themeId) {
    const valid = THEME_META_COLORS[themeId] ? themeId : 'coquette';
    state.theme = valid;
    els.html.setAttribute('data-theme', valid);
    els.metaTheme.setAttribute('content', THEME_META_COLORS[valid]);
    localStorage.setItem(STORAGE_THEME, valid);
    els.themePills.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.themeSet === valid);
    });
  }

  // ── View Switcher ────────────────────────────────────────────────────────
  function setView(viewName) {
    state.view = viewName;
    document.body.dataset.activeView = viewName;
    els.navBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.view === viewName));

    els.viewNormalCam.classList.toggle('is-active', viewName === 'normal');
    els.viewVault.classList.toggle('is-active', viewName === 'vault');

    if (viewName === 'vault') {
      els.workspaceGrid.style.display = 'none';
      renderVault();
    } else if (viewName === 'normal') {
      els.workspaceGrid.style.display = 'none';
      syncStreamToActiveView();
      renderNormalCamPreview();
    } else {
      els.workspaceGrid.style.display = 'grid';
      els.viewBooth.classList.toggle('is-active', viewName === 'booth');
      els.viewStudio.classList.toggle('is-active', viewName === 'studio');
      syncStreamToActiveView();
    }
  }

  function syncStreamToActiveView() {
    if (!state.stream) return;
    if (state.view === 'normal') {
      if (els.normalVideo.srcObject !== state.stream) {
        els.normalVideo.srcObject = state.stream;
      }
      els.normalVideo.classList.toggle('is-unmirrored', !state.mirrored);
      els.ncFallback.classList.toggle('is-hidden', true);
      els.ncLiveDot.classList.remove('is-off');
      els.ncStateText.textContent = state.ncPhoto ? 'Preview' : 'Live';
    } else {
      if (els.cameraVideo.srcObject !== state.stream) {
        els.cameraVideo.srcObject = state.stream;
      }
      els.cameraVideo.classList.toggle('is-unmirrored', !state.mirrored);
      els.cameraFallback.classList.add('is-hidden');
      els.liveDot.classList.remove('is-off');
      els.camStateText.textContent = 'Live';
    }
    updateVideoFilterCSS();
  }

  // ── WebRTC Camera Engine ─────────────────────────────────────────────────
  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      els.fallbackTitle.textContent = 'Camera unavailable';
      els.fallbackDesc.textContent = 'Your browser does not support live camera here — upload photos from your gallery or try sample shots.';
      els.cameraFallback.classList.remove('is-hidden');
      els.ncFallback.classList.remove('is-hidden');
      return false;
    }

    stopCamera();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: state.facingMode,
          width: { ideal: 1280 },
          height: { ideal: 960 }
        },
        audio: false
      });
      state.stream = stream;
      syncStreamToActiveView();
      return true;
    } catch (err) {
      els.fallbackTitle.textContent = 'Camera permission needed';
      els.fallbackDesc.textContent = 'Allow camera access to snap live photos, or pick existing photos from your gallery.';
      els.cameraFallback.classList.remove('is-hidden');
      els.liveDot.classList.add('is-off');
      els.camStateText.textContent = 'Camera Off';
      els.ncFallback.classList.remove('is-hidden');
      els.ncLiveDot.classList.add('is-off');
      els.ncStateText.textContent = 'Camera Off';
      return false;
    }
  }

  function stopCamera() {
    if (state.stream) {
      state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
    }
    els.cameraVideo.srcObject = null;
    els.normalVideo.srcObject = null;
    els.liveDot.classList.add('is-off');
    els.camStateText.textContent = 'Camera Off';
    els.ncLiveDot.classList.add('is-off');
    els.ncStateText.textContent = 'Camera Off';
  }

  function getIntensityScaledCSS(filterId, intensityPct) {
    const f = FILTERS.find((x) => x.id === filterId) || FILTERS[0];
    if (!f || f.id === 'original' || f.css === 'none' || intensityPct <= 0) return 'none';
    const amt = Math.max(0, Math.min(1, intensityPct / 100));
    if (amt >= 0.99) return f.css;
    // Scale each CSS filter function smoothly toward its neutral value (1 for contrast/brightness/saturate, 0 for sepia/grayscale/hue-rotate)
    return f.css.replace(/([a-z-]+)\((-?\d*\.?\d+)(deg)?\)/g, (_, fn, valStr, unit) => {
      const val = parseFloat(valStr);
      const isAdditive = fn === 'sepia' || fn === 'grayscale' || fn === 'hue-rotate';
      const neutral = isAdditive ? 0 : 1;
      const blended = neutral + (val - neutral) * amt;
      return `${fn}(${blended.toFixed(2)}${unit || ''})`;
    });
  }

  function updateVideoFilterCSS() {
    const baseCss = getIntensityScaledCSS(state.filter, state.filterIntensity);
    const glow = state.softGlow / 100;
    const glowCss = glow > 0
      ? `brightness(${(1 + glow * 0.08).toFixed(2)}) contrast(${(1 - glow * 0.05).toFixed(2)}) sepia(${(glow * 0.06).toFixed(2)})`
      : '';
    const css = [baseCss === 'none' ? '' : baseCss, glowCss].filter(Boolean).join(' ') || 'none';
    els.cameraVideo.style.filter = css;
    els.normalVideo.style.filter = css;
    const f = FILTERS.find((x) => x.id === state.filter) || FILTERS[0];
    const glowText = state.softGlow > 0 ? ` · Glow ${state.softGlow}%` : '';
    els.ncFilterHud.textContent = `${f.name} · ${state.filterIntensity}%${glowText}`;
  }

  // ── Lightweight Web Audio API Synth (Zero External MP3s) ─────────────────
  let audioCtx = null;
  function getAudioCtx() {
    if (!state.soundEnabled) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playCountdownBeep(isFinal = false) {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(isFinal ? 880 : 620, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(isFinal ? 0.14 : 0.09, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  function playShutterClick() {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Crisp filtered noise burst (mechanical leaf shutter)
    const bufSize = Math.floor(ctx.sampleRate * 0.065);
    const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.28));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.Q.setValueAtTime(1.1, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    // Subtle camera body thump
    const thump = ctx.createOscillator();
    const tGain = ctx.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(175, now);
    thump.frequency.exponentialRampToValueAtTime(58, now + 0.045);
    tGain.gain.setValueAtTime(0.14, now);
    tGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    thump.connect(tGain);
    tGain.connect(ctx.destination);
    thump.start(now);
    thump.stop(now + 0.055);
  }

  function syncSoundButtons() {
    const on = state.soundEnabled;
    [els.btnSoundToggle, els.btnNcSoundToggle].forEach((btn) => {
      if (!btn) return;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? 'Sound: On' : 'Muted';
    });
  }

  function triggerScreenFlash() {
    playShutterClick();
    els.screenFlash.classList.remove('is-flashing');
    void els.screenFlash.offsetWidth;
    els.screenFlash.classList.add('is-flashing');
  }

  function runCountdown(seconds, overlayEl = els.countdownOverlay, numEl = els.countdownNum) {
    return new Promise((resolve) => {
      if (seconds <= 0) {
        resolve();
        return;
      }
      let remaining = seconds;
      overlayEl.classList.add('is-visible');

      const tick = () => {
        numEl.textContent = String(remaining);
        numEl.classList.remove('pop');
        void numEl.offsetWidth;
        numEl.classList.add('pop');
        if (remaining <= 0) {
          overlayEl.classList.remove('is-visible');
          resolve();
          return;
        }
        playCountdownBeep(remaining === 1);
        remaining -= 1;
        setTimeout(tick, 760);
      };
      tick();
    });
  }

  function captureVideoFrameToCanvas() {
    const video = els.cameraVideo;
    if (!video || !video.videoWidth) return null;
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const scale = Math.min(1, MAX_PHOTO_DIM / Math.max(vw, vh));
    const cw = Math.round(vw * scale);
    const ch = Math.round(vh * scale);
    const c = document.createElement('canvas');
    c.width = cw;
    c.height = ch;
    const ctx = c.getContext('2d');
    if (state.mirrored && state.facingMode === 'user') {
      ctx.translate(cw, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, cw, ch);
    return c;
  }

  async function snapSingleSlot(slotIdx = state.activeSlot) {
    if (state.isCapturing) return;
    if (!state.stream) {
      const ok = await startCamera();
      if (!ok) return;
    }
    state.isCapturing = true;
    setCaptureButtonsDisabled(true);

    await runCountdown(state.timerSec);
    triggerScreenFlash();
    const snap = captureVideoFrameToCanvas();
    if (snap) {
      state.photos[slotIdx] = snap;
      clearFilteredSlot(slotIdx);
      showToast(`Captured shot ${slotIdx + 1}`);
      // Advance active slot to next empty slot if available
      const nextEmpty = state.photos.slice(0, state.layout).findIndex((p) => !p);
      if (nextEmpty !== -1) state.activeSlot = nextEmpty;
      renderSlotsUI();
      renderPreviewStrip();
    }

    state.isCapturing = false;
    setCaptureButtonsDisabled(false);
    updateSlotHud();
  }

  async function autoShootStrip() {
    if (state.isCapturing) return;
    if (!state.stream) {
      const ok = await startCamera();
      if (!ok) return;
    }
    state.isCapturing = true;
    setCaptureButtonsDisabled(true);

    for (let i = 0; i < state.layout; i++) {
      state.activeSlot = i;
      updateSlotHud();
      renderSlotsUI();
      await runCountdown(state.timerSec > 0 ? state.timerSec : 2);
      triggerScreenFlash();
      const snap = captureVideoFrameToCanvas();
      if (snap) {
        state.photos[i] = snap;
        clearFilteredSlot(i);
        renderSlotsUI();
        renderPreviewStrip();
      }
    }

    state.isCapturing = false;
    setCaptureButtonsDisabled(false);
    showToast('Strip complete! Switching to Studio');
    setView('studio');
  }

  function setCaptureButtonsDisabled(disabled) {
    els.btnSnapSingle.disabled = disabled;
    els.btnAutoShoot.disabled = disabled;
  }

  // ── Gallery Upload & Demo Generator (Memory-safe Downscaling) ────────────
  function fileToDownscaledCanvas(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, MAX_PHOTO_DIM / Math.max(img.width, img.height));
          const cw = Math.max(1, Math.round(img.width * scale));
          const ch = Math.max(1, Math.round(img.height * scale));
          const c = document.createElement('canvas');
          c.width = cw;
          c.height = ch;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, cw, ch);
          resolve(c);
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleMultiUpload(files) {
    if (!files || !files.length) return;
    const list = Array.from(files).slice(0, state.layout);
    for (let i = 0; i < list.length; i++) {
      const target = list.length === 1 ? state.activeSlot : i;
      try {
        state.photos[target] = await fileToDownscaledCanvas(list[i]);
        clearFilteredSlot(target);
      } catch (_) {
        showToast('Could not read one of the images');
      }
    }
    const nextEmpty = state.photos.slice(0, state.layout).findIndex((p) => !p);
    if (nextEmpty !== -1) state.activeSlot = nextEmpty;
    renderSlotsUI();
    renderPreviewStrip();
    updateSlotHud();
    showToast(`Loaded ${list.length} photo${list.length > 1 ? 's' : ''}`);
  }

  async function handleSingleUpload(file) {
    if (!file) return;
    try {
      state.photos[state.activeSlot] = await fileToDownscaledCanvas(file);
      clearFilteredSlot(state.activeSlot);
      renderSlotsUI();
      renderPreviewStrip();
      showToast(`Updated shot ${state.activeSlot + 1}`);
    } catch (_) {
      showToast('Could not load that photo');
    }
  }

  // Generate charming soft-film aesthetic demo canvases so users can explore frames immediately
  function loadSampleDemoShots() {
    const palettes = [
      { c1: '#ffd4e3', c2: '#fff0d9', c3: '#c8e4ff', label: '01 · golden hour', accent: '#e07a9c' },
      { c1: '#cce9ff', c2: '#e9f6ff', c3: '#d0f5e8', label: '02 · iced matcha', accent: '#3696cc' },
      { c1: '#e6e8d4', c2: '#f7efd8', c3: '#d7e3c6', label: '03 · cafe corner', accent: '#6b8759' },
      { c1: '#e3e8f0', c2: '#f7f9fc', c3: '#cbd6e6', label: '04 · mirror flash', accent: '#4f6d94' }
    ];
    for (let i = 0; i < 4; i++) {
      const p = palettes[i];
      const c = document.createElement('canvas');
      c.width = 800;
      c.height = 600;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 800, 600);
      g.addColorStop(0, p.c1);
      g.addColorStop(0.55, p.c2);
      g.addColorStop(1, p.c3);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 800, 600);

      // Soft dreamy light orbs
      const orb1 = ctx.createRadialGradient(220, 180, 10, 220, 180, 240);
      orb1.addColorStop(0, 'rgba(255,255,255,0.72)');
      orb1.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, 800, 600);

      const orb2 = ctx.createRadialGradient(610, 440, 20, 610, 440, 220);
      orb2.addColorStop(0, 'rgba(255,255,255,0.5)');
      orb2.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, 800, 600);

      // Minimal silhouette film motif (pose card feel)
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 4;
      ctx.strokeRect(48, 48, 704, 504);

      ctx.fillStyle = p.accent;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.arc(400, 255, 76, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(400, 470, 150, 118, 0, Math.PI, 0, false);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Crisp 4-pt sparkle
      ctx.fillStyle = '#ffffff';
      drawFourPointStar(ctx, 520, 180, 24);
      drawFourPointStar(ctx, 278, 390, 14);

      ctx.fillStyle = 'rgba(40,34,42,0.72)';
      ctx.font = '700 28px "Space Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.label.toUpperCase(), 400, 522);
      ctx.restore();

      state.photos[i] = c;
      clearFilteredSlot(i);
    }
    renderSlotsUI();
    renderPreviewStrip();
    showToast('Sample vibe shots loaded!');
  }

  // ── Real-Time HTML5 Canvas Filter Engine (All 18 Filters) ────────────────
  function clearFilteredSlot(idx) {
    for (const k of filteredCache.keys()) {
      if (k.startsWith(`${idx}:`)) filteredCache.delete(k);
    }
  }

  function applySubtleGrain(ctx, w, h, alpha = 0.08) {
    const tile = document.createElement('canvas');
    tile.width = 96;
    tile.height = 96;
    const tctx = tile.getContext('2d');
    const img = tctx.createImageData(96, 96);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0;
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
      img.data[i + 3] = Math.floor(Math.random() * 65);
    }
    tctx.putImageData(img, 0, 0);
    ctx.save();
    ctx.globalAlpha = alpha;
    const pat = ctx.createPattern(tile, 'repeat');
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function bakeFilterOnCanvas(srcCanvas, filterId, intensityPct) {
    const w = srcCanvas.width;
    const h = srcCanvas.height;
    const out = document.createElement('canvas');
    out.width = w;
    out.height = h;
    const ctx = out.getContext('2d');

    const amt = Math.max(0, Math.min(1, intensityPct / 100));
    const css = getIntensityScaledCSS(filterId, intensityPct);
    ctx.filter = css;
    ctx.drawImage(srcCanvas, 0, 0, w, h);
    ctx.filter = 'none';

    if (amt <= 0 || filterId === 'original') return out;

    // Subtle tint/optical polish layers matching each aesthetic
    if (filterId === 'coquette') {
      ctx.save();
      ctx.fillStyle = `rgba(255, 198, 220, ${(0.14 * amt).toFixed(3)})`;
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    } else if (filterId === 'clarendon') {
      ctx.save();
      ctx.fillStyle = `rgba(122, 194, 245, ${(0.1 * amt).toFixed(3)})`;
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    } else if (filterId === 'valencia' || filterId === 'gold200') {
      ctx.save();
      ctx.fillStyle = `rgba(255, 206, 138, ${(0.12 * amt).toFixed(3)})`;
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      if (filterId === 'gold200') applySubtleGrain(ctx, w, h, 0.08 * amt);
    } else if (filterId === 'moody') {
      ctx.save();
      ctx.fillStyle = `rgba(20, 18, 22, ${(0.12 * amt).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
      applySubtleGrain(ctx, w, h, 0.08 * amt);
    } else if (filterId === 'angel') {
      ctx.save();
      ctx.globalAlpha = 0.28 * amt;
      ctx.globalCompositeOperation = 'screen';
      ctx.filter = 'blur(8px)';
      ctx.drawImage(out, 0, 0);
      ctx.restore();
    } else if (filterId === 'sony') {
      ctx.save();
      ctx.globalAlpha = 0.14 * amt;
      const gFlash = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.05, w * 0.5, h * 0.45, w * 0.7);
      gFlash.addColorStop(0, 'rgba(255,255,255,0.92)');
      gFlash.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gFlash;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    } else if (filterId === 'vhs') {
      ctx.save();
      ctx.globalAlpha = 0.14 * amt;
      ctx.globalCompositeOperation = 'screen';
      ctx.drawImage(srcCanvas, 4, 0, w, h);
      ctx.restore();
      ctx.save();
      ctx.fillStyle = `rgba(0,0,0,${(0.08 * amt).toFixed(3)})`;
      for (let y = 0; y < h; y += 4) ctx.fillRect(0, y, w, 1);
      ctx.restore();
      applySubtleGrain(ctx, w, h, 0.07 * amt);
    }

    return out;
  }

  function getFilteredCanvas(srcCanvas, slotIdx) {
    const key = `${slotIdx}:${state.filter}:${state.filterIntensity}`;
    if (filteredCache.has(key)) return filteredCache.get(key);

    if (state.filter === 'original' || state.filterIntensity <= 0) {
      filteredCache.set(key, srcCanvas);
      return srcCanvas;
    }

    const out = bakeFilterOnCanvas(srcCanvas, state.filter, state.filterIntensity);
    filteredCache.set(key, out);
    return out;
  }

  function clamp255(v) {
    return v < 0 ? 0 : v > 255 ? 255 : v;
  }

  // ── Unified High-Res Strip Canvas Renderer ───────────────────────────────
  function getStripGeometry(width, layout) {
    const u = width / 600; // Base design unit = 600px wide
    const padX = layout === 1 ? Math.round(40 * u) : Math.round(38 * u);
    const padTop = layout === 1 ? Math.round(42 * u) : Math.round(44 * u);
    const gap = Math.round(22 * u);
    const photoW = width - padX * 2;
    const photoH = layout === 1 ? Math.round(photoW * 0.94) : Math.round(photoW * 0.71);
    const footerH = layout === 1 ? Math.round(146 * u) : Math.round(138 * u);
    const receiptExtra = state.frame === 'receipt' ? Math.round(48 * u) : 0;
    const totalH = padTop + layout * photoH + (layout - 1) * gap + footerH + receiptExtra;
    return { u, padX, padTop, gap, photoW, photoH, footerH, receiptExtra, totalH };
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawFourPointStar(ctx, cx, cy, size) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - size);
    ctx.quadraticCurveTo(cx + size * 0.14, cy - size * 0.14, cx + size, cy);
    ctx.quadraticCurveTo(cx + size * 0.14, cy + size * 0.14, cx, cy + size);
    ctx.quadraticCurveTo(cx - size * 0.14, cy + size * 0.14, cx - size, cy);
    ctx.quadraticCurveTo(cx - size * 0.14, cy - size * 0.14, cx, cy - size);
    ctx.closePath();
    ctx.fill();
  }

  function drawMiniBow(ctx, cx, cy, size, fill, stroke) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(1.5, size * 0.1);
    ctx.beginPath();
    ctx.ellipse(-size * 0.65, 0, size * 0.62, size * 0.42, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(size * 0.65, 0, size * 0.62, size * 0.42, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = '#fff5f8';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawFrameBackground(ctx, w, h, g) {
    const u = g.u;
    ctx.save();

    switch (state.frame) {
      case 'classic': {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        break;
      }
      case 'coquette': {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#fff0f5');
        bg.addColorStop(0.5, '#ffe3ed');
        bg.addColorStop(1, '#fff0f5');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Delicate scalloped lace trim border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4 * u;
        for (let x = 14 * u; x < w; x += 24 * u) {
          ctx.beginPath();
          ctx.arc(x, 12 * u, 9 * u, 0, Math.PI, false);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(x, h - 12 * u, 9 * u, Math.PI, 0, false);
          ctx.stroke();
        }
        ctx.strokeStyle = '#e89ab5';
        ctx.lineWidth = 2.5 * u;
        ctx.setLineDash([6 * u, 6 * u]);
        ctx.strokeRect(18 * u, 18 * u, w - 36 * u, h - 36 * u);
        ctx.setLineDash([]);

        drawMiniBow(ctx, 42 * u, 28 * u, 16 * u, '#ff9ebe', '#c95b7f');
        drawMiniBow(ctx, w - 42 * u, 28 * u, 16 * u, '#ff9ebe', '#c95b7f');
        drawMiniBow(ctx, w / 2, h - 28 * u, 14 * u, '#ff9ebe', '#c95b7f');
        break;
      }
      case 'y2k': {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#f5f8fc');
        bg.addColorStop(0.28, '#c5d3e6');
        bg.addColorStop(0.52, '#edf3fc');
        bg.addColorStop(0.78, '#b4c5dc');
        bg.addColorStop(1, '#eef4fc');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Metallic inner hairline
        ctx.strokeStyle = 'rgba(255,255,255,0.9)';
        ctx.lineWidth = 3 * u;
        ctx.strokeRect(14 * u, 14 * u, w - 28 * u, h - 28 * u);
        ctx.strokeStyle = 'rgba(65,92,130,0.35)';
        ctx.lineWidth = 1.5 * u;
        ctx.strokeRect(20 * u, 20 * u, w - 40 * u, h - 40 * u);

        // 4-point chrome sparkles
        ctx.fillStyle = '#ffffff';
        drawFourPointStar(ctx, 32 * u, 30 * u, 16 * u);
        drawFourPointStar(ctx, w - 34 * u, 34 * u, 14 * u);
        drawFourPointStar(ctx, 36 * u, h - 38 * u, 15 * u);
        drawFourPointStar(ctx, w - 36 * u, h - 32 * u, 18 * u);
        break;
      }
      case 'gingham':
      case 'gingham_blue': {
        const isBlue = state.frame === 'gingham_blue';
        const base = isBlue ? '#f4faff' : '#fff7fa';
        const stripe = isBlue ? 'rgba(148, 206, 250, 0.45)' : 'rgba(255, 168, 200, 0.42)';
        const cell = 28 * u;
        ctx.fillStyle = base;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = stripe;
        for (let x = 0; x < w; x += cell * 2) ctx.fillRect(x, 0, cell, h);
        for (let y = 0; y < h; y += cell * 2) ctx.fillRect(0, y, w, cell);
        break;
      }
      case 'film35': {
        ctx.fillStyle = '#151518';
        ctx.fillRect(0, 0, w, h);

        // Perforated silver sprocket holes on left & right
        ctx.fillStyle = '#eceef2';
        const holeW = 16 * u;
        const holeH = 22 * u;
        for (let y = 26 * u; y < h - 24 * u; y += 46 * u) {
          drawRoundedRect(ctx, 11 * u, y, holeW, holeH, 4 * u);
          ctx.fill();
          drawRoundedRect(ctx, w - 27 * u, y, holeW, holeH, 4 * u);
          ctx.fill();
        }
        // Subtle Kodak-style edge numbers
        ctx.fillStyle = '#e5a95a';
        ctx.font = `700 ${12 * u}px "Space Mono", monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('AURA 400 · DX', g.padX, 26 * u);
        ctx.textAlign = 'right';
        ctx.fillText('35MM FILM', w - g.padX, 26 * u);
        break;
      }
      case 'receipt': {
        ctx.fillStyle = '#faf8f1';
        ctx.fillRect(0, 0, w, h);
        // Subtle thermal paper speck lines
        ctx.fillStyle = 'rgba(0,0,0,0.02)';
        for (let y = 0; y < h; y += 8 * u) ctx.fillRect(0, y, w, 1 * u);

        // Receipt header
        ctx.fillStyle = '#222222';
        ctx.font = `700 ${16 * u}px "Space Mono", monospace`;
        ctx.textAlign = 'center';
        ctx.fillText('*** AURA BOOTH CAFE ***', w / 2, 26 * u);

        // Zigzag perforated bottom edge indicator
        ctx.strokeStyle = '#d4d0c5';
        ctx.lineWidth = 2 * u;
        ctx.setLineDash([7 * u, 6 * u]);
        ctx.beginPath();
        ctx.moveTo(g.padX, h - 134 * u);
        ctx.lineTo(w - g.padX, h - 134 * u);
        ctx.stroke();
        ctx.setLineDash([]);
        break;
      }
      case 'scrapbook': {
        ctx.fillStyle = '#f6f2e7';
        ctx.fillRect(0, 0, w, h);
        // Dot-grid journal paper
        ctx.fillStyle = 'rgba(130, 120, 98, 0.28)';
        const step = 22 * u;
        for (let y = step; y < h; y += step) {
          for (let x = step; x < w; x += step) {
            ctx.beginPath();
            ctx.arc(x, y, 1.5 * u, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        break;
      }
      case 'aero': {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#dcf8ff');
        bg.addColorStop(0.45, '#72d1f7');
        bg.addColorStop(1, '#79e8c8');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Glossy specular top bubble highlight
        const spec = ctx.createLinearGradient(0, 0, 0, h * 0.28);
        spec.addColorStop(0, 'rgba(255,255,255,0.68)');
        spec.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = spec;
        ctx.fillRect(0, 0, w, h * 0.28);

        // Water droplets / glass bubbles
        const bubbles = [
          [42, 42, 16], [w / u - 46, 36, 12], [28, h / u * 0.45, 11],
          [w / u - 28, h / u * 0.62, 15], [46, h / u - 40, 18], [w / u - 54, h / u - 50, 14]
        ];
        bubbles.forEach(([bx, by, br]) => {
          ctx.beginPath();
          ctx.arc(bx * u, by * u, br * u, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.34)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.8)';
          ctx.lineWidth = 1.6 * u;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc((bx - br * 0.3) * u, (by - br * 0.3) * u, br * 0.26 * u, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.9)';
          ctx.fill();
        });
        break;
      }
      case 'cow': {
        ctx.fillStyle = '#faf6ee';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#3b2c24';
        const spots = [
          [40, 40, 56, 34, 0.3], [w / u - 30, 80, 62, 36, -0.4],
          [18, h / u * 0.34, 48, 42, 0.2], [w / u - 22, h / u * 0.52, 54, 40, -0.3],
          [44, h / u * 0.72, 60, 38, 0.5], [w / u - 48, h / u - 34, 68, 36, 0.15],
          [110, h / u - 14, 52, 28, -0.2], [w / u - 130, 16, 46, 26, 0.25]
        ];
        spots.forEach(([sx, sy, rx, ry, rot]) => {
          ctx.save();
          ctx.translate(sx * u, sy * u);
          ctx.rotate(rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, rx * u, ry * u, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        break;
      }
      case 'leopard': {
        ctx.fillStyle = '#efe2cd';
        ctx.fillRect(0, 0, w, h);
        let seed = 42;
        const rand = () => {
          seed = (seed * 1664525 + 1013904223) % 4294967296;
          return seed / 4294967296;
        };
        const count = Math.round((h / u) / 28);
        for (let i = 0; i < count; i++) {
          const lx = rand() * w;
          const ly = rand() * h;
          const r = (10 + rand() * 10) * u;
          ctx.fillStyle = '#a87042';
          ctx.beginPath();
          ctx.arc(lx, ly, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#472c18';
          ctx.lineWidth = 4 * u;
          ctx.beginPath();
          ctx.arc(lx, ly, r * 1.05, rand() * 2, rand() * 2 + 4.1);
          ctx.stroke();
        }
        break;
      }
      case 'checker': {
        const cell = 30 * u;
        for (let y = 0; y < h; y += cell) {
          for (let x = 0; x < w; x += cell) {
            const dark = (Math.floor(x / cell) + Math.floor(y / cell)) % 2 === 0;
            ctx.fillStyle = dark ? '#2a2c30' : '#f7f3ea';
            ctx.fillRect(x, y, cell, cell);
          }
        }
        break;
      }
      case 'custom': {
        if (state.customMode === 'solid') {
          ctx.fillStyle = state.customColorA;
        } else {
          const bg = ctx.createLinearGradient(0, 0, w, h);
          bg.addColorStop(0, state.customColorA);
          bg.addColorStop(1, state.customColorB);
          ctx.fillStyle = bg;
        }
        ctx.fillRect(0, 0, w, h);
        break;
      }
    }

    ctx.restore();
  }

  function drawCoverImage(ctx, src, x, y, w, h) {
    const sw = src.width;
    const sh = src.height;
    const srcRatio = sw / sh;
    const dstRatio = w / h;
    let sx = 0, sy = 0, sWidth = sw, sHeight = sh;

    if (srcRatio > dstRatio) {
      sWidth = sh * dstRatio;
      sx = (sw - sWidth) / 2;
    } else {
      sHeight = sw / dstRatio;
      sy = (sh - sHeight) / 2;
    }
    ctx.drawImage(src, sx, sy, sWidth, sHeight, x, y, w, h);
  }

  function drawWashiTape(ctx, cx, cy, w, h, angle, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.fillRect(-w / 2, -h / 2, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-w / 2, -h / 2, w, h);
    ctx.restore();
  }

  function drawStripFooter(ctx, w, h, g) {
    const u = g.u;
    const frameObj = FRAMES.find((f) => f.id === state.frame) || FRAMES[0];
    const ink = state.frame === 'checker'
      ? '#18181b'
      : state.frame === 'custom'
        ? (isColorDark(state.customColorA) ? '#ffffff' : '#2a2228')
        : frameObj.ink;

    const footerTop = g.padTop + state.layout * g.photoH + (state.layout - 1) * g.gap;

    // For checkerboard, give caption a clean crisp pill strip so text is always readable
    if (state.frame === 'checker') {
      ctx.save();
      drawRoundedRect(ctx, g.padX, footerTop + 20 * u, w - g.padX * 2, (state.frame === 'receipt' ? 110 : 94) * u, 10 * u);
      ctx.fillStyle = 'rgba(255, 253, 248, 0.94)';
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';

    const captionText = (state.caption || '').trim();
    const fontFamilyMap = {
      hand: `700 ${36 * u}px "Caveat", cursive`,
      serif: `italic 700 ${28 * u}px "Playfair Display", Georgia, serif`,
      mono: `700 ${20 * u}px "Space Mono", monospace`,
      clean: `700 ${24 * u}px "Plus Jakarta Sans", sans-serif`
    };

    if (captionText) {
      ctx.font = fontFamilyMap[state.captionFont] || fontFamilyMap.hand;
      ctx.fillText(captionText, w / 2, footerTop + 58 * u, w - g.padX * 2.2);
    }

    if (state.showDate) {
      ctx.globalAlpha = 0.72;
      ctx.font = `700 ${15 * u}px "Space Mono", monospace`;
      ctx.fillText(state.dateString, w / 2, footerTop + (captionText ? 90 : 64) * u);
      ctx.globalAlpha = 1;
    }

    // Special Retro Receipt barcode & "TOTAL: 100% VIBES" footer
    if (state.frame === 'receipt') {
      ctx.font = `700 ${16 * u}px "Space Mono", monospace`;
      ctx.fillText('TOTAL: 100% VIBES', w / 2, footerTop + 120 * u);

      const barW = w - g.padX * 4;
      const startX = (w - barW) / 2;
      const barY = footerTop + 132 * u;
      const barH = 34 * u;
      let cx = startX;
      let idx = 0;
      ctx.fillStyle = '#222222';
      while (cx < startX + barW) {
        const bw = ((idx * 7 + 3) % 4 + 1) * 2.2 * u;
        if (idx % 2 === 0) ctx.fillRect(cx, barY, Math.min(bw, startX + barW - cx), barH);
        cx += bw + 1.5 * u;
        idx++;
      }
    }

    ctx.restore();
  }

  function isColorDark(hex) {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return false;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return (0.299 * r + 0.587 * g + 0.114 * b) < 128;
  }

  function renderBaseStrip(canvas, width) {
    const g = getStripGeometry(width, state.layout);
    canvas.width = width;
    canvas.height = g.totalH;
    const ctx = canvas.getContext('2d');

    drawFrameBackground(ctx, width, g.totalH, g);

    // Draw each photo slot
    for (let i = 0; i < state.layout; i++) {
      const y = g.padTop + i * (g.photoH + g.gap);
      const radius = state.photoRadius * g.u;

      ctx.save();
      drawRoundedRect(ctx, g.padX, y, g.photoW, g.photoH, radius);
      ctx.clip();

      const raw = state.photos[i];
      if (raw) {
        const filtered = getFilteredCanvas(raw, i);
        drawCoverImage(ctx, filtered, g.padX, y, g.photoW, g.photoH);
      } else {
        // Soft aesthetic empty slot guide
        ctx.fillStyle = state.frame === 'film35' ? '#25262b' : 'rgba(130, 120, 130, 0.12)';
        ctx.fillRect(g.padX, y, g.photoW, g.photoH);
        ctx.fillStyle = state.frame === 'film35' ? '#8f96a3' : 'rgba(80, 68, 78, 0.55)';
        ctx.font = `700 ${20 * g.u}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`Shot ${i + 1}`, width / 2, y + g.photoH / 2);
      }
      ctx.restore();

      // Subtle inner border around photo slot
      ctx.save();
      drawRoundedRect(ctx, g.padX, y, g.photoW, g.photoH, radius);
      ctx.strokeStyle = state.frame === 'film35' ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.06)';
      ctx.lineWidth = 1.5 * g.u;
      ctx.stroke();
      ctx.restore();

      // 35mm frame number markers (01A, 02A, ...)
      if (state.frame === 'film35') {
        ctx.fillStyle = '#e5a95a';
        ctx.font = `700 ${11 * g.u}px "Space Mono", monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(`0${i + 1}A`, g.padX + 6 * g.u, y + g.photoH + 14 * g.u);
      }

      // Scrapbook translucent washi tape strips on alternating corners
      if (state.frame === 'scrapbook') {
        const tapeColor = i % 2 === 0 ? 'rgba(255, 198, 214, 0.72)' : 'rgba(190, 224, 192, 0.72)';
        drawWashiTape(ctx, g.padX + 26 * g.u, y + 4 * g.u, 68 * g.u, 18 * g.u, -0.22, tapeColor);
        drawWashiTape(ctx, g.padX + g.photoW - 26 * g.u, y + g.photoH - 4 * g.u, 64 * g.u, 18 * g.u, -0.18, 'rgba(210, 226, 255, 0.72)');
      }
    }

    drawStripFooter(ctx, width, g.totalH, g);
    return g;
  }

  function renderPreviewStrip() {
    const g = renderBaseStrip(els.stripCanvas, PREVIEW_WIDTH);
    lastStripMetrics = { w: PREVIEW_WIDTH, h: g.totalH };
    els.stripStage.classList.toggle('is-polaroid', state.layout === 1);

    const frameObj = FRAMES.find((f) => f.id === state.frame) || FRAMES[0];
    els.stripMetaLabel.textContent = `${state.layout}-Cut · ${frameObj.name}`;
    layoutPlacedStickers();
    syncDoodleCanvas(els.stripDoodleCanvas, state.stripStrokes);
  }

  // ── Sticker, Text & Doodle Rasterizer for HD PNG Export ──────────────────
  function getOverlayFontSpec(fontKey, pxSize) {
    switch (fontKey) {
      case 'serif': return `italic 700 ${Math.round(pxSize * 1.05)}px "Playfair Display", Georgia, serif`;
      case 'street': return `800 ${Math.round(pxSize * 0.92)}px "Plus Jakarta Sans", sans-serif`;
      case 'mono': return `700 ${Math.round(pxSize * 0.85)}px "Space Mono", monospace`;
      default: return `700 ${Math.round(pxSize * 1.3)}px "Caveat", cursive`;
    }
  }

  function applyTextDomStyle(el, fontKey, color) {
    el.className = 'placed-text-el' + (fontKey === 'street' ? ' is-street' : '');
    el.style.color = color;
    el.style.fontFamily = fontKey === 'serif'
      ? 'var(--font-display)'
      : fontKey === 'mono'
        ? 'var(--font-mono)'
        : fontKey === 'street'
          ? 'var(--font-ui)'
          : 'var(--font-hand)';
    el.style.fontStyle = fontKey === 'serif' ? 'italic' : 'normal';
    el.style.fontWeight = fontKey === 'street' ? '800' : '700';
    el.style.fontSize = fontKey === 'hand' ? '1.5rem' : fontKey === 'mono' ? '0.88rem' : '1.1rem';
  }

  function drawStrokesOnCanvas(ctx, w, h, strokes) {
    if (!strokes || !strokes.length) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const s of strokes) {
      if (!s.pts || !s.pts.length) continue;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = Math.max(1.5, s.sizeNorm * w);
      ctx.beginPath();
      if (s.pts.length === 1) {
        const [x, y] = s.pts[0];
        ctx.arc(x * w, y * h, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
        continue;
      }
      ctx.moveTo(s.pts[0][0] * w, s.pts[0][1] * h);
      for (let i = 1; i < s.pts.length - 1; i++) {
        const mx = ((s.pts[i][0] + s.pts[i + 1][0]) / 2) * w;
        const my = ((s.pts[i][1] + s.pts[i + 1][1]) / 2) * h;
        ctx.quadraticCurveTo(s.pts[i][0] * w, s.pts[i][1] * h, mx, my);
      }
      const last = s.pts[s.pts.length - 1];
      ctx.lineTo(last[0] * w, last[1] * h);
      ctx.stroke();
    }
    ctx.restore();
  }

  function syncDoodleCanvas(canvas, strokes) {
    const w = canvas.clientWidth || 300;
    const h = canvas.clientHeight || 300;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, w, h);
    drawStrokesOnCanvas(ctx, w, h, strokes);
  }

  function loadSvgAsImage(svgString) {
    if (stickerImgCache.has(svgString)) return Promise.resolve(stickerImgCache.get(svgString));
    return new Promise((resolve, reject) => {
      const img = new Image();
      const encoded = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
      img.onload = () => {
        stickerImgCache.set(svgString, img);
        resolve(img);
      };
      img.onerror = reject;
      img.src = encoded;
    });
  }

  // ── Editable "Now Playing" Music Widget Helpers ──────────────────────────
  function formatMusicTime(progressPct) {
    const totalSec = 222; // 3:42
    const cur = Math.round((Math.max(0, Math.min(100, progressPct)) / 100) * totalSec);
    const mm = Math.floor(cur / 60);
    const ss = String(cur % 60).padStart(2, '0');
    return `${mm}:${ss} / 3:42`;
  }

  function getMusicPresetGradient(preset) {
    switch (preset) {
      case 'sunset': return ['#ff9ebb', '#ffd9b3'];
      case 'aqua': return ['#7be2ff', '#54e8be'];
      case 'matcha': return ['#a6c48a', '#f2e8cf'];
      default: return null; // vinyl
    }
  }

  function buildMusicCardEl(data) {
    const card = document.createElement('div');
    const styleCls = data.style === 'dark' ? 'style-dark' : data.style === 'coquette' ? 'style-coquette' : 'style-glass';
    card.className = `music-card-el ${styleCls}`;

    const cover = document.createElement('div');
    cover.className = 'music-card-cover' + (!data.coverDataUrl && data.coverPreset === 'vinyl' ? ' is-vinyl' : '');
    if (data.coverDataUrl) {
      const img = document.createElement('img');
      img.src = data.coverDataUrl;
      img.alt = 'Cover art';
      cover.appendChild(img);
    } else if (data.coverPreset !== 'vinyl') {
      const grad = getMusicPresetGradient(data.coverPreset);
      if (grad) cover.style.background = `linear-gradient(135deg, ${grad[0]}, ${grad[1]})`;
    }

    const body = document.createElement('div');
    body.className = 'music-card-body';
    const title = document.createElement('div');
    title.className = 'music-card-title';
    title.textContent = (data.title || 'Song Title').trim();
    const artist = document.createElement('div');
    artist.className = 'music-card-artist';
    artist.textContent = (data.artist || 'Artist').trim();
    const bar = document.createElement('div');
    bar.className = 'music-card-bar';
    const fill = document.createElement('div');
    fill.className = 'music-card-bar-fill';
    fill.style.width = `${Math.max(5, Math.min(98, data.progress || 34))}%`;
    bar.appendChild(fill);
    const time = document.createElement('div');
    time.className = 'music-card-time';
    time.textContent = formatMusicTime(data.progress || 34);
    body.appendChild(title);
    body.appendChild(artist);
    body.appendChild(bar);
    body.appendChild(time);

    const play = document.createElement('div');
    play.className = 'music-card-play';
    play.textContent = data.style === 'coquette' ? '♥' : '▶';

    card.appendChild(cover);
    card.appendChild(body);
    card.appendChild(play);
    return card;
  }

  async function drawMusicWidgetOnCanvas(ctx, data, s) {
    // Base DOM size: 196 x 56 scaled by `s`
    const W = 196 * s;
    const H = 56 * s;
    const R = 14 * s;
    const x = -W / 2;
    const y = -H / 2;

    const bg = data.style === 'dark'
      ? 'rgba(20, 22, 28, 0.94)'
      : data.style === 'coquette'
        ? '#fff1f6'
        : 'rgba(255, 255, 255, 0.86)';
    const border = data.style === 'dark'
      ? 'rgba(255, 255, 255, 0.22)'
      : data.style === 'coquette'
        ? '#f0b6c9'
        : 'rgba(255, 255, 255, 0.96)';
    const fg = data.style === 'dark' ? '#f8fafc' : data.style === 'coquette' ? '#5c2c3f' : '#1f242d';
    const muted = data.style === 'dark' ? 'rgba(248,250,252,0.72)' : 'rgba(60,40,50,0.68)';
    const accent = data.style === 'coquette' ? '#e06d94' : fg;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.18)';
    ctx.shadowBlur = 14 * s;
    ctx.shadowOffsetY = 5 * s;
    drawRoundedRect(ctx, x, y, W, H, R);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = border;
    ctx.lineWidth = 1.5 * s;
    ctx.stroke();

    // Album cover or vinyl disc
    const cSize = 38 * s;
    const cx = x + 9 * s;
    const cy = y + (H - cSize) / 2;
    ctx.save();
    if (data.coverDataUrl) {
      drawRoundedRect(ctx, cx, cy, cSize, cSize, 8 * s);
      ctx.clip();
      try {
        const img = await new Promise((res, rej) => {
          const im = new Image();
          im.onload = () => res(im);
          im.onerror = rej;
          im.src = data.coverDataUrl;
        });
        drawCoverImage(ctx, img, cx, cy, cSize, cSize);
      } catch (_) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx, cy, cSize, cSize);
      }
    } else if (data.coverPreset === 'vinyl') {
      const rx = cx + cSize / 2;
      const ry = cy + cSize / 2;
      ctx.beginPath();
      ctx.arc(rx, ry, cSize / 2, 0, Math.PI * 2);
      ctx.fillStyle = '#111827';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rx, ry, cSize * 0.31, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.2 * s;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, ry, cSize * 0.17, 0, Math.PI * 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
    } else {
      drawRoundedRect(ctx, cx, cy, cSize, cSize, 8 * s);
      ctx.clip();
      const grad = getMusicPresetGradient(data.coverPreset) || ['#ff9ebb', '#ffd9b3'];
      const g = ctx.createLinearGradient(cx, cy, cx + cSize, cy + cSize);
      g.addColorStop(0, grad[0]);
      g.addColorStop(1, grad[1]);
      ctx.fillStyle = g;
      ctx.fillRect(cx, cy, cSize, cSize);
    }
    ctx.restore();

    // Text metadata
    const tx = cx + cSize + 9 * s;
    const maxTw = W - cSize - 56 * s;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillStyle = fg;
    ctx.font = `800 ${Math.round(11 * s)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText((data.title || 'Song Title').trim(), tx, y + 10 * s, maxTw);

    ctx.fillStyle = muted;
    ctx.font = `600 ${Math.round(9 * s)}px "Plus Jakarta Sans", sans-serif`;
    ctx.fillText((data.artist || 'Artist').trim(), tx, y + 23 * s, maxTw);

    // Progress bar
    const bx = tx;
    const by = y + 36 * s;
    const bw = maxTw;
    const bh = 3 * s;
    drawRoundedRect(ctx, bx, by, bw, bh, bh / 2);
    ctx.fillStyle = 'rgba(120,120,130,0.28)';
    ctx.fill();
    drawRoundedRect(ctx, bx, by, bw * Math.max(0.05, Math.min(0.98, (data.progress || 34) / 100)), bh, bh / 2);
    ctx.fillStyle = accent;
    ctx.fill();

    // Time label
    ctx.fillStyle = muted;
    ctx.font = `700 ${Math.round(7.5 * s)}px "Space Mono", monospace`;
    ctx.fillText(formatMusicTime(data.progress || 34), bx, y + 41 * s);

    // Play / Heart button
    const pr = 11.5 * s;
    const px = x + W - 10 * s - pr;
    const py = y + H / 2;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fillStyle = data.style === 'coquette' ? '#ffd3e3' : data.style === 'dark' ? 'rgba(255,255,255,0.14)' : 'rgba(120,120,130,0.16)';
    ctx.fill();
    ctx.fillStyle = data.style === 'coquette' ? '#c94672' : fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(10 * s)}px sans-serif`;
    ctx.fillText(data.style === 'coquette' ? '♥' : '▶', px + (data.style === 'coquette' ? 0 : 0.6 * s), py + 0.5 * s);
    ctx.restore();
  }

  async function renderHighResStripCanvas(targetWidth = EXPORT_WIDTH) {
    const out = document.createElement('canvas');
    const g = renderBaseStrip(out, targetWidth);
    const ctx = out.getContext('2d');
    const scaleFactor = targetWidth / Math.max(1, els.stripStage.clientWidth || 310);

    for (const st of state.stickers) {
      const cx = st.x * out.width;
      const cy = st.y * out.height;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((st.rot * Math.PI) / 180);
      ctx.scale(st.flipX ? -st.scale : st.scale, st.scale);

      if (st.kind === 'music') {
        await drawMusicWidgetOnCanvas(ctx, st, scaleFactor);
        ctx.restore();
        continue;
      }

      if (st.kind === 'text') {
        const displayText = st.font === 'street' ? st.text.toUpperCase() : st.text;
        ctx.font = getOverlayFontSpec(st.font, 18 * scaleFactor);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.28)';
        ctx.shadowBlur = 6 * scaleFactor;
        ctx.shadowOffsetY = 2 * scaleFactor;
        ctx.fillStyle = st.color;
        ctx.fillText(displayText, 0, 0);
        ctx.restore();
        continue;
      }

      const def = findStickerDef(st.id);
      if (!def) {
        ctx.restore();
        continue;
      }

      if (def.category === 'badges') {
        const fontSize = Math.round(11 * scaleFactor);
        const fontFace = def.font === 'mono'
          ? `800 ${fontSize}px "Space Mono", monospace`
          : def.font === 'serif'
            ? `italic 700 ${fontSize + 1}px "Playfair Display", Georgia, serif`
            : `800 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
        ctx.font = fontFace;
        const tw = ctx.measureText(def.text).width;
        const bw = tw + 18 * scaleFactor;
        const bh = fontSize + 13 * scaleFactor;

        ctx.shadowColor = 'rgba(0,0,0,0.16)';
        ctx.shadowBlur = 8 * scaleFactor;
        ctx.shadowOffsetY = 3 * scaleFactor;

        drawRoundedRect(ctx, -bw / 2, -bh / 2, bw, bh, 7 * scaleFactor);
        ctx.fillStyle = def.bg;
        ctx.fill();
        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = def.border;
        ctx.lineWidth = 1.6 * scaleFactor;
        ctx.stroke();

        ctx.fillStyle = def.fg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(def.text, 0, 1);
      } else {
        try {
          const img = await loadSvgAsImage(def.svg);
          const drawSize = 56 * scaleFactor;
          ctx.shadowColor = 'rgba(0,0,0,0.16)';
          ctx.shadowBlur = 5 * scaleFactor;
          ctx.shadowOffsetY = 2 * scaleFactor;
          ctx.drawImage(img, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        } catch (_) {}
      }

      ctx.restore();
    }

    // Bake vector doodles on top at full HD resolution
    drawStrokesOnCanvas(ctx, out.width, out.height, state.stripStrokes);
    return out;
  }

  async function downloadHDStrip() {
    showToast('Rendering HD PNG...');
    const hd = await renderHighResStripCanvas(EXPORT_WIDTH);
    const link = document.createElement('a');
    const stamp = state.dateString.replace(/\./g, '-');
    link.download = `aurabooth-${state.layout}cut-${state.frame}-${stamp}.png`;
    link.href = hd.toDataURL('image/png');
    link.click();
    showToast('HD strip downloaded!');
  }

  // ── 1-Tap "Story Ready" Export (1080×1920) ───────────────────────────────
  async function downloadStoryPNG() {
    showToast('Rendering 9:16 IG Story...');
    const strip = await renderHighResStripCanvas(900);
    const W = 1080;
    const H = 1920;
    const out = document.createElement('canvas');
    out.width = W;
    out.height = H;
    const ctx = out.getContext('2d');
    const pal = THEME_STORY_PALETTES[state.theme] || THEME_STORY_PALETTES.coquette;

    // Frosted themed gradient background
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, pal.a);
    bg.addColorStop(0.55, pal.b);
    bg.addColorStop(1, pal.c);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle soft light orbs
    const orb1 = ctx.createRadialGradient(220, 300, 30, 220, 300, 420);
    orb1.addColorStop(0, pal.orb);
    orb1.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, W, H);

    const orb2 = ctx.createRadialGradient(860, 1600, 30, 860, 1600, 460);
    orb2.addColorStop(0, pal.orb);
    orb2.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, W, H);

    // Fit strip gracefully with generous story breathing room
    const maxStripW = 760;
    const maxStripH = 1520;
    const scale = Math.min(maxStripW / strip.width, maxStripH / strip.height);
    const sw = Math.round(strip.width * scale);
    const sh = Math.round(strip.height * scale);
    const sx = Math.round((W - sw) / 2);
    const sy = Math.round((H - sh) / 2) - 24;

    ctx.save();
    ctx.shadowColor = 'rgba(30, 20, 28, 0.22)';
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 22;
    drawRoundedRect(ctx, sx, sy, sw, sh, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    ctx.save();
    drawRoundedRect(ctx, sx, sy, sw, sh, 16);
    ctx.clip();
    ctx.drawImage(strip, sx, sy, sw, sh);
    ctx.restore();

    // Subtle optional date/caption footer
    ctx.save();
    ctx.fillStyle = pal.ink;
    ctx.globalAlpha = 0.72;
    ctx.textAlign = 'center';
    const footText = [
      (state.caption || '').trim(),
      state.showDate ? state.dateString : ''
    ].filter(Boolean).join(' · ');
    if (footText) {
      ctx.font = '700 28px "Space Mono", monospace';
      ctx.fillText(footText, W / 2, H - 86, W - 120);
    }
    ctx.restore();

    const link = document.createElement('a');
    const stamp = state.dateString.replace(/\./g, '-');
    link.download = `aurabooth-story-${state.theme}-${stamp}.png`;
    link.href = out.toDataURL('image/png');
    link.click();
    showToast('9:16 IG Story saved!');
  }

  // ── Copy / Paste Look ("Vibe Recipe") ────────────────────────────────────
  function encodeVibeRecipe() {
    const payload = {
      t: state.theme,
      fr: state.frame,
      f: state.filter,
      i: state.filterIntensity,
      g: state.softGlow,
      d: state.showDate ? 1 : 0
    };
    return 'AURA:' + btoa(JSON.stringify(payload));
  }

  async function copyVibeRecipe() {
    const code = encodeVibeRecipe();
    els.recipeInput.value = code;
    try {
      await navigator.clipboard.writeText(code);
      showToast('Vibe Recipe copied to clipboard!');
    } catch (_) {
      els.recipeInput.select();
      showToast('Recipe ready in box — copy it!');
    }
  }

  function applyVibeRecipe(raw) {
    const cleaned = (raw || '').trim();
    if (!cleaned) {
      showToast('Paste an AURA:... recipe code first');
      return;
    }
    try {
      const b64 = cleaned.startsWith('AURA:') ? cleaned.slice(5) : cleaned;
      const data = JSON.parse(atob(b64));
      if (data.t && THEME_META_COLORS[data.t]) applyTheme(data.t);
      if (data.fr && FRAMES.some((x) => x.id === data.fr)) {
        state.frame = data.fr;
        $$('[data-frame-id]').forEach((c) => c.classList.toggle('is-active', c.dataset.frameId === data.fr));
      }
      if (typeof data.i === 'number') {
        state.filterIntensity = Math.max(0, Math.min(100, Math.round(data.i)));
        syncIntensitySliders();
      }
      if (typeof data.g === 'number') {
        state.softGlow = Math.max(0, Math.min(100, Math.round(data.g)));
        els.softGlowSlider.value = String(state.softGlow);
        els.softGlowVal.textContent = `${state.softGlow}%`;
        els.ncSoftGlowSlider.value = String(state.softGlow);
        els.ncSoftGlowVal.textContent = `${state.softGlow}%`;
      }
      if (typeof data.d === 'number') {
        state.showDate = Boolean(data.d);
        els.toggleDateStamp.checked = state.showDate;
      }
      if (data.f && FILTERS.some((x) => x.id === data.f)) {
        setFilter(data.f);
      } else {
        updateVideoFilterCSS();
        renderPreviewStrip();
        renderNormalCamPreview();
      }
      showToast('Vibe Recipe applied!');
    } catch (_) {
      showToast('Invalid recipe code');
    }
  }

  // ── LocalStorage Strip Vault ─────────────────────────────────────────────
  function getVault() {
    try {
      const raw = localStorage.getItem(STORAGE_VAULT);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function setVault(items) {
    try {
      localStorage.setItem(STORAGE_VAULT, JSON.stringify(items));
      updateVaultBadge(items.length);
      return true;
    } catch (_) {
      // Storage full — trim oldest item and retry once
      if (items.length > 1) {
        items.pop();
        return setVault(items);
      }
      showToast('Storage full — delete older strips');
      return false;
    }
  }

  function updateVaultBadge(count) {
    els.vaultCount.textContent = String(count);
  }

  async function saveCurrentStripToVault() {
    showToast('Saving to Vault...');
    const hd = await renderHighResStripCanvas(480); // Compressed crisp offline copy
    const dataUrl = hd.toDataURL('image/jpeg', 0.82);
    const frameObj = FRAMES.find((f) => f.id === state.frame) || FRAMES[0];
    const entry = {
      id: Date.now(),
      caption: (state.caption || '').trim() || `${state.layout}-Cut Strip`,
      frameName: frameObj.name,
      layout: state.layout,
      date: state.dateString,
      dataUrl
    };
    const list = getVault();
    list.unshift(entry);
    if (list.length > MAX_VAULT_ITEMS) list.length = MAX_VAULT_ITEMS;
    if (setVault(list)) {
      showToast('Saved to My Strip Vault!');
    }
  }

  function renderVault() {
    const items = getVault();
    updateVaultBadge(items.length);
    if (!items.length) {
      els.vaultGrid.innerHTML = `
        <div class="vault-empty">
          <h3 style="margin:0; font-family:var(--font-display);">Your Strip Vault is empty</h3>
          <p style="margin:0; font-size:0.84rem; color:var(--text-muted); max-width:340px;">Capture a photo strip in Booth, decorate it in Studio, and tap Save to Vault to keep it offline here.</p>
          <button type="button" class="btn btn-primary btn-sm" id="btnVaultGoBooth">Open Booth</button>
        </div>
      `;
      const goBtn = $('#btnVaultGoBooth');
      if (goBtn) goBtn.addEventListener('click', () => setView('booth'));
      return;
    }

    els.vaultGrid.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'vault-card';
      card.innerHTML = `
        <div class="vault-img-wrap">
          <img src="${item.dataUrl}" alt="${escapeHtml(item.caption)}">
        </div>
        <div class="vault-meta">
          <div class="vault-title">${escapeHtml(item.caption)}</div>
          <div class="vault-sub">${escapeHtml(item.frameName)} · ${escapeHtml(item.date)}</div>
        </div>
        <div class="vault-actions">
          <button type="button" class="slot-mini-btn" data-vdl="${item.id}">Download</button>
          <button type="button" class="slot-mini-btn" data-vdel="${item.id}" style="color:#b52c4d;">Delete</button>
        </div>
      `;
      els.vaultGrid.appendChild(card);
    });

    els.vaultGrid.querySelectorAll('[data-vdl]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const it = getVault().find((x) => String(x.id) === btn.dataset.vdl);
        if (!it) return;
        const a = document.createElement('a');
        a.download = `aurabooth-vault-${it.id}.jpg`;
        a.href = it.dataUrl;
        a.click();
        showToast('Downloaded from Vault');
      });
    });

    els.vaultGrid.querySelectorAll('[data-vdel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = getVault().filter((x) => String(x.id) !== btn.dataset.vdel);
        setVault(next);
        renderVault();
        showToast('Removed from Vault');
      });
    });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // ── Interactive Draggable/Rotatable/Scalable Sticker Engine ──────────────
  function addStickerToStrip(stickerId) {
    const def = findStickerDef(stickerId);
    if (!def) return;
    const uid = `st_${uidCounter++}`;
    const offset = ((state.stickers.length % 5) - 2) * 0.05;
    state.stickers.push({
      uid,
      id: stickerId,
      x: 0.5 + offset,
      y: 0.42 + offset,
      scale: 1,
      rot: Math.round((Math.random() - 0.5) * 14),
      flipX: false
    });
    state.selectedStickerUid = uid;
    rebuildStickerLayer();
    syncStickerInspector();
  }

  function addTextToStrip(rawText) {
    const text = (rawText || '').trim();
    if (!text) {
      showToast('Type some text first');
      return;
    }
    const uid = `tx_${uidCounter++}`;
    const offset = ((state.stickers.length % 5) - 2) * 0.04;
    state.stickers.push({
      uid,
      kind: 'text',
      text,
      font: state.overlayTextFont,
      color: state.overlayTextColor,
      x: 0.5,
      y: 0.48 + offset,
      scale: 1,
      rot: 0,
      flipX: false
    });
    state.selectedStickerUid = uid;
    rebuildStickerLayer();
    syncStickerInspector();
    showToast('Added text — drag to place!');
  }

  function addTextToNormalCam(rawText) {
    const text = (rawText || '').trim();
    if (!text) {
      showToast('Type some text first');
      return;
    }
    const uid = `ntx_${uidCounter++}`;
    const offset = ((state.ncTexts.length % 5) - 2) * 0.05;
    state.ncTexts.push({
      uid,
      kind: 'text',
      text,
      font: state.overlayTextFont,
      color: state.overlayTextColor,
      x: 0.5,
      y: 0.5 + offset,
      scale: 1,
      rot: 0,
      flipX: false
    });
    state.selectedNcTextUid = uid;
    rebuildNcTextLayer();
    showToast('Added text to photo!');
  }

  function renderMusicBuilderPreview() {
    if (!els.musicLivePreviewWrap) return;
    els.musicLivePreviewWrap.innerHTML = '';
    els.musicLivePreviewWrap.appendChild(buildMusicCardEl(state.musicDraft));
    if (els.musicTimeLabel) els.musicTimeLabel.textContent = formatMusicTime(state.musicDraft.progress);
  }

  function dropMusicOnStrip() {
    const uid = `mw_${uidCounter++}`;
    state.stickers.push({
      uid,
      kind: 'music',
      title: (state.musicDraft.title || 'Tu Chahiye').trim(),
      artist: (state.musicDraft.artist || 'Atif Aslam').trim(),
      coverPreset: state.musicDraft.coverPreset,
      coverDataUrl: state.musicDraft.coverDataUrl,
      progress: state.musicDraft.progress,
      style: state.musicDraft.style,
      x: 0.5,
      y: 0.72,
      scale: 0.92,
      rot: 0,
      flipX: false
    });
    state.selectedStickerUid = uid;
    rebuildStickerLayer();
    syncStickerInspector();
    showToast('Dropped Music Widget on strip!');
  }

  function dropMusicOnNormal() {
    const uid = `nmw_${uidCounter++}`;
    state.ncTexts.push({
      uid,
      kind: 'music',
      title: (state.musicDraft.title || 'Tu Chahiye').trim(),
      artist: (state.musicDraft.artist || 'Atif Aslam').trim(),
      coverPreset: state.musicDraft.coverPreset,
      coverDataUrl: state.musicDraft.coverDataUrl,
      progress: state.musicDraft.progress,
      style: state.musicDraft.style,
      x: 0.5,
      y: 0.78,
      scale: 1,
      rot: 0,
      flipX: false
    });
    state.selectedNcTextUid = uid;
    rebuildNcTextLayer();
    setView('normal');
    showToast('Dropped Music Widget on Normal Cam!');
  }

  function rebuildNcTextLayer() {
    els.ncTextLayer.innerHTML = '';
    for (const tx of state.ncTexts) {
      const node = document.createElement('div');
      node.className = 'placed-sticker' + (tx.uid === state.selectedNcTextUid ? ' is-selected' : '');
      node.dataset.uid = tx.uid;

      const inner = document.createElement('div');
      inner.className = 'placed-sticker-inner';
      if (tx.kind === 'music') {
        inner.appendChild(buildMusicCardEl(tx));
      } else {
        const span = document.createElement('span');
        applyTextDomStyle(span, tx.font, tx.color);
        span.textContent = tx.text;
        inner.appendChild(span);
      }

      const hDel = document.createElement('button');
      hDel.type = 'button';
      hDel.className = 'sticker-handle handle-delete';
      hDel.title = 'Delete text';
      hDel.textContent = '×';
      hDel.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        state.ncTexts = state.ncTexts.filter((x) => x.uid !== tx.uid);
        if (state.selectedNcTextUid === tx.uid) state.selectedNcTextUid = null;
        rebuildNcTextLayer();
      });

      const hResize = document.createElement('div');
      hResize.className = 'sticker-handle handle-resize';
      hResize.textContent = '⤢';
      hResize.addEventListener('pointerdown', (e) => startLayerHandleDrag(e, tx, els.ncTextLayer, 'resize', layoutNcTexts));

      const hRotate = document.createElement('div');
      hRotate.className = 'sticker-handle handle-rotate';
      hRotate.textContent = '↻';
      hRotate.addEventListener('pointerdown', (e) => startLayerHandleDrag(e, tx, els.ncTextLayer, 'rotate', layoutNcTexts));

      node.appendChild(inner);
      node.appendChild(hDel);
      node.appendChild(hResize);
      node.appendChild(hRotate);

      node.addEventListener('pointerdown', (e) => {
        if (e.target.classList.contains('sticker-handle')) return;
        e.stopPropagation();
        state.selectedNcTextUid = tx.uid;
        layoutNcTexts();
        const rect = els.ncTextLayer.getBoundingClientRect();
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = tx.x;
        const origY = tx.y;
        const onMove = (ev) => {
          tx.x = Math.max(0.05, Math.min(0.95, origX + (ev.clientX - startX) / rect.width));
          tx.y = Math.max(0.05, Math.min(0.95, origY + (ev.clientY - startY) / rect.height));
          layoutNcTexts();
        };
        const onUp = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });

      els.ncTextLayer.appendChild(node);
    }
    layoutNcTexts();
  }

  function layoutNcTexts() {
    const w = els.ncTextLayer.clientWidth || 1;
    const h = els.ncTextLayer.clientHeight || 1;
    els.ncTextLayer.querySelectorAll('.placed-sticker').forEach((node) => {
      const tx = state.ncTexts.find((s) => s.uid === node.dataset.uid);
      if (!tx) return;
      node.classList.toggle('is-selected', tx.uid === state.selectedNcTextUid);
      const px = tx.x * w;
      const py = tx.y * h;
      node.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${tx.rot}deg) scale(${tx.scale})`;
    });
  }

  function startLayerHandleDrag(e, item, layerEl, mode, onUpdate) {
    e.stopPropagation();
    e.preventDefault();
    const rect = layerEl.getBoundingClientRect();
    const cx = rect.left + item.x * rect.width;
    const cy = rect.top + item.y * rect.height;
    const startDist = Math.hypot(e.clientX - cx, e.clientY - cy) || 1;
    const startScale = item.scale;
    const startAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
    const startRot = item.rot;

    const onMove = (ev) => {
      if (mode === 'resize') {
        const d = Math.hypot(ev.clientX - cx, ev.clientY - cy);
        item.scale = Math.max(0.4, Math.min(2.6, startScale * (d / startDist)));
      } else {
        const ang = Math.atan2(ev.clientY - cy, ev.clientX - cx);
        item.rot = Math.round(startRot + ((ang - startAngle) * 180) / Math.PI);
      }
      onUpdate();
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  function rebuildStickerLayer() {
    els.stickerLayer.innerHTML = '';
    for (const st of state.stickers) {
      const node = document.createElement('div');
      node.className = 'placed-sticker' + (st.uid === state.selectedStickerUid ? ' is-selected' : '');
      node.dataset.uid = st.uid;

      const inner = document.createElement('div');
      inner.className = 'placed-sticker-inner';

      if (st.kind === 'music') {
        inner.appendChild(buildMusicCardEl(st));
      } else if (st.kind === 'text') {
        const span = document.createElement('span');
        applyTextDomStyle(span, st.font, st.color);
        span.textContent = st.text;
        inner.appendChild(span);
      } else {
        const def = findStickerDef(st.id);
        if (!def) continue;
        if (def.category === 'badges') {
          const badge = document.createElement('span');
          badge.className = 'badge-preview placed-badge-el';
          badge.textContent = def.text;
          badge.style.background = def.bg;
          badge.style.color = def.fg;
          badge.style.border = `1.5px solid ${def.border}`;
          badge.style.fontFamily = def.font === 'mono'
            ? 'var(--font-mono)'
            : def.font === 'serif'
              ? 'var(--font-display)'
              : 'var(--font-ui)';
          inner.appendChild(badge);
        } else {
          inner.innerHTML = def.svg;
        }
      }

      const hDel = document.createElement('button');
      hDel.type = 'button';
      hDel.className = 'sticker-handle handle-delete';
      hDel.title = 'Delete sticker';
      hDel.textContent = '×';
      hDel.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        deleteSticker(st.uid);
      });

      const hResize = document.createElement('div');
      hResize.className = 'sticker-handle handle-resize';
      hResize.title = 'Drag to resize';
      hResize.textContent = '⤢';
      hResize.addEventListener('pointerdown', (e) => startHandleDrag(e, st, 'resize'));

      const hRotate = document.createElement('div');
      hRotate.className = 'sticker-handle handle-rotate';
      hRotate.title = 'Drag to rotate';
      hRotate.textContent = '↻';
      hRotate.addEventListener('pointerdown', (e) => startHandleDrag(e, st, 'rotate'));

      node.appendChild(inner);
      node.appendChild(hDel);
      node.appendChild(hResize);
      node.appendChild(hRotate);

      node.addEventListener('pointerdown', (e) => startStickerMove(e, st));
      els.stickerLayer.appendChild(node);
    }
    layoutPlacedStickers();
  }

  function layoutPlacedStickers() {
    const w = els.stickerLayer.clientWidth || 1;
    const h = els.stickerLayer.clientHeight || 1;
    els.stickerLayer.querySelectorAll('.placed-sticker').forEach((node) => {
      const st = state.stickers.find((s) => s.uid === node.dataset.uid);
      if (!st) return;
      node.classList.toggle('is-selected', st.uid === state.selectedStickerUid);
      const px = st.x * w;
      const py = st.y * h;
      const sx = st.flipX ? -st.scale : st.scale;
      node.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${st.rot}deg) scale(${sx}, ${st.scale})`;
    });
  }

  function startStickerMove(e, st) {
    if (e.target.classList.contains('sticker-handle')) return;
    e.stopPropagation();
    state.selectedStickerUid = st.uid;
    syncStickerInspector();
    layoutPlacedStickers();

    const rect = els.stickerLayer.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = st.x;
    const origY = st.y;

    const onMove = (ev) => {
      st.x = Math.max(0.04, Math.min(0.96, origX + (ev.clientX - startX) / rect.width));
      st.y = Math.max(0.03, Math.min(0.97, origY + (ev.clientY - startY) / rect.height));
      layoutPlacedStickers();
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  function startHandleDrag(e, st, mode) {
    e.stopPropagation();
    e.preventDefault();
    const rect = els.stickerLayer.getBoundingClientRect();
    const cx = rect.left + st.x * rect.width;
    const cy = rect.top + st.y * rect.height;
    const startDist = Math.hypot(e.clientX - cx, e.clientY - cy) || 1;
    const startScale = st.scale;
    const startAngle = Math.atan2(e.clientY - cy, e.clientX - cx);
    const startRot = st.rot;

    const onMove = (ev) => {
      if (mode === 'resize') {
        const d = Math.hypot(ev.clientX - cx, ev.clientY - cy);
        st.scale = Math.max(0.4, Math.min(2.4, startScale * (d / startDist)));
      } else {
        const ang = Math.atan2(ev.clientY - cy, ev.clientX - cx);
        st.rot = Math.round(startRot + ((ang - startAngle) * 180) / Math.PI);
      }
      layoutPlacedStickers();
      syncStickerInspector();
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  }

  function deleteSticker(uid) {
    state.stickers = state.stickers.filter((s) => s.uid !== uid);
    if (state.selectedStickerUid === uid) state.selectedStickerUid = null;
    rebuildStickerLayer();
    syncStickerInspector();
  }

  function syncStickerInspector() {
    const st = state.stickers.find((s) => s.uid === state.selectedStickerUid);
    if (!st) {
      els.stickerInspector.classList.add('is-hidden');
      return;
    }
    els.stickerInspector.classList.remove('is-hidden');
    els.stickerScaleSlider.value = st.scale.toFixed(2);
    els.stickerScaleVal.textContent = `${Math.round(st.scale * 100)}%`;
    const normRot = ((st.rot + 180) % 360 + 360) % 360 - 180;
    els.stickerRotSlider.value = Math.round(normRot);
    els.stickerRotVal.textContent = `${Math.round(normRot)}°`;
  }

  // ── UI Builders ──────────────────────────────────────────────────────────
  function getFilteredList(cat) {
    if (cat === 'instagram') return FILTERS.filter((f) => f.cat === 'instagram');
    if (cat === 'film') return FILTERS.filter((f) => f.cat === 'film');
    return FILTERS;
  }

  function setFilterCategory(cat) {
    state.activeFilterCat = cat;
    [...els.boothFilterCatBtns, ...els.studioFilterCatBtns, ...els.ncFilterCatBtns].forEach((b) => {
      b.classList.toggle('is-active', b.dataset.fcat === cat);
    });
    renderFilterBars();
  }

  function renderFilterBars() {
    const list = getFilteredList(state.activeFilterCat);
    els.boothFilterBar.innerHTML = '';
    els.studioFiltersGrid.innerHTML = '';
    els.ncFiltersGrid.innerHTML = '';

    list.forEach((f) => {
      // Quick horizontal pill in Booth
      const bp = document.createElement('button');
      bp.type = 'button';
      bp.className = 'filter-pill' + (state.filter === f.id ? ' is-active' : '');
      bp.dataset.filterId = f.id;
      bp.innerHTML = `<span class="filter-swatch" style="background:${f.swatch};"></span><span class="filter-name">${f.name}</span>`;
      bp.addEventListener('click', () => setFilter(f.id));
      els.boothFilterBar.appendChild(bp);

      // Rich card in Studio
      const sc = document.createElement('button');
      sc.type = 'button';
      sc.className = 'filter-card' + (state.filter === f.id ? ' is-active' : '');
      sc.dataset.filterId = f.id;
      sc.innerHTML = `
        <span class="filter-card-swatch" style="background:${f.swatch};"></span>
        <span class="filter-card-title">${f.name}</span>
        <span class="filter-card-desc">${f.desc}</span>
      `;
      sc.addEventListener('click', () => setFilter(f.id));
      els.studioFiltersGrid.appendChild(sc);

      // Rich card in Normal Cam
      const nc = document.createElement('button');
      nc.type = 'button';
      nc.className = 'filter-card' + (state.filter === f.id ? ' is-active' : '');
      nc.dataset.filterId = f.id;
      nc.innerHTML = `
        <span class="filter-card-swatch" style="background:${f.swatch};"></span>
        <span class="filter-card-title">${f.name}</span>
        <span class="filter-card-desc">${f.desc}</span>
      `;
      nc.addEventListener('click', () => setFilter(f.id));
      els.ncFiltersGrid.appendChild(nc);
    });
  }

  function syncIntensitySliders() {
    els.filterIntensity.value = String(state.filterIntensity);
    els.filterIntensityVal.textContent = `${state.filterIntensity}%`;
    els.ncFilterIntensity.value = String(state.filterIntensity);
    els.ncFilterIntensityVal.textContent = `${state.filterIntensity}%`;
  }

  function setFilter(filterId) {
    state.filter = filterId;
    const f = FILTERS.find((x) => x.id === filterId) || FILTERS[0];
    els.activeFilterLabel.textContent = f.name;
    els.ncActiveFilterLabel.textContent = f.name;
    $$('[data-filter-id]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.filterId === filterId);
    });
    updateVideoFilterCSS();
    renderPreviewStrip();
    renderNormalCamPreview();
  }

  // ── Normal Cam Engine ────────────────────────────────────────────────────
  function getNormalRatioValue(ratio) {
    switch (ratio) {
      case '1:1': return 1;
      case '4:5': return 4 / 5;
      case '9:16': return 9 / 16;
      default: return null; // full (keep source aspect)
    }
  }

  function setNormalRatio(ratio) {
    state.ncRatio = ratio;
    els.ncRatioBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.ncRatio === ratio));
    els.normalViewport.classList.remove('ratio-1-1', 'ratio-4-5', 'ratio-9-16', 'ratio-full');
    const cls = ratio === '1:1' ? 'ratio-1-1' : ratio === '9:16' ? 'ratio-9-16' : ratio === 'full' ? 'ratio-full' : 'ratio-4-5';
    els.normalViewport.classList.add(cls);
    renderNormalCamPreview();
  }

  function renderNormalCamOverlays() {
    els.ncDateOverlay.textContent = state.dateString;
    els.ncDateOverlay.classList.toggle('is-hidden', !state.ncDate);
    els.ncVignetteOverlay.classList.toggle('is-hidden', !state.ncVignette);
    els.ncGrainOverlay.classList.toggle('is-hidden', !state.ncGrain);
    els.btnNcToggleDate.classList.toggle('is-active', state.ncDate);
    els.btnNcToggleDate.setAttribute('aria-pressed', String(state.ncDate));
    els.btnNcToggleVignette.classList.toggle('is-active', state.ncVignette);
    els.btnNcToggleVignette.setAttribute('aria-pressed', String(state.ncVignette));
    els.btnNcToggleGrain.classList.toggle('is-active', state.ncGrain);
    els.btnNcToggleGrain.setAttribute('aria-pressed', String(state.ncGrain));
  }

  function renderNormalCamPreview() {
    renderNormalCamOverlays();
    updateVideoFilterCSS();
    const hasPhoto = Boolean(state.ncPhoto);
    els.normalPreviewCanvas.classList.toggle('is-hidden', !hasPhoto);
    els.normalVideo.classList.toggle('is-hidden', hasPhoto);
    els.btnNcRetake.classList.toggle('is-hidden', !hasPhoto);
    els.btnNcSnap.textContent = hasPhoto ? 'Retake Shot' : 'Snap Photo';
    els.ncCompareHint.classList.toggle('is-hidden', !hasPhoto);

    if (hasPhoto) {
      els.ncFallback.classList.add('is-hidden');
      els.ncStateText.textContent = state.isComparingNc ? 'Original' : 'Preview';
      const canvas = els.normalPreviewCanvas;
      const src = state.ncPhoto;
      const ratio = getNormalRatioValue(state.ncRatio) || (src.width / src.height);
      const pw = 720;
      const ph = Math.round(pw / ratio);
      canvas.width = pw;
      canvas.height = ph;
      const ctx = canvas.getContext('2d');
      const sourceCanvas = state.isComparingNc
        ? src
        : bakeFilterOnCanvas(src, state.filter, state.filterIntensity, state.softGlow);
      drawCoverImage(ctx, sourceCanvas, 0, 0, pw, ph);
      layoutNcTexts();
      syncDoodleCanvas(els.ncDoodleCanvas, state.ncStrokes);
    } else if (!state.stream) {
      els.ncFallback.classList.remove('is-hidden');
      els.ncStateText.textContent = 'Camera Off';
    } else {
      els.ncFallback.classList.add('is-hidden');
      els.ncStateText.textContent = 'Live';
    }
  }

  async function captureNormalCamPhoto() {
    if (state.ncPhoto) {
      // Back to live camera
      state.ncPhoto = null;
      renderNormalCamPreview();
      return;
    }
    if (state.isCapturing) return;
    if (!state.stream) {
      const ok = await startCamera();
      if (!ok) return;
    }
    state.isCapturing = true;
    els.btnNcSnap.disabled = true;

    await runCountdown(state.ncTimerSec, els.ncCountdownOverlay, els.ncCountdownNum);
    triggerScreenFlash();
    const v = els.normalVideo;
    if (v && v.videoWidth) {
      const vw = v.videoWidth;
      const vh = v.videoHeight;
      const scale = Math.min(1, MAX_PHOTO_DIM / Math.max(vw, vh));
      const cw = Math.round(vw * scale);
      const ch = Math.round(vh * scale);
      const c = document.createElement('canvas');
      c.width = cw;
      c.height = ch;
      const ctx = c.getContext('2d');
      if (state.mirrored && state.facingMode === 'user') {
        ctx.translate(cw, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(v, 0, 0, cw, ch);
      state.ncPhoto = c;
      renderNormalCamPreview();
      showToast('Photo captured!');
    }

    state.isCapturing = false;
    els.btnNcSnap.disabled = false;
  }

  async function buildNormalCamExportCanvas() {
    let src = state.ncPhoto;
    if (!src && state.stream && els.normalVideo.videoWidth) {
      const v = els.normalVideo;
      const c = document.createElement('canvas');
      c.width = v.videoWidth;
      c.height = v.videoHeight;
      const vctx = c.getContext('2d');
      if (state.mirrored && state.facingMode === 'user') {
        vctx.translate(c.width, 0);
        vctx.scale(-1, 1);
      }
      vctx.drawImage(v, 0, 0, c.width, c.height);
      src = c;
    }
    if (!src) return null;

    const targetRatio = getNormalRatioValue(state.ncRatio) || (src.width / src.height);
    const outW = 1200;
    const outH = Math.round(outW / targetRatio);
    const out = document.createElement('canvas');
    out.width = outW;
    out.height = outH;
    const ctx = out.getContext('2d');

    const filtered = bakeFilterOnCanvas(src, state.filter, state.filterIntensity, state.softGlow);
    drawCoverImage(ctx, filtered, 0, 0, outW, outH);

    // Optional soft vignette baked onto HD PNG
    if (state.ncVignette) {
      const vg = ctx.createRadialGradient(outW / 2, outH / 2, Math.min(outW, outH) * 0.32, outW / 2, outH / 2, Math.max(outW, outH) * 0.72);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(12,8,16,0.52)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, outW, outH);
    }

    // Optional subtle film grain baked onto HD PNG
    if (state.ncGrain) {
      applySubtleGrain(ctx, outW, outH, 0.1);
    }

    // Optional retro amber date stamp baked onto HD PNG
    if (state.ncDate) {
      ctx.save();
      const fontSize = Math.round(outW * 0.036);
      ctx.font = `700 ${fontSize}px "Space Mono", monospace`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.shadowColor = 'rgba(255, 118, 28, 0.75)';
      ctx.shadowBlur = Math.round(fontSize * 0.35);
      ctx.fillStyle = '#ff9c42';
      ctx.fillText(state.dateString, outW - Math.round(outW * 0.045), outH - Math.round(outW * 0.04));
      ctx.restore();
    }

    // Bake Custom Text & Music Widget overlays
    const scaleFactor = outW / Math.max(1, els.normalViewport.clientWidth || 380);
    for (const tx of state.ncTexts) {
      ctx.save();
      ctx.translate(tx.x * outW, tx.y * outH);
      ctx.rotate((tx.rot * Math.PI) / 180);
      ctx.scale(tx.scale, tx.scale);
      if (tx.kind === 'music') {
        await drawMusicWidgetOnCanvas(ctx, tx, scaleFactor);
      } else {
        const displayText = tx.font === 'street' ? tx.text.toUpperCase() : tx.text;
        ctx.font = getOverlayFontSpec(tx.font, 18 * scaleFactor);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.28)';
        ctx.shadowBlur = 6 * scaleFactor;
        ctx.shadowOffsetY = 2 * scaleFactor;
        ctx.fillStyle = tx.color;
        ctx.fillText(displayText, 0, 0);
      }
      ctx.restore();
    }

    // Bake vector doodles on top
    drawStrokesOnCanvas(ctx, outW, outH, state.ncStrokes);

    return out;
  }

  async function saveNormalCamHD() {
    const out = await buildNormalCamExportCanvas();
    if (!out) {
      showToast('Snap a photo or pick from Gallery first');
      return;
    }
    const a = document.createElement('a');
    const stamp = state.dateString.replace(/\./g, '-');
    a.download = `aurabooth-cam-${state.filter}-${stamp}.png`;
    a.href = out.toDataURL('image/png');
    a.click();
    showToast('Saved to gallery!');
  }

  function sendNormalToStrip() {
    const src = state.ncPhoto || (state.stream && els.normalVideo.videoWidth ? (() => {
      const c = document.createElement('canvas');
      c.width = els.normalVideo.videoWidth;
      c.height = els.normalVideo.videoHeight;
      const ctx = c.getContext('2d');
      if (state.mirrored && state.facingMode === 'user') {
        ctx.translate(c.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(els.normalVideo, 0, 0, c.width, c.height);
      return c;
    })() : null);

    if (!src) {
      showToast('Snap or upload a photo first');
      return;
    }

    // Place into next empty slot (or active slot if full)
    const emptyIdx = state.photos.slice(0, state.layout).findIndex((p) => !p);
    const targetIdx = emptyIdx !== -1 ? emptyIdx : state.activeSlot;
    state.photos[targetIdx] = src;
    clearFilteredSlot(targetIdx);
    state.activeSlot = targetIdx;
    renderSlotsUI();
    renderPreviewStrip();
    updateSlotHud();
    showToast(`Sent to Strip Slot #${targetIdx + 1}`);
    setView('studio');
  }

  function loadNormalSample() {
    const c = document.createElement('canvas');
    c.width = 960;
    c.height = 1200;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 960, 1200);
    g.addColorStop(0, '#ffd8e6');
    g.addColorStop(0.5, '#fff3de');
    g.addColorStop(1, '#c9e6ff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 960, 1200);

    const orb = ctx.createRadialGradient(310, 320, 20, 310, 320, 380);
    orb.addColorStop(0, 'rgba(255,255,255,0.82)');
    orb.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, 960, 1200);

    ctx.fillStyle = 'rgba(220, 122, 156, 0.24)';
    ctx.beginPath();
    ctx.arc(480, 490, 128, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(480, 890, 240, 210, 0, Math.PI, 0, false);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    drawFourPointStar(ctx, 680, 330, 38);
    drawFourPointStar(ctx, 270, 740, 22);

    ctx.fillStyle = 'rgba(48,38,48,0.68)';
    ctx.font = '700 34px "Space Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SAMPLE PORTRAIT', 480, 1080);

    state.ncPhoto = c;
    renderNormalCamPreview();
    showToast('Sample photo loaded! Try the 18 filters');
  }

  function renderFramesGrid() {
    els.framesGrid.innerHTML = '';
    FRAMES.forEach((fr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'frame-card' + (state.frame === fr.id ? ' is-active' : '');
      btn.dataset.frameId = fr.id;
      btn.innerHTML = `
        <span class="frame-preview-chip" style="${fr.chipCss}"></span>
        <span class="frame-card-title">${fr.name}</span>
      `;
      btn.addEventListener('click', () => {
        state.frame = fr.id;
        $$('[data-frame-id]').forEach((c) => c.classList.toggle('is-active', c.dataset.frameId === fr.id));
        renderPreviewStrip();
      });
      els.framesGrid.appendChild(btn);
    });

    els.gradientPresets.innerHTML = '';
    GRADIENT_PRESETS.forEach((gp) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'grad-dot';
      dot.title = gp.name;
      dot.style.background = `linear-gradient(135deg, ${gp.a}, ${gp.b})`;
      dot.addEventListener('click', () => {
        state.customColorA = gp.a;
        state.customColorB = gp.b;
        state.customMode = 'gradient';
        state.frame = 'custom';
        els.customColorA.value = gp.a;
        els.customColorB.value = gp.b;
        $$('[data-frame-id]').forEach((c) => c.classList.toggle('is-active', c.dataset.frameId === 'custom'));
        renderPreviewStrip();
      });
      els.gradientPresets.appendChild(dot);
    });
  }

  function renderStickerGrid(cat) {
    state.activeStickerCat = cat;
    els.stickerCatBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.scat === cat));
    const isMusic = cat === 'music';
    els.stickerGrid.classList.toggle('is-hidden', isMusic);
    if (els.musicWidgetBuilder) els.musicWidgetBuilder.classList.toggle('is-hidden', !isMusic);
    if (isMusic) {
      renderMusicBuilderPreview();
      return;
    }

    els.stickerGrid.classList.toggle('is-badges', cat === 'badges');
    els.stickerGrid.innerHTML = '';

    STICKER_LIB[cat].forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sticker-item-btn';
      btn.title = st.label;
      if (cat === 'badges') {
        btn.innerHTML = `<span class="badge-preview" style="background:${st.bg};color:${st.fg};border:1.5px solid ${st.border};font-family:${st.font === 'mono' ? 'var(--font-mono)' : st.font === 'serif' ? 'var(--font-display)' : 'var(--font-ui)'};">${st.text}</span>`;
      } else {
        btn.innerHTML = st.svg;
      }
      btn.addEventListener('click', () => {
        addStickerToStrip(st.id);
        showToast(`Added ${st.label}`);
      });
      els.stickerGrid.appendChild(btn);
    });
  }

  function renderSlotsUI() {
    els.slotsGrid.innerHTML = '';
    for (let i = 0; i < state.layout; i++) {
      const card = document.createElement('div');
      card.className = 'slot-card' + (i === state.activeSlot ? ' is-target' : '');

      const thumbWrap = document.createElement('div');
      thumbWrap.className = 'slot-thumb-wrap';
      const photo = state.photos[i];
      if (photo) {
        const img = document.createElement('img');
        img.src = photo.toDataURL('image/jpeg', 0.65);
        img.alt = `Captured shot ${i + 1}`;
        thumbWrap.appendChild(img);
      } else {
        const sp = document.createElement('span');
        sp.className = 'slot-empty-label';
        sp.textContent = `Slot ${i + 1}`;
        thumbWrap.appendChild(sp);
      }
      const badge = document.createElement('span');
      badge.className = 'slot-num-badge';
      badge.textContent = `#${i + 1}`;
      thumbWrap.appendChild(badge);
      thumbWrap.addEventListener('click', () => {
        state.activeSlot = i;
        updateSlotHud();
        renderSlotsUI();
      });

      const actions = document.createElement('div');
      actions.className = 'slot-actions';

      const btnRetake = document.createElement('button');
      btnRetake.type = 'button';
      btnRetake.className = 'slot-mini-btn';
      btnRetake.textContent = photo ? 'Retake' : 'Snap';
      btnRetake.addEventListener('click', () => {
        state.activeSlot = i;
        updateSlotHud();
        renderSlotsUI();
        snapSingleSlot(i);
      });

      const btnUp = document.createElement('button');
      btnUp.type = 'button';
      btnUp.className = 'slot-mini-btn';
      btnUp.textContent = 'Upload';
      btnUp.addEventListener('click', () => {
        state.activeSlot = i;
        updateSlotHud();
        renderSlotsUI();
        els.gallerySingle.value = '';
        els.gallerySingle.click();
      });

      actions.appendChild(btnRetake);
      actions.appendChild(btnUp);
      card.appendChild(thumbWrap);
      card.appendChild(actions);
      els.slotsGrid.appendChild(card);
    }
  }

  function updateSlotHud() {
    els.targetSlotHud.textContent = `Slot ${state.activeSlot + 1} of ${state.layout}`;
  }

  // ── Event Binding ────────────────────────────────────────────────────────
  function bindEvents() {
    // Theme Switcher
    els.themePills.forEach((btn) => {
      btn.addEventListener('click', () => applyTheme(btn.dataset.themeSet));
    });

    // Main Navigation
    els.navBtns.forEach((btn) => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });

    // Layout Switcher
    els.layoutBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.layout = Number(btn.dataset.layout);
        if (state.activeSlot >= state.layout) state.activeSlot = state.layout - 1;
        els.layoutBtns.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.layout) === state.layout));
        updateSlotHud();
        renderSlotsUI();
        renderPreviewStrip();
      });
    });

    // Timer Switcher
    els.timerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.timerSec = Number(btn.dataset.timer);
        els.timerBtns.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.timer) === state.timerSec));
      });
    });

    // Camera Actions
    els.btnStartCamInline.addEventListener('click', startCamera);
    els.btnPickGalleryInline.addEventListener('click', () => { els.galleryMulti.value = ''; els.galleryMulti.click(); });
    els.btnLoadDemoInline.addEventListener('click', loadSampleDemoShots);

    els.btnMirrorToggle.addEventListener('click', () => {
      state.mirrored = !state.mirrored;
      els.btnMirrorToggle.classList.toggle('is-active', state.mirrored);
      els.btnMirrorToggle.setAttribute('aria-pressed', String(state.mirrored));
      els.btnMirrorToggle.textContent = `Mirror: ${state.mirrored ? 'On' : 'Off'}`;
      els.cameraVideo.classList.toggle('is-unmirrored', !state.mirrored);
    });

    els.btnFlipCam.addEventListener('click', () => {
      state.facingMode = state.facingMode === 'user' ? 'environment' : 'user';
      startCamera();
    });

    els.btnSnapSingle.addEventListener('click', () => snapSingleSlot(state.activeSlot));
    els.btnAutoShoot.addEventListener('click', autoShootStrip);
    els.btnPickGallery.addEventListener('click', () => { els.galleryMulti.value = ''; els.galleryMulti.click(); });
    els.btnGoStudio.addEventListener('click', () => setView('studio'));

    els.galleryMulti.addEventListener('change', (e) => handleMultiUpload(e.target.files));
    els.gallerySingle.addEventListener('change', (e) => handleSingleUpload(e.target.files[0]));

    els.btnClearPhotos.addEventListener('click', () => {
      state.photos = [null, null, null, null];
      state.activeSlot = 0;
      filteredCache.clear();
      renderSlotsUI();
      renderPreviewStrip();
      updateSlotHud();
      showToast('Cleared all shots');
    });

    // Studio Tabs
    els.studioTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.stab;
        els.studioTabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        els.studioPanes.forEach((p) => p.classList.toggle('is-active', p.id === `stab-${target}`));
      });
    });

    // Custom Color & Gradient Frame
    els.customColorA.addEventListener('input', (e) => {
      state.customColorA = e.target.value;
      state.frame = 'custom';
      $$('[data-frame-id]').forEach((c) => c.classList.toggle('is-active', c.dataset.frameId === 'custom'));
      renderPreviewStrip();
    });
    els.customColorB.addEventListener('input', (e) => {
      state.customColorB = e.target.value;
      state.customMode = 'gradient';
      state.frame = 'custom';
      $$('[data-frame-id]').forEach((c) => c.classList.toggle('is-active', c.dataset.frameId === 'custom'));
      renderPreviewStrip();
    });
    els.btnApplyCustomSolid.addEventListener('click', () => {
      state.customMode = 'solid';
      state.frame = 'custom';
      $$('[data-frame-id]').forEach((c) => c.classList.toggle('is-active', c.dataset.frameId === 'custom'));
      renderPreviewStrip();
    });
    els.btnApplyCustomGrad.addEventListener('click', () => {
      state.customMode = 'gradient';
      state.frame = 'custom';
      $$('[data-frame-id]').forEach((c) => c.classList.toggle('is-active', c.dataset.frameId === 'custom'));
      renderPreviewStrip();
    });

    // Filter Category Tabs (synced across Booth, Studio, Normal Cam)
    [...els.boothFilterCatBtns, ...els.studioFilterCatBtns, ...els.ncFilterCatBtns].forEach((b) => {
      b.addEventListener('click', () => setFilterCategory(b.dataset.fcat));
    });

    // Filter Strength (synced across Studio & Normal Cam)
    els.filterIntensity.addEventListener('input', (e) => {
      state.filterIntensity = Number(e.target.value);
      syncIntensitySliders();
      updateVideoFilterCSS();
      renderPreviewStrip();
      renderNormalCamPreview();
    });
    els.ncFilterIntensity.addEventListener('input', (e) => {
      state.filterIntensity = Number(e.target.value);
      syncIntensitySliders();
      updateVideoFilterCSS();
      renderPreviewStrip();
      renderNormalCamPreview();
    });

    // Normal Cam Controls
    els.ncRatioBtns.forEach((b) => {
      b.addEventListener('click', () => setNormalRatio(b.dataset.ncRatio));
    });
    els.ncTimerBtns.forEach((b) => {
      b.addEventListener('click', () => {
        state.ncTimerSec = Number(b.dataset.ncTimer);
        els.ncTimerBtns.forEach((x) => x.classList.toggle('is-active', Number(x.dataset.ncTimer) === state.ncTimerSec));
      });
    });
    els.btnNcStartCam.addEventListener('click', startCamera);
    els.btnNcPickGallery.addEventListener('click', () => { els.ncGalleryInput.value = ''; els.ncGalleryInput.click(); });
    els.btnNcGalleryTop.addEventListener('click', () => { els.ncGalleryInput.value = ''; els.ncGalleryInput.click(); });
    els.btnNcLoadDemo.addEventListener('click', loadNormalSample);
    els.ncGalleryInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        state.ncPhoto = await fileToDownscaledCanvas(file);
        renderNormalCamPreview();
        showToast('Photo loaded in Normal Cam');
      } catch (_) {
        showToast('Could not load that photo');
      }
    });
    els.btnNcMirror.addEventListener('click', () => {
      state.mirrored = !state.mirrored;
      els.btnMirrorToggle.classList.toggle('is-active', state.mirrored);
      els.btnMirrorToggle.setAttribute('aria-pressed', String(state.mirrored));
      els.btnMirrorToggle.textContent = `Mirror: ${state.mirrored ? 'On' : 'Off'}`;
      els.btnNcMirror.classList.toggle('is-active', state.mirrored);
      els.btnNcMirror.setAttribute('aria-pressed', String(state.mirrored));
      els.cameraVideo.classList.toggle('is-unmirrored', !state.mirrored);
      els.normalVideo.classList.toggle('is-unmirrored', !state.mirrored);
    });
    els.btnNcFlip.addEventListener('click', () => {
      state.facingMode = state.facingMode === 'user' ? 'environment' : 'user';
      startCamera();
    });
    els.btnNcSnap.addEventListener('click', captureNormalCamPhoto);
    els.btnNcRetake.addEventListener('click', () => {
      state.ncPhoto = null;
      renderNormalCamPreview();
    });
    els.btnNcSaveHD.addEventListener('click', saveNormalCamHD);
    els.btnNcSendStrip.addEventListener('click', sendNormalToStrip);
    els.btnNcToggleDate.addEventListener('click', () => {
      state.ncDate = !state.ncDate;
      renderNormalCamOverlays();
    });
    els.btnNcToggleVignette.addEventListener('click', () => {
      state.ncVignette = !state.ncVignette;
      renderNormalCamOverlays();
    });
    els.btnNcToggleGrain.addEventListener('click', () => {
      state.ncGrain = !state.ncGrain;
      renderNormalCamOverlays();
    });

    // Sticker Category Tabs
    els.stickerCatBtns.forEach((b) => {
      b.addEventListener('click', () => renderStickerGrid(b.dataset.scat));
    });

    // Deselect sticker when clicking empty stage area
    els.stickerLayer.addEventListener('pointerdown', (e) => {
      if (e.target === els.stickerLayer) {
        state.selectedStickerUid = null;
        layoutPlacedStickers();
        syncStickerInspector();
      }
    });

    // Selected Sticker Inspector Controls
    els.stickerScaleSlider.addEventListener('input', (e) => {
      const st = state.stickers.find((s) => s.uid === state.selectedStickerUid);
      if (!st) return;
      st.scale = Number(e.target.value);
      els.stickerScaleVal.textContent = `${Math.round(st.scale * 100)}%`;
      layoutPlacedStickers();
    });
    els.stickerRotSlider.addEventListener('input', (e) => {
      const st = state.stickers.find((s) => s.uid === state.selectedStickerUid);
      if (!st) return;
      st.rot = Number(e.target.value);
      els.stickerRotVal.textContent = `${st.rot}°`;
      layoutPlacedStickers();
    });
    els.btnStickerFlip.addEventListener('click', () => {
      const st = state.stickers.find((s) => s.uid === state.selectedStickerUid);
      if (!st) return;
      st.flipX = !st.flipX;
      layoutPlacedStickers();
    });
    els.btnStickerFront.addEventListener('click', () => {
      const idx = state.stickers.findIndex((s) => s.uid === state.selectedStickerUid);
      if (idx === -1) return;
      const [item] = state.stickers.splice(idx, 1);
      state.stickers.push(item);
      rebuildStickerLayer();
    });
    els.btnStickerDup.addEventListener('click', () => {
      const st = state.stickers.find((s) => s.uid === state.selectedStickerUid);
      if (!st) return;
      const copy = { ...st, uid: `st_${uidCounter++}`, x: Math.min(0.9, st.x + 0.06), y: Math.min(0.9, st.y + 0.04) };
      state.stickers.push(copy);
      state.selectedStickerUid = copy.uid;
      rebuildStickerLayer();
      syncStickerInspector();
    });
    els.btnStickerDel.addEventListener('click', () => {
      if (state.selectedStickerUid) deleteSticker(state.selectedStickerUid);
    });
    els.btnClearStickers.addEventListener('click', () => {
      state.stickers = [];
      state.selectedStickerUid = null;
      rebuildStickerLayer();
      syncStickerInspector();
      showToast('Cleared stickers');
    });

    // Caption & Export Controls
    els.captionInput.addEventListener('input', (e) => {
      state.caption = e.target.value;
      renderPreviewStrip();
    });
    els.captionFontBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.captionFont = btn.dataset.cfont;
        els.captionFontBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderPreviewStrip();
      });
    });
    els.toggleDateStamp.addEventListener('change', (e) => {
      state.showDate = e.target.checked;
      renderPreviewStrip();
    });
    els.photoRadiusSlider.addEventListener('input', (e) => {
      state.photoRadius = Number(e.target.value);
      els.photoRadiusVal.textContent = `${state.photoRadius}px`;
      renderPreviewStrip();
    });

    // Export & Vault Buttons
    els.btnDownloadHD.addEventListener('click', downloadHDStrip);
    els.btnDownloadHDStudio.addEventListener('click', downloadHDStrip);
    els.btnSaveVault.addEventListener('click', saveCurrentStripToVault);
    els.btnSaveVaultStudio.addEventListener('click', saveCurrentStripToVault);
    els.btnClearVault.addEventListener('click', () => {
      setVault([]);
      renderVault();
      showToast('Vault cleared');
    });

    // Soft Retouch / Glow Sliders (synced across Studio & Normal Cam)
    function setSoftGlow(val) {
      state.softGlow = Number(val);
      els.softGlowSlider.value = String(state.softGlow);
      els.softGlowVal.textContent = `${state.softGlow}%`;
      els.ncSoftGlowSlider.value = String(state.softGlow);
      els.ncSoftGlowVal.textContent = `${state.softGlow}%`;
      updateVideoFilterCSS();
      renderPreviewStrip();
      renderNormalCamPreview();
    }
    els.softGlowSlider.addEventListener('input', (e) => setSoftGlow(e.target.value));
    els.ncSoftGlowSlider.addEventListener('input', (e) => setSoftGlow(e.target.value));

    // Custom Text Overlay Controls (Strip + Normal Cam)
    els.overlayFontBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.overlayTextFont = btn.dataset.tfont;
        els.overlayFontBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });
    els.overlayColorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.overlayTextColor = btn.dataset.tcolor;
        els.overlayColorBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });
    els.btnAddStripText.addEventListener('click', () => {
      addTextToStrip(els.overlayTextInput.value);
      els.overlayTextInput.value = '';
    });
    els.overlayTextInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTextToStrip(els.overlayTextInput.value);
        els.overlayTextInput.value = '';
      }
    });
    els.btnNcAddText.addEventListener('click', () => {
      addTextToNormalCam(els.ncTextInput.value);
      els.ncTextInput.value = '';
    });
    els.ncTextInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTextToNormalCam(els.ncTextInput.value);
        els.ncTextInput.value = '';
      }
    });

    // Doodle / Brush Pen Engine
    function setDrawMode(enabled) {
      state.drawMode = enabled;
      els.stripDoodleCanvas.classList.toggle('is-drawing', enabled);
      els.ncDoodleCanvas.classList.toggle('is-drawing', enabled);
      els.btnStripDrawToggle.classList.toggle('is-active', enabled);
      els.btnStripDrawToggle.setAttribute('aria-pressed', String(enabled));
      els.btnStripDrawToggle.textContent = enabled ? 'Draw: On' : 'Draw: Off';
      els.btnQuickDrawStrip.classList.toggle('is-active', enabled);
      els.btnQuickDrawStrip.setAttribute('aria-pressed', String(enabled));
      els.btnQuickDrawStrip.textContent = enabled ? 'Drawing ✓' : 'Draw';
      els.btnNcDrawToggle.classList.toggle('is-active', enabled);
      els.btnNcDrawToggle.setAttribute('aria-pressed', String(enabled));
      els.btnNcDrawToggle.textContent = enabled ? 'Draw: On' : 'Draw: Off';
      if (enabled) {
        syncDoodleCanvas(els.stripDoodleCanvas, state.stripStrokes);
        syncDoodleCanvas(els.ncDoodleCanvas, state.ncStrokes);
        showToast('Draw mode ON — doodle right on the photo!');
      }
    }
    els.btnStripDrawToggle.addEventListener('click', () => setDrawMode(!state.drawMode));
    els.btnQuickDrawStrip.addEventListener('click', () => setDrawMode(!state.drawMode));
    els.btnNcDrawToggle.addEventListener('click', () => setDrawMode(!state.drawMode));

    els.stripDrawColorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.doodleColor = btn.dataset.dcolor;
        els.stripDrawColorBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });
    els.brushSizeSlider.addEventListener('input', (e) => {
      state.doodleSize = Number(e.target.value);
      els.brushSizeVal.textContent = `${state.doodleSize}px`;
    });
    els.btnStripDoodleUndo.addEventListener('click', () => {
      state.stripStrokes.pop();
      syncDoodleCanvas(els.stripDoodleCanvas, state.stripStrokes);
    });
    els.btnStripDoodleClear.addEventListener('click', () => {
      state.stripStrokes.length = 0;
      syncDoodleCanvas(els.stripDoodleCanvas, state.stripStrokes);
      showToast('Doodles cleared');
    });
    els.btnNcDoodleUndo.addEventListener('click', () => {
      state.ncStrokes.pop();
      syncDoodleCanvas(els.ncDoodleCanvas, state.ncStrokes);
    });
    els.btnNcDoodleClear.addEventListener('click', () => {
      state.ncStrokes.length = 0;
      syncDoodleCanvas(els.ncDoodleCanvas, state.ncStrokes);
      showToast('Doodles cleared');
    });

    function bindDoodleCanvas(canvas, strokesKey) {
      let currentStroke = null;
      const getNorm = (ev) => {
        const rect = canvas.getBoundingClientRect();
        return [
          Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width))),
          Math.max(0, Math.min(1, (ev.clientY - rect.top) / Math.max(1, rect.height)))
        ];
      };
      const onMove = (ev) => {
        if (!currentStroke) return;
        ev.preventDefault();
        currentStroke.pts.push(getNorm(ev));
        syncDoodleCanvas(canvas, state[strokesKey]);
      };
      const endStroke = () => {
        if (!currentStroke) return;
        currentStroke = null;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', endStroke);
        window.removeEventListener('pointercancel', endStroke);
      };
      canvas.addEventListener('pointerdown', (ev) => {
        if (!state.drawMode) return;
        ev.preventDefault();
        ev.stopPropagation();
        const w = canvas.clientWidth || 300;
        currentStroke = {
          color: state.doodleColor,
          sizeNorm: state.doodleSize / w,
          pts: [getNorm(ev)]
        };
        state[strokesKey].push(currentStroke);
        syncDoodleCanvas(canvas, state[strokesKey]);
        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', endStroke);
        window.addEventListener('pointercancel', endStroke);
      });
    }
    bindDoodleCanvas(els.stripDoodleCanvas, 'stripStrokes');
    bindDoodleCanvas(els.ncDoodleCanvas, 'ncStrokes');

    // Before / After Hold-to-Compare on Strip Preview & Normal Cam Preview
    function markCompareUsed(pillEl) {
      state.compareUsed = true;
      pillEl.classList.add('is-faded');
    }

    function bindHoldCompare(targetEl, pillEl, onStart, onEnd, canCompare) {
      let active = false;
      const start = (ev) => {
        if (state.drawMode || !canCompare()) return;
        if (ev.target.closest && ev.target.closest('.placed-sticker, .sticker-handle, .camera-fallback')) return;
        active = true;
        pillEl.textContent = 'Original';
        pillEl.classList.remove('is-faded');
        pillEl.classList.add('is-comparing');
        onStart();
      };
      const end = () => {
        if (!active) return;
        active = false;
        pillEl.classList.remove('is-comparing');
        pillEl.textContent = 'Hold to compare';
        markCompareUsed(pillEl);
        onEnd();
      };
      targetEl.addEventListener('pointerdown', start);
      window.addEventListener('pointerup', end);
      window.addEventListener('pointercancel', end);
      targetEl.addEventListener('pointerleave', end);
    }

    bindHoldCompare(
      els.stripStage,
      els.stripCompareHint,
      () => { state.isComparingStrip = true; renderPreviewStrip(); },
      () => { state.isComparingStrip = false; renderPreviewStrip(); },
      () => state.photos.slice(0, state.layout).some(Boolean)
    );
    bindHoldCompare(
      els.normalViewport,
      els.ncCompareHint,
      () => { state.isComparingNc = true; renderNormalCamPreview(); },
      () => { state.isComparingNc = false; renderNormalCamPreview(); },
      () => Boolean(state.ncPhoto)
    );

    // Deselect Normal Cam text when clicking empty area
    els.ncTextLayer.addEventListener('pointerdown', (e) => {
      if (e.target === els.ncTextLayer) {
        state.selectedNcTextUid = null;
        layoutNcTexts();
      }
    });

    // Sound On / Mute Toggles (synced across Booth & Normal Cam, persisted)
    const toggleSound = () => {
      state.soundEnabled = !state.soundEnabled;
      localStorage.setItem(STORAGE_SOUND, state.soundEnabled ? '1' : '0');
      syncSoundButtons();
      if (state.soundEnabled) playCountdownBeep(true);
      showToast(state.soundEnabled ? 'Shutter & timer sound ON' : 'Sound muted');
    };
    if (els.btnSoundToggle) els.btnSoundToggle.addEventListener('click', toggleSound);
    if (els.btnNcSoundToggle) els.btnNcSoundToggle.addEventListener('click', toggleSound);

    // 1-Tap "Story Ready" Export (9:16)
    if (els.btnSaveStory) els.btnSaveStory.addEventListener('click', downloadStoryPNG);
    if (els.btnSaveStoryStudio) els.btnSaveStoryStudio.addEventListener('click', downloadStoryPNG);

    // Copy / Paste Look ("Vibe Recipe")
    if (els.btnCopyRecipe) els.btnCopyRecipe.addEventListener('click', copyVibeRecipe);
    if (els.btnPasteRecipe) els.btnPasteRecipe.addEventListener('click', () => applyVibeRecipe(els.recipeInput.value));
    if (els.recipeInput) {
      els.recipeInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyVibeRecipe(els.recipeInput.value);
        }
      });
    }

    // Music Widget Creator Controls
    if (els.musicTitleInput) {
      els.musicTitleInput.addEventListener('input', (e) => {
        state.musicDraft.title = e.target.value;
        renderMusicBuilderPreview();
      });
    }
    if (els.musicArtistInput) {
      els.musicArtistInput.addEventListener('input', (e) => {
        state.musicDraft.artist = e.target.value;
        renderMusicBuilderPreview();
      });
    }
    if (els.musicProgressSlider) {
      els.musicProgressSlider.addEventListener('input', (e) => {
        state.musicDraft.progress = Number(e.target.value);
        renderMusicBuilderPreview();
      });
    }
    els.musicStyleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.musicDraft.style = btn.dataset.mstyle;
        els.musicStyleBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderMusicBuilderPreview();
      });
    });
    els.musicCoverPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.musicDraft.coverPreset = btn.dataset.mcover;
        state.musicDraft.coverDataUrl = null;
        els.musicCoverPresetBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderMusicBuilderPreview();
      });
    });
    if (els.btnMusicUploadCover) {
      els.btnMusicUploadCover.addEventListener('click', () => {
        els.musicCoverInput.value = '';
        els.musicCoverInput.click();
      });
    }
    if (els.musicCoverInput) {
      els.musicCoverInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const c = document.createElement('canvas');
            c.width = 160;
            c.height = 160;
            const ctx = c.getContext('2d');
            drawCoverImage(ctx, img, 0, 0, 160, 160);
            state.musicDraft.coverDataUrl = c.toDataURL('image/jpeg', 0.82);
            els.musicCoverPresetBtns.forEach((b) => b.classList.remove('is-active'));
            renderMusicBuilderPreview();
            showToast('Cover art loaded!');
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }
    if (els.btnDropMusicStrip) els.btnDropMusicStrip.addEventListener('click', dropMusicOnStrip);
    if (els.btnDropMusicNormal) els.btnDropMusicNormal.addEventListener('click', dropMusicOnNormal);

    // Reset All (inline confirmation — clears stickers, text, and doodles)
    if (els.btnResetAll) {
      els.btnResetAll.addEventListener('click', () => {
        els.resetConfirmWrap.classList.remove('is-hidden');
        els.btnResetAll.classList.add('is-hidden');
      });
    }
    if (els.btnResetCancel) {
      els.btnResetCancel.addEventListener('click', () => {
        els.resetConfirmWrap.classList.add('is-hidden');
        els.btnResetAll.classList.remove('is-hidden');
      });
    }
    if (els.btnResetConfirm) {
      els.btnResetConfirm.addEventListener('click', () => {
        state.stickers = [];
        state.ncTexts = [];
        state.stripStrokes.length = 0;
        state.ncStrokes.length = 0;
        state.selectedStickerUid = null;
        state.selectedNcTextUid = null;
        rebuildStickerLayer();
        rebuildNcTextLayer();
        syncStickerInspector();
        syncDoodleCanvas(els.stripDoodleCanvas, state.stripStrokes);
        syncDoodleCanvas(els.ncDoodleCanvas, state.ncStrokes);
        els.resetConfirmWrap.classList.add('is-hidden');
        els.btnResetAll.classList.remove('is-hidden');
        showToast('Cleared stickers, text & doodles');
      });
    }

    // PWA Install Readiness Feedback
    window.addEventListener('beforeinstallprompt', () => {
      showToast('Add to Home screen ready');
    });

    // Keep sticker, text & doodle positions responsive on window resize
    window.addEventListener('resize', () => {
      layoutPlacedStickers();
      layoutNcTexts();
      syncDoodleCanvas(els.stripDoodleCanvas, state.stripStrokes);
      syncDoodleCanvas(els.ncDoodleCanvas, state.ncStrokes);
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        if (state.selectedStickerUid) {
          state.selectedStickerUid = null;
          layoutPlacedStickers();
          syncStickerInspector();
        }
        if (state.selectedNcTextUid) {
          state.selectedNcTextUid = null;
          layoutNcTexts();
        }
      }
    });
  }

  // ── Service Worker Registration ──────────────────────────────────────────
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
    }
  }

  // ── Init ─────────────────────────────────────────────────────────────────
  function init() {
    applyTheme(state.theme);
    document.body.dataset.activeView = state.view;
    syncSoundButtons();
    els.dateStampPreview.textContent = state.dateString;
    updateVaultBadge(getVault().length);
    renderFilterBars();
    renderFramesGrid();
    renderStickerGrid('coquette');
    renderSlotsUI();
    updateSlotHud();
    bindEvents();
    renderPreviewStrip();
    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
