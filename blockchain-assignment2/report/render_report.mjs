import fs from 'node:fs/promises'; 
import path from 'node:path'; 
import { fileURLToPath, pathToFileURL } from 'node:url'; 
import { createRequire } from 'node:module'; 
const here_artificial = path.dirname(fileURLToPath(import.meta.url)); 
const require_artificial = createRequire(import.meta.url); 
let canvas_artificial, pdfjsPath_artificial; 
try { canvas_artificial = require_artificial('@napi-rs/canvas'); pdfjsPath_artificial = require_artificial.resolve('pdfjs-dist/legacy/build/pdf.mjs'); } 
catch { const tools_artificial = createRequire(path.resolve(here_artificial, '../../.report-tools/package.json')); canvas_artificial = tools_artificial('@napi-rs/canvas'); pdfjsPath_artificial = tools_artificial.resolve('pdfjs-dist/legacy/build/pdf.mjs'); } 
globalThis.DOMMatrix = canvas_artificial.DOMMatrix; 
globalThis.ImageData = canvas_artificial.ImageData; 
globalThis.Path2D = canvas_artificial.Path2D; 
const pdfjs_artificial = await import(pathToFileURL(pdfjsPath_artificial).href); 
const input_artificial = path.resolve(here_artificial, '../output/pdf/Assignment_2_Report.pdf'); 
const output_artificial = path.resolve(here_artificial, '../output/review'); 
await fs.mkdir(output_artificial, { recursive: true }); 
const document_artificial = await pdfjs_artificial.getDocument({ data: new Uint8Array(await fs.readFile(input_artificial)), useSystemFonts: true, disableFontFace: false }).promise; 
const texts_artificial = []; 
for (let number_artificial = 1; number_artificial <= document_artificial.numPages; number_artificial++) { 
  const page_artificial = await document_artificial.getPage(number_artificial), viewport_artificial = page_artificial.getViewport({ scale: 1.5 }); 
  const image_artificial = canvas_artificial.createCanvas(Math.ceil(viewport_artificial.width), Math.ceil(viewport_artificial.height)); 
  await page_artificial.render({ canvasContext: image_artificial.getContext('2d'), viewport: viewport_artificial }).promise; 
  await fs.writeFile(path.join(output_artificial, 'page-' + String(number_artificial).padStart(2, '0') + '.png'), image_artificial.toBuffer('image/png')); 
  const text_artificial = await page_artificial.getTextContent(); 
  texts_artificial.push({ page: number_artificial, text: text_artificial.items.map(item_artificial => item_artificial.str).join(' ') }); 
} 
await fs.writeFile(path.join(output_artificial, 'text.json'), JSON.stringify(texts_artificial, null, 2)); 
console.log(JSON.stringify({ pages: document_artificial.numPages, output: output_artificial })); 
await document_artificial.destroy?.(); 
