export function siteConfig(env = process.env) {
  const repository = env.GITHUB_REPOSITORY || 'AvalonEnjoyer/AvalonEnjoyer.github.io';
  const [owner, name] = repository.split('/');
  const base =
    env.VITE_BASE_PATH ||
    (env.GITHUB_REPOSITORY && name.toLowerCase() !== `${owner.toLowerCase()}.github.io`
      ? `/${name}/`
      : '/');
  if (!base.startsWith('/') || !base.endsWith('/'))
    throw new Error('VITE_BASE_PATH must start and end with /');
  const url = (
    env.SITE_URL ||
    `https://${owner}.github.io${name.toLowerCase() === `${owner.toLowerCase()}.github.io` ? '/' : `/${name}/`}`
  ).replace(/\/?$/, '/');
  return { base, url };
}
