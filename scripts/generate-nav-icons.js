const sharp = require('sharp');
const path = require('path');

const dir = path.join(__dirname, '..', 'src', 'assets', 'icons');

const search = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none">
  <circle cx="11" cy="11" r="6.5" stroke="#121212" stroke-width="1.8"/>
  <path d="M16.5 16.5L21 21" stroke="#121212" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

const bell = `<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 24 24" fill="none">
  <path d="M6 16h12l-1.2-1.8a6.2 6.2 0 0 1-1-3.4V9a3.8 3.8 0 1 0-7.6 0v1.8c0 1.2-.35 2.4-1 3.4L6 16z" stroke="#121212" stroke-width="1.8" stroke-linejoin="round"/>
  <path d="M10 18a2 2 0 0 0 4 0" stroke="#121212" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

(async () => {
  await sharp(Buffer.from(search)).png().toFile(path.join(dir, 'search.png'));
  await sharp(Buffer.from(bell)).png().toFile(path.join(dir, 'notification.png'));
  console.log('icons ok');
})().catch(err => {
  console.error(err);
  process.exit(1);
});
