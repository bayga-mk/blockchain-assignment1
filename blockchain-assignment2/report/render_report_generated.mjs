// [AI] Codex generated this PDF rendering helper for visual quality review. // [AI] Codex
import fs from 'node:fs/promises'; // [AI] Codex
import path from 'node:path'; // [AI] Codex
import { fileURLToPath, pathToFileURL } from 'node:url'; // [AI] Codex
import { createRequire } from 'node:module'; // [AI] Codex
const here_artificial = path.dirname(fileURLToPath(import.meta.url)); // [AI] Codex
const require_artificial = createRequire(import.meta.url); // [AI] Codex
let canvas_artificial, pdfjsPath_artificial; // [AI] Codex
try { canvas_artificial = require_artificial('@napi-rs/canvas'); pdfjsPath_artificial = require_artificial.resolve('pdfjs-dist/legacy/build/pdf.mjs'); } // [AI] Codex
catch { const tools_artificial = createRequire(path.resolve(here_artificial, '../../.report-tools/package.json')); canvas_artificial = tools_artificial('@napi-rs/canvas'); pdfjsPath_artificial = tools_artificial.resolve('pdfjs-dist/legacy/build/pdf.mjs'); } // [AI] Codex
globalThis.DOMMatrix = canvas_artificial.DOMMatrix; // [AI] Codex
globalThis.ImageData = canvas_artificial.ImageData; // [AI] Codex
globalThis.Path2D = canvas_artificial.Path2D; // [AI] Codex
const pdfjs_artificial = await import(pathToFileURL(pdfjsPath_artificial).href); // [AI] Codex
const input_artificial = path.resolve(here_artificial, '../output/pdf/Assignment_2_Report.pdf'); // [AI] Codex
const output_artificial = path.resolve(here_artificial, '../output/review'); // [AI] Codex
await fs.mkdir(output_artificial, { recursive: true }); // [AI] Codex
const document_artificial = await pdfjs_artificial.getDocument({ data: new Uint8Array(await fs.readFile(input_artificial)), useSystemFonts: true, disableFontFace: false }).promise; // [AI] Codex
const texts_artificial = []; // [AI] Codex
for (let number_artificial = 1; number_artificial <= document_artificial.numPages; number_artificial++) { // [AI] Codex
  const page_artificial = await document_artificial.getPage(number_artificial), viewport_artificial = page_artificial.getViewport({ scale: 1.5 }); // [AI] Codex
  const image_artificial = canvas_artificial.createCanvas(Math.ceil(viewport_artificial.width), Math.ceil(viewport_artificial.height)); // [AI] Codex
  await page_artificial.render({ canvasContext: image_artificial.getContext('2d'), viewport: viewport_artificial }).promise; // [AI] Codex
  await fs.writeFile(path.join(output_artificial, 'page-' + String(number_artificial).padStart(2, '0') + '.png'), image_artificial.toBuffer('image/png')); // [AI] Codex
  const text_artificial = await page_artificial.getTextContent(); // [AI] Codex
  texts_artificial.push({ page: number_artificial, text: text_artificial.items.map(item_artificial => item_artificial.str).join(' ') }); // [AI] Codex
} // [AI] Codex
await fs.writeFile(path.join(output_artificial, 'text.json'), JSON.stringify(texts_artificial, null, 2)); // [AI] Codex
console.log(JSON.stringify({ pages: document_artificial.numPages, output: output_artificial })); // [AI] Codex
await document_artificial.destroy?.(); // [AI] Codex
