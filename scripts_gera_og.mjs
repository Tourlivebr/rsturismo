import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const W = 1200;
const H = 630;
const LOGO = path.resolve(__dirname, 'public', 'images', 'logo_rsturismo.png');
const OUT = path.resolve(__dirname, 'public', 'images', 'og-rsturismo-1200x630.jpg');

const background = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b1915"/>
      <stop offset=".58" stop-color="#14251f"/>
      <stop offset="1" stop-color="#09120f"/>
    </linearGradient>
    <radialGradient id="glow" cx="28%" cy="48%" r="60%">
      <stop offset="0" stop-color="#b98b35" stop-opacity=".22"/>
      <stop offset="1" stop-color="#b98b35" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffe6a0"/>
      <stop offset=".48" stop-color="#e6b84f"/>
      <stop offset="1" stop-color="#b77b25"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <path d="M-70 490 C110 365 245 550 414 414 S690 330 818 225" fill="none" stroke="#d6aa53" stroke-opacity=".16" stroke-width="2"/>
  <path d="M-70 520 C120 390 240 585 430 445 S690 370 835 250" fill="none" stroke="#f5d88e" stroke-opacity=".08" stroke-width="1"/>
  <circle cx="290" cy="315" r="276" fill="none" stroke="url(#gold)" stroke-opacity=".62" stroke-width="2"/>
  <circle cx="290" cy="315" r="286" fill="none" stroke="#ffffff" stroke-opacity=".08" stroke-width="1"/>
  <path d="M595 92v446" stroke="#e6b84f" stroke-opacity=".48" stroke-width="2"/>
  <text x="660" y="190" fill="#e8bd62" font-family="Arial,Helvetica,sans-serif" font-size="17" font-weight="700" letter-spacing="4">SERRA GAÚCHA</text>
  <text x="655" y="276" fill="#fffaf0" font-family="Georgia,'Times New Roman',serif" font-size="54" font-weight="700">Gramado</text>
  <text x="655" y="340" fill="#fffaf0" font-family="Georgia,'Times New Roman',serif" font-size="54" font-weight="700">e Canela</text>
  <rect x="659" y="375" width="74" height="4" rx="2" fill="url(#gold)"/>
  <text x="655" y="425" fill="#e8e9df" font-family="Arial,Helvetica,sans-serif" font-size="22">Passeios, ingressos e translados</text>
  <text x="655" y="464" fill="#e8e9df" font-family="Arial,Helvetica,sans-serif" font-size="22">com atendimento local e personalizado.</text>
  <g font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" letter-spacing="1.5">
    <rect x="655" y="510" width="128" height="42" rx="21" fill="#ffffff" fill-opacity=".07" stroke="#e8bd62" stroke-opacity=".65"/>
    <text x="719" y="537" fill="#f5dfaa" text-anchor="middle">PASSEIOS</text>
    <rect x="797" y="510" width="142" height="42" rx="21" fill="#ffffff" fill-opacity=".07" stroke="#e8bd62" stroke-opacity=".65"/>
    <text x="868" y="537" fill="#f5dfaa" text-anchor="middle">INGRESSOS</text>
    <rect x="953" y="510" width="155" height="42" rx="21" fill="#ffffff" fill-opacity=".07" stroke="#e8bd62" stroke-opacity=".65"/>
    <text x="1030" y="537" fill="#f5dfaa" text-anchor="middle">TRANSLADOS</text>
  </g>
</svg>`);

const logo = await sharp(LOGO)
  .resize(530, 530, { fit: 'contain' })
  .png()
  .toBuffer();

await sharp(background)
  .composite([{ input: logo, left: 25, top: 50 }])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(OUT);

console.log(`OG gerada: ${OUT}`);
