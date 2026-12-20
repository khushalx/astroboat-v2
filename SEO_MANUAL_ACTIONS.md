# Astroboat: actions outside the codebase

## Before deployment

1. Read the new [NEO guide](lib/guides.ts), verify its scientific statements against the linked NASA/JPL pages, and confirm `publishedAt` is the actual first public date. Add `updatedAt` only after a real content edit. The guide uses the organization name Astroboat as author.
2. Verify the existing `space.astroboat.in` assignment on the astronomy deployment. Keep both legacy domains attached and serving the app until a separately authorized parent-site cutover. The code emits Space canonicals on all three hosts.
3. Visit `https://space.astroboat.in/robots.txt`, `https://space.astroboat.in/sitemap.xml`, `https://space.astroboat.in/feed.xml`, and the new guide. Check live feed availability and the latest Moon/event timestamps after deployment.

## Google Search Console

1. Add a **Domain property** for `astroboat.in` and verify it using the DNS TXT record Google provides. DNS verification covers both apex and `www`. If DNS access is unavailable, add a URL-prefix property for `https://space.astroboat.in/` and put its HTML-tag token (the `content` value only) into Vercel's `GOOGLE_SITE_VERIFICATION` environment variable, then redeploy.
2. Submit exactly `https://space.astroboat.in/sitemap.xml` in **Sitemaps**. The sitemap already includes `https://space.astroboat.in/guides/what-is-a-near-earth-object`; it does not need a separate sitemap submission.
3. Use **URL Inspection** on `https://space.astroboat.in/`, `https://space.astroboat.in/moon`, `https://space.astroboat.in/asteroids`, and `https://space.astroboat.in/guides/what-is-a-near-earth-object`. Check that the Google-selected canonical matches the declared Space URL. Monitor Pages and Core Web Vitals after Google recrawls; indexing is not immediate.

## Bing Webmaster Tools

Add the same domain, verify via its DNS method or use its meta-tag token in `BING_SITE_VERIFICATION`, redeploy, and submit `https://space.astroboat.in/sitemap.xml`. Do not block Bingbot or use instant-indexing shortcuts for normal articles.

## Analytics, editorial, and promotion

- The existing `G-TW7TT5F1PL` Google Analytics property remains the default during transition. Set `NEXT_PUBLIC_GA_ID` to a dedicated Space `G-` ID when available, or set it to an empty string to disable tracking, then redeploy. Do not install a second copy through another integration. After deployment, use Google's **Test installation** or Tag Assistant to verify the production site. Review privacy and consent requirements for the locations you serve. Do not put API keys in public variables.
- Regularly review live-source health and fallback notices. Fix broken image credits or report links. Update guide dates only when text changes.
- Publish a few genuinely useful source-linked guides using `lib/guides.ts`. Set `status: "published"` only after review; draft records are omitted from routes, feed, and sitemap. Link guides contextually from relevant tools.
- Seek relevant, honest links from astronomy communities or collaborators; do not buy links or syndicate copied publisher articles.

## Exact environment variables

| Variable | Required? | Value |
| --- | --- | --- |
| `GOOGLE_SITE_VERIFICATION` | Optional | Google URL-prefix HTML-tag `content` token, if using meta verification |
| `BING_SITE_VERIFICATION` | Optional | Bing Webmaster meta-tag token |
| `NEXT_PUBLIC_GA_ID` | Optional | Override the existing ID with a dedicated Space `G-` ID; empty disables the tag |

`GROQ_API_KEY` and `NASA_API_KEY` are existing product settings, unrelated to search verification. Keep them server-side. `NEXT_PUBLIC_SITE_URL` is no longer used for canonical URLs.
