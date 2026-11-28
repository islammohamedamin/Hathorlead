// GitHub Pages serves a real 200 page for each top-level route by copying index.html into route folders.
import { copyFileSync, mkdirSync } from 'node:fs';
for (const r of ['attractions', 'shopping', 'book-trip', 'contact']) {
  mkdirSync(`dist/${r}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${r}/index.html`);
}
