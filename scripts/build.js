import { build } from 'esbuild';
import { execSync } from 'child_process';
import { mkdirSync, existsSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const dist = join(root, 'dist');

mkdirSync(dist, { recursive: true });

execSync('npx tailwindcss -i ./src/content/input.css -o ./dist/styles.css --minify', {
  cwd: root,
  stdio: 'inherit',
});

await build({
  entryPoints: [join(root, 'src/content/index.js')],
  bundle: true,
  outfile: join(dist, 'content.js'),
  format: 'iife',
  target: ['chrome120'],
});

const { copyFileSync } = await import('fs');
copyFileSync(join(root, 'src/iframe/leilao/styles.css'), join(dist, 'leilao-styles.css'));

await build({
  entryPoints: [join(root, 'src/iframe/leilao/index.js')],
  bundle: true,
  outfile: join(dist, 'leilao-content.js'),
  format: 'iife',
  target: ['chrome120'],
});

const iconsDir = join(root, 'icons');
if (existsSync(iconsDir)) {
  mkdirSync(join(dist, 'icons'), { recursive: true });
  for (const size of [16, 48, 128]) {
    const src = join(iconsDir, `icon${size}.png`);
    if (existsSync(src)) {
      const { copyFileSync } = await import('fs');
      copyFileSync(src, join(dist, 'icons', `icon${size}.png`));
    }
  }
}

console.log('Build complete → dist/');
