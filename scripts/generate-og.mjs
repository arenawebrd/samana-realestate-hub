import sharp from 'sharp';
import { mkdir } from 'fs/promises';
import { join } from 'path';

const root = process.cwd();
const publicDir = join(root, 'public');
const ogDir = join(publicDir, 'og');

await mkdir(ogDir, { recursive: true });

// Brand icons from the vector logo.
await sharp(join(publicDir, 'logo.svg')).resize(512, 512).png().toFile(join(publicDir, 'logo.png'));
await sharp(join(publicDir, 'logo.svg'))
  .resize(180, 180)
  .png()
  .toFile(join(publicDir, 'apple-touch-icon.png'));
await sharp(join(publicDir, 'logo.svg'))
  .resize(32, 32)
  .png()
  .toFile(join(publicDir, 'favicon-32.png'));

const width = 1200;
const height = 630;

const background = await sharp(join(publicDir, 'images/home/hero.jpg'))
  .resize(width, height, { fit: 'cover', position: 'centre' })
  .modulate({ brightness: 0.7, saturation: 0.88 })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#082E33" stop-opacity="0.92"/>
      <stop offset="0.6" stop-color="#082E33" stop-opacity="0.62"/>
      <stop offset="1" stop-color="#082E33" stop-opacity="0.18"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#shade)"/>

  <g transform="translate(72 58)">
    <rect width="54" height="54" rx="15" fill="#0E4B52" stroke="#FFFDF8" stroke-opacity="0.18" stroke-width="1.5"/>
    <path d="M14 29 27 17l13 12" stroke="#FFFDF8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M18.5 29v8h17v-8" stroke="#FFFDF8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="0.9"/>
    <path d="M12 41.5c5-3.2 9.8-3.2 14.8 0s10 3.2 15 0" stroke="#D9B67A" stroke-width="2.3" stroke-linecap="round" fill="none"/>
  </g>

  <text x="148" y="84" fill="#FFFDF8" font-family="DejaVu Sans, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="2.4">SAMANÁ · REAL ESTATE GUIDE</text>
  <text x="148" y="108" fill="#FFFDF8" fill-opacity="0.62" font-family="DejaVu Sans, Arial, sans-serif" font-size="16" letter-spacing="1.2">SAMANA PROVINCE, DOMINICAN REPUBLIC</text>

  <text x="72" y="252" fill="#FFFDF8" font-family="DejaVu Serif, Georgia, serif" font-size="82">Find your place</text>
  <text x="72" y="340" fill="#FFFDF8" font-family="DejaVu Serif, Georgia, serif" font-size="82">in <tspan fill="#E6CF9F" font-style="italic">Samaná.</tspan></text>

  <rect x="72" y="382" width="86" height="3" fill="#D9B67A"/>

  <text x="72" y="440" fill="#F3EEE4" fill-opacity="0.84" font-family="DejaVu Sans, Arial, sans-serif" font-size="25">Agencies · Agents · Developers · Property services</text>
  <text x="72" y="484" fill="#D9B67A" font-family="DejaVu Sans, Arial, sans-serif" font-size="21" letter-spacing="0.6">Las Terrenas · Samaná · Las Galeras · El Valle · Sánchez · El Limón</text>

  <text x="72" y="570" fill="#FFFDF8" fill-opacity="0.72" font-family="DejaVu Sans, Arial, sans-serif" font-size="21" letter-spacing="0.8">samanarealestatehub.com</text>
</svg>
`);

await sharp(background)
  .composite([{ input: overlay, top: 0, left: 0 }])
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(join(ogDir, 'default.jpg'));

console.log('Generated logo.png, apple-touch-icon.png, favicon-32.png and og/default.jpg');
