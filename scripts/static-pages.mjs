import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { siteConfig } from './site-config.mjs';
const { url } = siteConfig();
const projects = JSON.parse(await readFile('src/data/projects.json', 'utf8'));
const profile = JSON.parse(await readFile('src/data/profile.json', 'utf8'));
if (profile.resume) await access(`public/${profile.resume}`);
const template = await readFile('dist/index.html', 'utf8');
const escape = (text) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url,
  sameAs: [profile.github, profile.linkedin],
};
function page(title, description, path) {
  const canonical = new URL(path, url).href;
  return template
    .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escape(description)}" />`,
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escape(title)}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escape(description)}" />`,
    )
    .replace(
      '</head>',
      `<link rel="canonical" href="${escape(canonical)}" /><meta property="og:url" content="${escape(canonical)}" /><script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script></head>`,
    );
}
const paths = [''];
for (const project of projects) {
  await access(`src/content/projects/${project.slug}.md`);
  if (project.image) await access(`public/${project.image.src}`);
  const path = `projects/${project.slug}/`;
  paths.push(path);
  await mkdir(`dist/${path}`, { recursive: true });
  await writeFile(
    `dist/${path}index.html`,
    page(`${project.name} — ${profile.name}`, project.description, path),
  );
}
await writeFile(
  'dist/index.html',
  page(`${profile.name} — ${profile.role}`, profile.introduction, ''),
);
await writeFile(
  'dist/404.html',
  page(
    `Page not found — ${profile.name}`,
    `Explore ${profile.name}’s engineering projects.`,
    '404.html',
  ).replace('</head>', '<meta name="robots" content="noindex" /></head>'),
);
await writeFile(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${escape(new URL(path, url).href)}</loc></url>`).join('')}</urlset>\n`,
);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${url}sitemap.xml\n`);
await writeFile('dist/.nojekyll', '');
console.log(`Generated ${paths.length} static pages, 404, sitemap and robots.txt for ${url}`);
