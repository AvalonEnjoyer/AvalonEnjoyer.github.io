import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { siteConfig } from './site-config.mjs';
const { base, url } = siteConfig();
const projects = JSON.parse(await readFile('src/data/projects.json', 'utf8'));
const profile = JSON.parse(await readFile('src/data/profile.json', 'utf8'));
const escape = (text) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
for (const entry of [
  { path: '', description: profile.introduction },
  ...projects.map((p) => ({ path: `projects/${p.slug}/`, description: p.description })),
]) {
  const html = await readFile(`dist/${entry.path}index.html`, 'utf8');
  assert.ok(
    html.includes(`<meta name="description" content="${escape(entry.description)}"`),
    `Incorrect description: ${entry.path}`,
  );
  assert.ok(
    html.includes(`<meta property="og:description" content="${escape(entry.description)}"`),
  );
  assert.ok(html.includes(`href="${new URL(entry.path, url).href}"`));
  const person = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.equal(JSON.parse(person[1]).name, profile.name);
  for (const match of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
    assert.ok(match[1].startsWith(base), `Incorrect asset base: ${match[1]}`);
    await access(`dist/${match[1].slice(base.length)}`);
  }
}
for (const file of ['404.html', 'robots.txt', 'sitemap.xml', 'favicon.svg', '.nojekyll'])
  await access(`dist/${file}`);
console.log('Verified all static page metadata, structured data and local asset paths.');
