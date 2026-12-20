import { writeFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const previousOrigin = 'https://www.astroboat.in';
const destinationOrigin = 'https://space.astroboat.in';
const response = await fetch(`${previousOrigin}/sitemap.xml`);
if (!response.ok) throw new Error(`Legacy sitemap returned ${response.status}`);
const xml = await response.text();
const indexed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, loc]) => new URL(loc).pathname);
const publicFiles = await readdir('public', { recursive: true, withFileTypes: true });
const assets = publicFiles.filter((file) => file.isFile())
  .map((file) => encodeURI('/' + join(file.parentPath.replace(/^public\/?/, ''), file.name).replaceAll('\\', '/')));
const otherPages = ['/ask', '/articles', '/learn', '/satellites'];
const metadataRoutes = ['/feed.xml', '/robots.txt', '/sitemap.xml'];
const apiRoutes = ['/api/astrobot', '/api/gallery', '/api/diagnostics/content'];
const appIcons = ['/icon.svg', '/apple-icon.svg'];
const paths = [...new Set([...indexed, ...otherPages, ...metadataRoutes, ...apiRoutes, ...appIcons, ...assets])]
  .filter((path) => path !== '/').sort();
const map = {
  generatedAt: new Date().toISOString(),
  sources: ['https://astroboat.in', previousOrigin],
  destinationOrigin,
  root: { path: '/', action: 'reserve-for-parent-homepage' },
  query: 'preserve-original-query-string-and-encoding',
  fragment: 'browser-retained-when-source-fragment-is-unchanged',
  exact: paths.map((path) => ({ path, destination: destinationOrigin + path })),
  dynamic: [
    { path: '/briefs/:slug', destination: destinationOrigin + '/briefs/:slug', note: 'Includes historical aliases retained by the brief service and future slugs.' },
    { path: '/guides/:slug', destination: destinationOrigin + '/guides/:slug', note: 'Includes published guides absent from an older sitemap snapshot.' }
  ],
  exclusions: ['/', '/_next/*'],
  notes: ['Keep both legacy hosts attached to the astronomy deployment until the parent cutover.', 'Do not add a site-wide catch-all redirect. The parent site must own its new routes and assets.', 'Keep the original methods and bodies for API requests or update clients before cutover.']
};
await writeFile('migration/legacy-route-map.json', JSON.stringify(map, null, 2) + '\n');
console.log(`${indexed.length} indexed paths, ${paths.length} exact non-root mappings, ${map.dynamic.length} dynamic families`);
