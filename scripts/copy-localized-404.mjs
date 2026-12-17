import { copyFile } from 'node:fs/promises';

// Workers static assets select the nearest 404.html for an unknown path.
// Astro emits localized routes as 404/index.html, so provide that filename too.
for (const prefix of ['zh-cn', 'ja-jp', 'ko-kr']) {
  await copyFile(`dist/${prefix}/404/index.html`, `dist/${prefix}/404.html`);
}
