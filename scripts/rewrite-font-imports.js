const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'src');

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else if (/\.(tsx|ts)$/.test(entry.name)) files.push(full);
  }
  return files;
}

function rewrite(file) {
  if (file.endsWith(`${path.sep}theme${path.sep}FontText.tsx`)) return false;

  let source = fs.readFileSync(file, 'utf8');
  const importRe = /import\s*\{([^}]+)\}\s*from\s*['"]react-native['"];?/;
  const match = source.match(importRe);
  if (!match) return false;

  const names = match[1].split(',').map(s => s.trim()).filter(Boolean);
  const textNames = [];
  const otherNames = [];

  for (const name of names) {
    const local = name.split(/\s+as\s+/).pop().trim();
    const imported = name.split(/\s+as\s+/)[0].trim();
    if (imported === 'Text' || imported === 'TextInput') {
      textNames.push(name);
    } else {
      otherNames.push(name);
    }
  }

  if (textNames.length === 0) return false;

  const rnImport =
    otherNames.length > 0
      ? `import { ${otherNames.join(', ')} } from 'react-native';`
      : '';
  const fontImport = `import { ${textNames.join(', ')} } from '@/theme/FontText';`;

  const replacement = [rnImport, fontImport].filter(Boolean).join('\n');
  source = source.replace(importRe, replacement);
  fs.writeFileSync(file, source);
  return true;
}

const changed = walk(root).filter(rewrite);
console.log(`Updated ${changed.length} files`);
changed.forEach(f => console.log(' -', path.relative(root, f)));
