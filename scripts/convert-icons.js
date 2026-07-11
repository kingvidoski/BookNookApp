const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const dir = path.join(__dirname, '..', 'src', 'assets', 'icons');

async function convert() {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));

  for (const file of files) {
    const filePath = path.join(dir, file);
    const raw = fs.readFileSync(filePath, 'utf8');

    if (!raw.trimStart().startsWith('<svg')) {
      console.log(`${file}: already raster, skip`);
      continue;
    }

    const svg = raw
      .replace(/fill="var\(--fill-0,\s*#[A-Fa-f0-9]+\)"/g, 'fill="#1E1E1E"')
      .replace(/fill="var\(--fill-0,[^"]+\)"/g, 'fill="#1E1E1E"')
      .replace(/\swidth="[^"]*"/, ' width="72"')
      .replace(/\sheight="[^"]*"/, ' height="72"');

    await sharp(Buffer.from(svg))
      .resize(72, 72, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toFile(filePath);

    console.log(`converted ${file}`);
  }
}

convert().catch(err => {
  console.error(err);
  process.exit(1);
});
