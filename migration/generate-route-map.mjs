import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const previousOrigin = 'https://www.astroboat.in';
const destinationOrigin = 'https://space.astroboat.in';
// Both legacy hosts now publish only the parent sitemap. Keep historical
// mappings even if a path disappears from the current Space sitemap.
const previous = JSON.parse(await readFile('migration/legacy-route-map.json', 'utf8'));
const response = await fetch(`${destinationOrigin}/sitemap.xml`, { redirect: 'error', signal: AbortSignal.timeout(15000) });
if (!response.ok) throw new Error(`Space sitemap returned ${response.status}`);
const xml = await response.text();
const indexed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, loc]) => {
    const url = new URL(loc);
    if (url.origin !== destinationOrigin) throw new Error(`Unexpected sitemap URL ${loc}`);
    return url.pathname;
  });
if (!indexed.includes('/moon') || !indexed.includes('/guides')) throw new Error('Incomplete Space sitemap');
const publicFiles = await readdir('public', { recursive: true, withFileTypes: true });
const assets = publicFiles.filter((file) => file.isFile())
  .map((file) => encodeURI('/' + join(file.parentPath.replace(/^public\/?/, ''), file.name).replaceAll('\\', '/')));
const otherPages = ['/ask', '/articles', '/learn', '/satellites'];
const metadataRoutes = ['/feed.xml'];
const parentPaths = ['/', '/index.html', '/robots.txt', '/sitemap.xml', '/app-ads.txt', '/google*.html', '/BingSiteAuth.xml'];
const apiRoutes = ['/api/astrobot', '/api/gallery', '/api/diagnostics/content'];
const appIcons = ['/icon.svg', '/apple-icon.svg'];
const previousDestinations = new Map(previous.exact.map(({ path, destination }) => [path, destination]));
const paths = [...new Set([...previous.exact.map(({path}) => path), ...indexed, ...otherPages, ...metadataRoutes, ...apiRoutes, ...appIcons, ...assets])]
  .filter((path) => !parentPaths.includes(path) && !/^\/google[^/]+\.html$/i.test(path)).sort();
const map = {
  generatedAt: new Date().toISOString(),
  sources: ['https://astroboat.in', previousOrigin],
  destinationOrigin,
  root: { path: '/', action: 'reserve-for-parent-homepage' },
  query: 'preserve-original-query-string-and-encoding',
  fragment: 'browser-retained-when-source-fragment-is-unchanged',
  exact: paths.map((path) => ({ path, destination: previousDestinations.get(path) ?? destinationOrigin + path })),
  dynamic: [
    { path: '/briefs/:slug', destination: destinationOrigin + '/briefs/:slug', note: 'Includes historical aliases retained by the brief service and future slugs.' }
  ],
  exclusions: [...parentPaths, '/_next/*'],
  notes: ['Only the parent site handles legacy redirects. Keep the homepage and crawler files on the parent.', 'Send pages to Space with 301 and APIs with 308 to preserve request methods and bodies.']
};
await writeFile('migration/legacy-route-map.json', JSON.stringify(map, null, 2) + '\n');
console.log(`${indexed.length} sitemap paths, ${paths.length} exact non-root mappings, ${map.dynamic.length} dynamic families`);
