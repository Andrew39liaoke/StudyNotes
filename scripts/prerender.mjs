// 把每章渲染成静态 HTML，填进 dist/ 里对应文件的 #root。
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../.prerender/entry-server.js';
import { pages } from '../src/catalog.js';

for (const { key, file } of pages) {
  const target = new URL(`../dist/${file}`, import.meta.url);
  const html = await readFile(target, 'utf8');
  const open = `<div id="root" data-chapter="${key}">`;
  if (!html.includes(`${open}</div>`)) {
    throw new Error(`${file} 里没有 data-chapter="${key}" 的挂载点，请核对 src/catalog.js`);
  }
  await writeFile(target, html.replace(`${open}</div>`, () => `${open}${render(key)}</div>`));
}

await rm(new URL('../.prerender/', import.meta.url), { recursive: true });
console.log(`已生成 ${pages.length} 个静态页面`);
