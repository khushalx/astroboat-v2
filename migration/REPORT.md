# Astroboat Space domain preparation

The astronomy application is prepared to identify `https://space.astroboat.in` as its canonical origin. The visual design, page structure and product behavior remain in place. The apex and www hostnames still serve the existing Vercel deployment. The Space host also serves the astronomy app. There is no application level redirect, so both legacy hosts continue serving the site during the transition. The changes in this commit are local and have not been deployed.

## Route inventory

The live www sitemap yielded 267 indexed paths, including the home page and 254 published guide URLs. The repository adds four reachable paused or nonindexed pages, three API routes, three discovery files, public images and textures, and the app icons. All non-root paths are listed individually in [legacy-route-map.json](legacy-route-map.json). The map contains 296 exact mappings. It also specifies `/briefs/:slug` and `/guides/:slug` rules for dynamic and historical slugs. Brief IDs come from live feeds and can be retained in the durable store, so no snapshot can enumerate every brief slug. The dynamic rule is necessary even when the exact guide URLs are enumerated.

The parent homepage should own `/`. The map deliberately excludes the root and `/_next/*`. During cutover, install only the listed redirects and two dynamic families after confirming they do not conflict with parent assets or newly created parent routes. Preserve the original query string verbatim. Fragments remain in the browser and should keep working because the destination path is unchanged. Do not deploy this redirect map in the astronomy application.

API paths are included for completeness. Ordinary browser page navigation can use a permanent redirect after cutover. A redirected POST may be rejected by cross-origin rules in clients, so test any clients that call the old assistant endpoint before moving those API routes.

## Configuration audit

| Surface | Preparation |
| --- | --- |
| Canonical, metadata base, Open Graph, Twitter and JSON-LD | The shared `SITE_URL` now points to `space.astroboat.in`; route metadata and schema derive from it. |
| Sitemap, robots and RSS | They derive from the same origin. The SEO audit and unit tests expect the new host. |
| Navigation and sharing | Internal navigation is relative. Share URLs derive from `SITE_URL`, except the gallery lightbox, which uses `window.location.origin` and therefore remains valid on either host during transition. |
| APIs and CORS | API clients use same-origin relative requests. The route handlers contain no hostname allowlist. Remote image hosts in `next.config.ts` belong to NASA and astronomy publishers and were retained. |
| Environment and analytics | There is no authentication or callback URL. NASA, Groq and Redis tokens are server-side and host independent. Google and Bing verification tokens need new host validation in their respective consoles. The existing GA measurement ID remains the default so tracking continues on the legacy hosts. `NEXT_PUBLIC_GA_ID` can switch to a Space-specific property before cutover; an explicit empty value disables it. Vercel Analytics still loads through its existing component. |
| Brand and parent link | The visual identity remains Astroboat. A small footer link leads to the new parent site. The publisher name was retained. |
| Content crawler identity | The source-fetch user agent now names the Space host. External publisher, Tools and Games URLs were left intact. |

## Transition checks

1. Verify the existing `space.astroboat.in` assignment on the astronomy deployment while keeping apex and www attached. During preparation, all three hosts returned the Moon page with HTTP 200. The current deployed HTML still declares the www canonical on each host; it will change after this commit is deployed.
2. Configure host-specific search verification tokens and, if wanted, a dedicated Space GA measurement ID. Check the site's privacy wording and analytics consent settings in the deployment environment.
3. Visit the new host's representative pages, every API endpoint used by the site, `robots.txt`, `sitemap.xml`, `feed.xml`, an article, a guide, and the image share link. Check canonical and OG URLs in page source. Confirm both legacy hosts continue to serve the app during this stage.
4. Deploy the separate parent homepage and its explicit redirect rules during an authorized cutover. Retain a rollback snapshot of both domain assignments and redirect rules.

The production build reported that Redis history credentials were absent locally. The build still completed, but old brief aliases stored only in memory cannot survive a cold start without the existing production Redis connection. Verify that connection before cutover.

The exact mapping is a handoff artifact. DNS, Vercel domains and production routing were not changed.

## Validation completed

- `npm run lint` and `npm run typecheck` passed.
- `npm test` passed 337 tests, with four optional rendered-page cases skipped because they require a running server. The separate `npm run test:seo` against the local production server passed all 11 checks, including both rendered cases.
- The final `npm run build` completed. The build prerendered 254 guides and kept `/briefs/[slug]` dynamic.
- `npm run seo:audit` passed on the local production server. It checked 18 page routes, the crawler files, a live brief, missing-page responses and 309 internal links. Canonicals, social previews, RSS discovery and JSON-LD pointed to Space.
- HTTP checks found that the apex still redirects to www and that www and Space both serve `/moon` with status 200. The deployed version still has www canonicals because this commit has not been released.

The local build reported degraded upstream brief feeds and missing local Redis credentials. The app continued through those upstream failures. The production Redis setting and historical brief resolution need to be verified on Vercel before legacy domain cutover.
