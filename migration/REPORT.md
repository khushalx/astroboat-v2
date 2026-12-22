# Astroboat Space migration

The astronomy app lives at [space.astroboat.in](https://space.astroboat.in/) on Vercel. Cloudflare Pages handles both legacy hosts through the separate `astroboat-home` project. The parent and astronomy sites each publish their own sitemap and robots file. Their structured data identifies Astroboat as the publisher and Astroboat Space as the astronomy site.

## Route inventory

The [route map](legacy-route-map.json) covers 299 exact legacy paths and single slugs under `/briefs/`. The Space sitemap contains 267 URLs including its homepage and 254 guides. A sitemap lists published URLs and does not establish whether Google has indexed them.

Run `node migration/generate-route-map.mjs` from the repository root to merge current Space paths with historical ones. Review and copy the snapshot into the parent repository and regenerate its redirects. The parent handles page requests with 301 and API requests with 308. Existing target overrides are kept when the map is regenerated. The old production alias `astroboat-v2.vercel.app` redirects to the corresponding Space URL with 308. Browser API clients should call Space directly because cross-origin restrictions can affect redirected requests.

## Configuration audit

| Surface | Current behavior |
| --- | --- |
| Canonical, metadata base, Open Graph, Twitter and JSON-LD | Page URLs use `space.astroboat.in`. The publisher identity points to the parent organization. |
| Sitemap, robots and RSS | They derive from the same origin. The SEO audit and unit tests expect the new host. |
| Navigation and sharing | Internal navigation is relative. Gallery, guide and brief share links use the canonical Space origin. |
| APIs and CORS | API clients use same-origin relative requests. The route handlers contain no hostname allowlist. Remote image hosts in `next.config.ts` belong to NASA and astronomy publishers and were retained. |
| Environment and analytics | There is no authentication callback URL. NASA, Groq and Redis tokens stay on the server. Space uses the existing GA measurement ID by default. An empty `NEXT_PUBLIC_GA_ID` disables it. Vercel Analytics still uses its existing component. |
| Brand and parent link | The visual identity remains Astroboat. A small footer link leads to the parent site on desktop and mobile. The publisher name was retained. |
| Content crawler identity | The source-fetch user agent now names the Space host. External publisher, Tools and Games URLs were left intact. |

## Validation

The production build, lint and type checks passed. With the production server running, all 341 tests passed including the rendered guide and SEO checks. The SEO audit checked 309 internal links. See [the SEO guide](../docs/seo.md) for the commands.

The local build used memory for history and one upstream feed blocked automated access. All 40 current brief links resolved in a live check. Older links depend on production Redis for durable history. Current feed availability alone cannot verify that configuration.
