#!/usr/bin/env node
/**
 * Builds a self-contained, Artifact-safe preview of a manual HTML file:
 *  - strips the Google Fonts + Font Awesome CDN <link> tags (Artifacts block external CDNs)
 *  - replaces every <i class="fas fa-X"> with an inline SVG <use> against a bundled sprite
 *  - inlines every screenshot as a base64 data: URI (Artifacts can't read local files)
 *
 * Usage:
 *   node build-preview.mjs <input.html> [--assets <dir-of-jpgs>] [--out <output.html>]
 *
 * Defaults: --assets ./preview-assets, --out <input>-preview.html (same directory as input)
 *
 * The input HTML must reference screenshots as manual-assets/<name>.png (relative paths) —
 * this script looks up <name>.jpg in --assets for each one. Generate those JPGs first with
 * sips, e.g.:
 *   sips -Z 1440 -s format jpeg -s formatOptions 78 manual-assets/foo.png --out preview-assets/foo.jpg
 */
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname, basename, extname } from 'path';

const args = process.argv.slice(2);
const inputPath = args[0];
if (!inputPath) {
  console.error('Usage: node build-preview.mjs <input.html> [--assets <dir>] [--out <output.html>]');
  process.exit(1);
}
const inputDir = dirname(inputPath);
const flagIdx = (name) => args.indexOf(name);
const assetsDir = flagIdx('--assets') > -1 ? args[flagIdx('--assets') + 1] : join(inputDir, 'preview-assets');
const outPath = flagIdx('--out') > -1
  ? args[flagIdx('--out') + 1]
  : join(inputDir, `${basename(inputPath, extname(inputPath))}-preview.html`);

let html = readFileSync(inputPath, 'utf8');

// 1. Remove external CDN links (fonts + fontawesome) — CSP-blocked in Artifacts
html = html.replace(/<link rel="preconnect"[^>]*>\n?/g, '');
html = html.replace(/<link href="https:\/\/fonts\.googleapis[^"]*"[^>]*>\n?/g, '');
html = html.replace(/<link rel="stylesheet" href="https:\/\/cdnjs\.cloudflare[^"]*">\n?/g, '');

// 2. Icon sprite (inline SVG replacing FontAwesome glyphs).
// This is a starter set covering commonly-used icons — it grows across projects.
// If the grep step below reports a class missing here, hand-draw a simple 24x24
// stroke icon (viewBox 0 0 24 24, stroke="currentColor", 2px stroke, round caps) —
// it doesn't need to match Font Awesome's actual glyph, just be recognizable.
const ICONS = {
  'fa-book': '<path d="M3 5c2-1 5-1 7 0v14c-2-1-5-1-7 0V5z"/><path d="M21 5c-2-1-5-1-7 0v14c2-1 5-1 7 0V5z"/>',
  'fa-route': '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h4a4 4 0 0 0 4-4V10a4 4 0 0 1 4-4" stroke-dasharray="3 3"/>',
  'fa-building': '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/>',
  'fa-user-circle': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6 19c1.5-3 4-4 6-4s4.5 1 6 4"/>',
  'fa-list': '<line x1="8" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="20" y2="12"/><line x1="8" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4" cy="18" r="1" fill="currentColor" stroke="none"/>',
  'fa-circle-info': '<circle cx="12" cy="12" r="9"/><line x1="12" y1="11" x2="12" y2="16"/><circle cx="12" cy="7.5" r="0.9" fill="currentColor" stroke="none"/>',
  'fa-columns': '<rect x="3" y="4" width="18" height="16" rx="1"/><line x1="10" y1="4" x2="10" y2="20"/>',
  'fa-users': '<circle cx="9" cy="8" r="3"/><path d="M3 19c1-3.5 3.5-5 6-5s5 1.5 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 13c2 .2 3.7 1.4 4.5 3.6"/>',
  'fa-file-contract': '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><line x1="9.5" y1="11" x2="15" y2="11"/><line x1="9.5" y1="14" x2="15" y2="14"/><path d="M9.5 17.5c.5-.7 1.2-.7 1.7 0s1.2.7 1.7 0 1.2-.7 1.7 0"/>',
  'fa-money-bill-wave': '<rect x="2.5" y="6.5" width="19" height="11" rx="2"/><circle cx="12" cy="12" r="2.5"/><line x1="5.5" y1="9" x2="5.5" y2="9.01"/><line x1="18.5" y1="15" x2="18.5" y2="15.01"/>',
  'fa-boxes': '<rect x="3" y="10" width="7" height="7"/><rect x="14" y="10" width="7" height="7"/><rect x="8.5" y="3" width="7" height="7"/>',
  'fa-store': '<path d="M4 4h16l2 6H2z"/><path d="M4 10v10h16V10"/><path d="M9 20v-5h6v5"/>',
  'fa-utensils': '<path d="M7 2v8a2 2 0 0 0 2 2v10"/><path d="M5 2v6M9 2v6"/><path d="M17 2c-1.5 0-3 1.5-3 4v4c0 1 .5 2 2 2v10"/>',
  'fa-chart-line': '<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  'fa-tachometer-alt': '<path d="M4 16a8 8 0 0 1 16 0"/><line x1="12" y1="16" x2="16" y2="11"/><circle cx="12" cy="16" r="1" fill="currentColor" stroke="none"/>',
  'fa-sitemap': '<rect x="9" y="3" width="6" height="4"/><rect x="2" y="15" width="6" height="4"/><rect x="16" y="15" width="6" height="4"/><path d="M12 7v4M12 11H5v4M12 11h7v4"/>',
  'fa-map-marker-alt': '<path d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.4"/>',
  'fa-drumstick-bite': '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/>',
  'fa-clipboard-list': '<rect x="5" y="4" width="14" height="17" rx="1.5"/><rect x="9" y="2.5" width="6" height="3" rx="1"/><line x1="8" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="13" y2="18"/>',
  'fa-calendar-alt': '<rect x="3" y="5" width="18" height="16" rx="1.5"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/>',
  'fa-check-double': '<path d="M1 12l3.5 3.5L12 8"/><path d="M9 12l3.5 3.5L20 8"/>',
  'fa-arrow-right-arrow-left': '<path d="M4 8h13"/><path d="M13 4l4 4-4 4"/><path d="M20 16H7"/><path d="M11 20l-4-4 4-4"/>',
  'fa-triangle-exclamation': '<path d="M12 3l10 18H2z"/><line x1="12" y1="9" x2="12" y2="14"/><circle cx="12" cy="17.2" r="0.9" fill="currentColor" stroke="none"/>',
  'fa-circle': '<circle cx="12" cy="12" r="8" fill="currentColor" stroke="none"/>',
  'fa-handshake': '<path d="M2 12l5-4 3 2h4l3-2 5 4"/><path d="M9 10l3 3 3-3"/>',
};

const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
${Object.entries(ICONS).map(([name, path]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${path}</symbol>`).join('\n')}
</defs>
</svg>`;

html = html.replace('<body>', `<body>\n${sprite}`);

// 3. Replace <i class="fas fa-XXXX [extra-class]" ...></i> with inline <svg><use></svg>
const usedIcons = new Set();
html = html.replace(/<i class="fas (fa-[a-z0-9-]+)( [a-z0-9-]+)?"( style="[^"]*")?><\/i>/g, (m, iconName, extraClass, style) => {
  usedIcons.add(iconName);
  const isDot = iconName === 'fa-circle';
  const cls = (isDot ? 'ic-dot' : 'ic') + (extraClass || '');
  return `<svg class="${cls}"${style || ''}><use href="#i-${iconName}"/></svg>`;
});
const missing = [...usedIcons].filter((name) => !ICONS[name]);
if (missing.length) {
  console.warn(`\n⚠ Missing icon defs for: ${missing.join(', ')}`);
  console.warn('  These <i class="fas ..."> tags were left untouched (they will render as empty).');
  console.warn('  Add a stroke-based 24x24 SVG for each to the ICONS map above, then rerun.\n');
}

// 4. Inline icon CSS
html = html.replace('</style>', `
.ic{width:1em;height:1em;display:inline-block;vertical-align:-0.14em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}
.ic-dot{width:.6em;height:.6em;display:inline-block;vertical-align:-0.02em;}
</style>`);

// 5. Inline the screenshots as base64 JPEG data URIs
let missingAssets = [];
html = html.replace(/src="manual-assets\/([a-zA-Z0-9_-]+)\.png"/g, (m, name) => {
  const jpgPath = join(assetsDir, `${name}.jpg`);
  if (!existsSync(jpgPath)) {
    missingAssets.push(name);
    return m; // leave the original src in place so the gap is obvious
  }
  const data = readFileSync(jpgPath).toString('base64');
  return `src="data:image/jpeg;base64,${data}"`;
});
if (missingAssets.length) {
  console.warn(`\n⚠ Missing preview JPGs for: ${missingAssets.join(', ')}`);
  console.warn(`  Generate them with sips into ${assetsDir}/, then rerun.\n`);
}

writeFileSync(outPath, html);
console.log(`Built ${outPath} — ${(html.length / 1024 / 1024).toFixed(2)} MB`);
