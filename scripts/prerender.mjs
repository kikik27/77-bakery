import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const ssrOutDir = path.join(rootDir, 'dist-ssr');
const distHtmlPath = path.join(rootDir, 'dist', 'index.html');

execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr', {
  cwd: rootDir,
  stdio: 'inherit',
});

const entryUrl = pathToFileURL(path.join(ssrOutDir, 'entry-server.js')).href;
const { render } = await import(entryUrl);
const appHtml = render();

const template = fs.readFileSync(distHtmlPath, 'utf-8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('Placeholder <!--app-html--> tidak ditemukan di dist/index.html');
}

const prerendered = template.replace('<!--app-html-->', appHtml);
fs.writeFileSync(distHtmlPath, prerendered, 'utf-8');
fs.rmSync(ssrOutDir, { recursive: true, force: true });

console.log(`Prerendered dist/index.html (${Buffer.byteLength(prerendered, 'utf-8')} bytes)`);
