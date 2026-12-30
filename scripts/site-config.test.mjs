import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { siteConfig } from './site-config.mjs';
test('GitHub project deployment uses repository base and URL', () => {
  assert.deepEqual(siteConfig({ GITHUB_REPOSITORY: 'AvalonEnjoyer/engineering' }), {
    base: '/engineering/',
    url: 'https://AvalonEnjoyer.github.io/engineering/',
  });
});
test('GitHub user site deploys at root, ignoring case', () => {
  assert.deepEqual(siteConfig({ GITHUB_REPOSITORY: 'AvalonEnjoyer/avalonenjoyer.github.io' }), {
    base: '/',
    url: 'https://AvalonEnjoyer.github.io/',
  });
});
test('Custom domains can explicitly use a root base', () => {
  assert.deepEqual(
    siteConfig({
      GITHUB_REPOSITORY: 'AvalonEnjoyer/portfolio',
      SITE_URL: 'https://example.com',
      VITE_BASE_PATH: '/',
    }),
    { base: '/', url: 'https://example.com/' },
  );
});
test('Invalid base paths are rejected', () => {
  assert.throws(() => siteConfig({ VITE_BASE_PATH: 'portfolio' }));
});
test('Every unique project has a case study and valid optional links', async () => {
  const projects = JSON.parse(await readFile('src/data/projects.json', 'utf8'));
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9-]+$/);
    await access(`src/content/projects/${project.slug}.md`);
    const content = await readFile(`src/content/projects/${project.slug}.md`, 'utf8');
    assert.equal((content.match(/^## /gm) || []).length, 10);
    for (const link of [project.repository, project.demo].filter(Boolean))
      assert.equal(new URL(link).protocol, 'https:');
  }
});

test('Default local build targets the root portfolio website', () => {
  assert.deepEqual(siteConfig({}), { base: '/', url: 'https://AvalonEnjoyer.github.io/' });
});
