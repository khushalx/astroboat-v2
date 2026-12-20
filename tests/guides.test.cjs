const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const ts = require('typescript');

// Load the typed editorial data without Next, network access, or another test dependency.
const root = path.resolve(__dirname, '..');
const cache = new Map();
function load(relativePath) {
  const filename = path.join(root, relativePath);
  if (cache.has(filename)) return cache.get(filename);
  const exports = {};
  cache.set(filename, exports);
  const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    fileName: filename
  });
  const context = vm.createContext({ exports, require: (id) => {
    if (!id.startsWith('@/lib/')) throw new Error(`Unexpected guide dependency: ${id}`);
    return load(`${id.slice(2)}.ts`);
  } });
  new vm.Script(outputText, { filename }).runInContext(context);
  return exports;
}

const { publishedGuides, getPublishedGuide } = load('lib/guides.ts');
const { astronomyGuides } = load('lib/guide-library.ts');
const { guideSections } = load('lib/guide-content.ts');
const { searchIndex } = load('lib/search-index.ts');
const shortSlugs = new Set([
  'how-to-spot-the-space-station',
  'twilight-civil-nautical-astronomical',
  'photographing-the-night-sky-with-a-phone'
]);
const octoberSlugs = new Set([
  'sky-coordinates-altitude-and-azimuth',
  'stellar-magnitudes-and-brightness',
  'earthshine-on-the-crescent-moon',
  'why-the-moon-causes-tides',
  'how-planetary-defense-works',
  'isro-science-missions-and-instruments',
  'spectroscopy-reading-starlight',
  'why-stars-twinkle-and-seeing',
  'stellar-parallax-and-distance',
  'open-and-globular-star-clusters',
  'observing-jupiter-and-its-moons',
  'saturn-rings-and-changing-views',
  'venus-morning-evening-star-and-phases',
  'mars-red-color-and-observing',
  'gravity-assists-and-spacecraft-flybys',
  'deep-space-communication-and-light-delay',
  'why-astronauts-float-in-microgravity',
  'solar-flares-versus-coronal-mass-ejections',
  'moon-illusion-and-supermoons',
  'planetary-nebulae-not-planets'
]);
const novemberSlugs = new Set([
  'telescope-field-of-view',
  'night-sky-observing-log',
  'find-polaris-and-true-north',
  'airmass-and-atmospheric-extinction',
  'lunar-and-asteroid-occultations',
  'lunar-libration',
  'why-the-moon-has-a-far-side',
  'lunar-maria-and-highlands',
  'dwarf-planets-pluto-and-ceres',
  'uranus-and-neptune-ice-giants',
  'asteroid-light-curves-and-rotation',
  'asteroid-sample-return',
  'read-landsat-false-color-images',
  'weather-satellite-orbits',
  'rocket-stages-fairings-and-deployment',
  'radio-interferometry-and-alma',
  'neutron-stars-and-pulsars',
  'gravitational-waves-and-ligo',
  'cosmic-microwave-background',
  'cosmological-redshift-and-lookback-time'
]);
const latestSlugs = new Set([
  'geminid-meteor-shower-2026',
  'quadrantid-meteor-shower-2027',
  'perseid-meteor-shower-2027',
  'august-2027-solar-eclipse',
  'photograph-a-meteor-shower',
  'how-to-find-andromeda-galaxy',
  'how-to-find-orion-nebula',
  'how-to-find-pleiades',
  'how-to-find-sirius',
  'best-time-to-see-milky-way',
  'how-to-see-mercury',
  'why-moon-visible-during-day',
  'what-is-a-blue-moon',
  'how-to-see-zodiacal-light',
  'earth-shadow-and-belt-of-venus',
  'starlink-train-lights-in-sky',
  'why-comet-brightness-is-hard-to-predict',
  'why-webb-stars-have-eight-spikes',
  'europa-and-enceladus-oceans',
  'how-gps-finds-your-location'
]);

const curiositySlugs = new Set([
  'why-is-space-black',
  'can-sound-travel-through-space',
  'why-is-space-cold',
  'what-is-inside-a-black-hole',
  'can-a-black-hole-swallow-earth',
  'are-wormholes-real',
  'what-is-the-universe-expanding-into',
  'does-the-universe-have-a-center',
  'what-was-before-the-big-bang',
  'dark-matter-vs-dark-energy',
  'will-the-sun-become-a-black-hole',
  'what-color-is-the-sun',
  'why-is-venus-hotter-than-mercury',
  'can-you-land-on-jupiter',
  'would-saturn-float-in-water',
  'why-is-the-moon-moving-away',
  'why-are-there-no-green-stars',
  'why-are-planets-round',
  'what-happens-when-galaxies-collide',
  'can-tidally-locked-planets-support-life'
]);

const november22Slugs = new Set([
  "why-cant-we-feel-earth-spinning",
  "why-doesnt-earth-fall-into-the-sun",
  "why-does-the-moon-have-so-many-craters",
  "does-the-moon-have-an-atmosphere",
  "how-can-mercury-have-ice",
  "why-does-venus-spin-backwards",
  "why-is-uranus-tilted-sideways",
  "why-are-sunsets-blue-on-mars",
  "why-does-pluto-have-a-heart",
  "how-does-the-sun-burn-without-oxygen",
  "how-long-does-sunlight-take-to-escape-the-sun",
  "why-is-the-suns-corona-hotter-than-its-surface",
  "nova-vs-supernova",
  "are-the-stars-we-see-already-dead",
  "does-time-pass-differently-in-space",
  "why-cant-we-travel-faster-than-light",
  "can-black-holes-evaporate",
  "what-is-a-rogue-planet",
  "why-are-meteors-different-colors",
  "where-does-space-begin-karman-line"
]);

const fiveQuestionSlugs = new Set([
  'what-does-space-smell-like',
  'can-you-see-apollo-landing-sites-from-earth',
  'what-if-the-sun-disappeared',
  'can-moons-have-moons',
  'why-do-astronauts-grow-taller-in-space'
]);

const searchLedSlugs = new Set([
  'december-solstice-2026',
  'how-old-is-the-universe',
  'how-big-is-the-observable-universe',
  'how-hot-is-the-sun',
  'how-long-does-it-take-to-get-to-mars',
  'how-far-away-is-the-moon',
  'how-many-stars-in-the-milky-way',
  'how-many-stars-can-you-see-at-night',
  'closest-star-to-earth',
  'how-long-is-a-day-on-each-planet'
]);

const november26Slugs = new Set([
  'why-no-stars-in-space-photos',
  'does-the-moon-have-moonquakes',
  'why-is-the-moon-rusting',
  'why-does-mercury-have-a-tail',
  'why-does-saturn-have-a-hexagon',
  'why-does-jupiter-have-stripes',
  'does-it-rain-diamonds-on-neptune',
  'how-did-mars-lose-its-atmosphere',
  'can-a-planet-orbit-two-stars',
  'what-is-a-brown-dwarf',
  'what-is-a-white-hole',
  'can-light-orbit-a-black-hole',
  'what-happens-when-black-holes-collide',
  'what-is-the-oort-cloud',
  'why-do-galaxies-have-spiral-arms',
  'what-is-a-white-dwarf',
  'how-can-ice-volcanoes-exist',
  'does-it-rain-on-titan',
  'what-is-a-magnetar',
  'why-do-planets-move-backwards'
]);

const november27Slugs = new Set([
  'why-is-moon-dust-dangerous',
  'how-hot-and-cold-is-the-moon',
  'how-long-do-footprints-last-on-the-moon',
  'can-you-see-great-wall-from-space',
  'how-do-astronauts-sleep',
  'how-do-astronauts-drink-water',
  'how-do-rockets-work-in-space',
  'why-do-rockets-curve-after-launch',
  'what-is-space-junk',
  'how-do-spacecraft-get-power-far-from-sun',
  'why-do-we-have-leap-years',
  'why-are-sunspots-dark',
  'what-is-the-solar-wind',
  'why-is-olympus-mons-so-big',
  'can-meteorites-come-from-mars',
  'why-do-some-asteroids-have-moons',
  'what-is-antimatter',
  'where-does-gold-come-from-in-space',
  'what-is-gravitational-lensing',
  'how-do-we-know-what-is-inside-the-sun'
]);

const november30Slugs = new Set([
  'can-fire-burn-in-space',
  'can-astronauts-cry-in-space',
  'why-are-spacesuits-white',
  'how-do-space-toilets-work',
  'why-do-spacecraft-have-gold-foil',
  'why-do-spacecraft-need-heat-shields',
  'why-do-launch-pads-use-so-much-water',
  'why-is-earths-sky-blue',
  'why-does-the-moon-look-upside-down',
  'why-does-the-sun-make-a-figure-eight',
  'what-causes-a-ring-around-the-sun-or-moon',
  'why-does-the-sun-look-flattened-at-sunset',
  'how-can-we-see-the-milky-way-from-inside',
  'do-all-stars-have-planets',
  'how-do-stars-get-their-names',
  'what-is-a-light-echo',
  'why-does-io-have-so-many-volcanoes',
  'what-is-the-kuiper-belt',
  'can-a-comet-look-like-an-asteroid',
  'what-is-a-contact-binary'
]);

const december19Slugs = new Set([
  'what-is-a-super-earth',
  'what-is-a-hot-jupiter',
  'how-do-solar-sails-work',
  'how-do-ion-engines-work',
  'what-are-the-van-allen-radiation-belts',
  'why-does-triton-orbit-neptune-backwards',
  'what-is-the-local-group',
  'how-to-find-the-southern-cross',
  'what-is-a-kilonova',
  'what-is-an-einstein-ring'
]);

const december18Slugs = new Set([
  'how-was-the-solar-system-formed',
  'how-old-is-the-earth',
  'why-does-mars-have-two-moons',
  'what-is-a-gamma-ray-burst',
  'what-is-a-red-dwarf-star',
  'what-is-the-coldest-place-in-the-universe',
  'how-fast-does-the-international-space-station-travel',
  'can-plants-grow-in-space',
  'how-to-tell-a-planet-from-a-star',
  'what-is-the-solar-cycle'
]);

const december17Slugs = new Set([
  'how-did-the-moon-form',
  'what-is-the-asteroid-belt',
  'what-are-jupiter-trojan-asteroids',
  'what-is-a-quasar',
  'why-is-jupiters-great-red-spot-shrinking',
  'how-do-astronauts-eat-in-space',
  'why-does-earth-have-a-magnetic-field',
  'does-earth-have-a-second-moon',
  'how-many-galaxies-are-there',
  'how-to-find-the-big-dipper'
]);

const december4Slugs = new Set([
  'how-do-astronauts-get-oxygen',
  'why-do-astronauts-exercise-in-space',
  'what-if-an-astronaut-floats-away',
  'how-do-spacecraft-steer-in-space',
  'can-a-helicopter-fly-on-the-moon',
  'why-do-satellites-flash-in-the-sky',
  'why-do-stars-rise-earlier-each-night',
  'why-is-venus-so-bright',
  'why-is-neptune-blue',
  'why-is-the-moons-far-side-different',
  'is-there-water-on-the-moon',
  'where-does-the-solar-system-end',
  'why-does-the-night-sky-glow',
  'why-are-galaxies-different-colors',
  'how-do-astronomers-weigh-stars',
  'why-do-stars-become-red-giants',
  'what-is-a-cosmic-void',
  'can-a-star-disappear-without-exploding',
  'what-is-a-dark-nebula',
  'how-do-we-study-exoplanet-atmospheres'
]);

function readingText(guide) {
  return guide.sections.flatMap((section) => [section.heading, ...section.paragraphs,
    ...(section.list?.items ?? []),
    ...(section.table ? [section.table.caption, ...section.table.columns, ...section.table.rows.flat()] : [])
  ]).join(' ');
}

test('ten December 19 guides join the existing 244 without dropping or duplicating a guide', () => {
  assert.equal(december19Slugs.size, 10);
  assert.equal(december18Slugs.size, 10);
  assert.equal(december17Slugs.size, 10);
  assert.equal(december4Slugs.size, 20);
  assert.equal(november30Slugs.size, 20);
  assert.equal(november27Slugs.size, 20);
  assert.equal(november26Slugs.size, 20);
  assert.equal(astronomyGuides.length, 253);
  assert.equal(publishedGuides.length, 254);
  assert.equal(Object.keys(guideSections).sort().join(','), astronomyGuides.map((guide) => guide.slug).sort().join(','));
  assert.equal(new Set(publishedGuides.map((guide) => guide.slug)).size, publishedGuides.length);
  assert.equal(getPublishedGuide('what-is-a-near-earth-object').publishedAt, '2026-09-30');
  assert.equal(getPublishedGuide('not-a-published-guide'), undefined);
  assert.equal(new Set(publishedGuides.map((guide) => guide.title.toLowerCase())).size, publishedGuides.length);
  let offset = 0;
  for (const cohort of [december19Slugs, december18Slugs, december17Slugs, december4Slugs, november30Slugs, november27Slugs, november26Slugs, searchLedSlugs, fiveQuestionSlugs, november22Slugs, curiositySlugs, latestSlugs, novemberSlugs]) {
    assert.equal(publishedGuides.slice(offset, offset + cohort.size).map((guide) => guide.slug).sort().join(','), [...cohort].sort().join(','));
    offset += cohort.size;
  }
  assert.equal(new Set(publishedGuides.map((guide) => guide.description.toLowerCase())).size, publishedGuides.length);
  for (let i = 1; i < publishedGuides.length; i++) {
    assert.ok(publishedGuides[i - 1].publishedAt >= publishedGuides[i].publishedAt);
  }
});

test('every published guide has exactly one searchable entry', () => {
  for (const guide of publishedGuides) {
    const entries = searchIndex.filter((item) => item.url === `/guides/${guide.slug}`);
    assert.equal(entries.length, 1, guide.slug);
    assert.equal(entries[0].title, guide.title);
    assert.equal(entries[0].description, guide.description);
    assert.equal(entries[0].kind, 'Guide');
    assert.ok(entries[0].keywords.includes(guide.category));
    for (const tag of guide.tags) assert.ok(entries[0].keywords.includes(tag));
  }
});

for (const guide of astronomyGuides) {
  test(`${guide.slug}: navigable sections, valid citations, and complete reading time`, () => {
    assert.equal(guide.status, 'published');
    const isDecember19 = december19Slugs.has(guide.slug);
    const isDecember18 = december18Slugs.has(guide.slug);
    const isDecember17 = december17Slugs.has(guide.slug);
    const isDecember4 = december4Slugs.has(guide.slug);
    const isNovember30 = november30Slugs.has(guide.slug);
    const isNovember27 = november27Slugs.has(guide.slug);
    const isNovember26 = november26Slugs.has(guide.slug);
    const isSearchLed = searchLedSlugs.has(guide.slug);
    const isNew = isDecember19 || isDecember18 || isDecember17 || isDecember4 || isNovember30 || isNovember27 || isNovember26 || isSearchLed || november22Slugs.has(guide.slug) || fiveQuestionSlugs.has(guide.slug);
    const isCuriosity = curiositySlugs.has(guide.slug);
    const isLatest = latestSlugs.has(guide.slug);
    const isNovember = novemberSlugs.has(guide.slug);
    const isOctober = octoberSlugs.has(guide.slug);
    const isShort = shortSlugs.has(guide.slug);
    assert.equal(guide.publishedAt, isDecember19 ? '2026-12-19' : isDecember18 ? '2026-12-18' : isDecember17 ? '2026-12-17' : isDecember4 ? '2026-12-04' : isNovember30 ? '2026-11-30' : isNovember27 ? '2026-11-27' : isNovember26 ? '2026-11-26' : isSearchLed ? '2026-11-25' : isNew ? '2026-11-22' : isCuriosity ? '2026-11-20' : isLatest ? '2026-11-17' : isNovember ? '2026-11-09' : isOctober ? '2026-10-27' : isShort ? '2026-10-24' : '2026-10-21');
    assert.equal(guide.updatedAt, isNew || isCuriosity || isLatest || isNovember || isOctober || isShort ? undefined : '2026-10-22');
    assert.ok(guide.aiAssisted);
    assert.ok(guide.sections.length >= 4);
    const ids = new Set();
    const sources = new Set(guide.sources.map((source) => source.url));
    const cited = new Set(guide.sections.flatMap((section) => section.sourceUrls ?? []));
    assert.ok(sources.size >= 2);
    for (const source of sources) assert.equal(new URL(source).protocol, 'https:');

    for (const section of guide.sections) {
      assert.match(section.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(!ids.has(section.id), `Duplicate anchor ${section.id}`);
      ids.add(section.id);
      assert.ok(section.heading.trim());
      assert.ok(section.paragraphs.length);
      for (const paragraph of section.paragraphs) assert.ok(paragraph.trim());
      for (const url of section.sourceUrls ?? []) assert.ok(sources.has(url), `Unlisted reference ${url}`);
      if (section.list) {
        assert.ok(section.list.items.length >= 2);
        assert.equal(new Set(section.list.items).size, section.list.items.length);
      }
      if (section.table) {
        assert.ok(section.table.caption);
        assert.ok(section.table.columns.length >= 2);
        assert.ok(section.table.rows.length >= 2);
        assert.equal(new Set(section.table.rows.map((row) => row[0])).size, section.table.rows.length);
        for (const row of section.table.rows) {
          assert.equal(row.length, section.table.columns.length);
          for (const cell of row) assert.ok(cell.trim());
        }
      }
    }

    assert.ok(cited.size);
    if (isNew || isCuriosity || isLatest || isNovember) assert.equal(cited.size, sources.size, 'Cite each source where it supports the guide');
    const words = readingText(guide).split(/\s+/).length;
    if (isNew || isCuriosity) {
      assert.ok(words >= 300 && words <= 600, `Keep curiosity guides substantive and focused: ${words} words`);
      assert.ok(guide.description.length >= 110 && guide.description.length <= 180, 'Use a useful, concise search description');
      assert.ok(guide.tags.length >= 3);
      assert.ok(guide.relatedPaths.length >= 3);
      assert.ok(guide.relatedPaths.every((link) => link.href !== `/guides/${guide.slug}`));
      assert.ok(guide.sections.every((section) => section.sourceUrls?.length), 'Support every section with primary references');
      assert.ok(publishedGuides.some((other) => other.slug !== guide.slug &&
        other.relatedPaths.some((link) => link.href === `/guides/${guide.slug}`)), 'Keep each new guide discoverable from a related guide');
    }
    if (isShort) assert.ok(words >= 250 && words <= 400, `Keep simple guides short and useful: ${words} words`);
    if (isOctober) assert.ok(words >= 300 && words <= 600, `Keep October guides focused and useful: ${words} words`);
    if (isLatest || isNovember) assert.ok(words >= 220 && words <= 400, `Keep November guides focused and useful: ${words} words`);
    assert.equal(guide.readingMinutes, Math.max(1, Math.ceil(words / 200)));
    for (const item of guide.relatedPaths) {
      if (item.href.startsWith('/guides/')) assert.ok(getPublishedGuide(item.href.slice('/guides/'.length)), `Missing related guide ${item.href}`);
    }
    if (isDecember19 || isDecember18 || isDecember17 || isDecember4 || isNovember30 || isNovember27 || isNovember26) {
      const cohort = isDecember19 ? december19Slugs : isDecember18 ? december18Slugs : isDecember17 ? december17Slugs : isDecember4 ? december4Slugs : isNovember30 ? november30Slugs : isNovember27 ? november27Slugs : november26Slugs;
      assert.ok(publishedGuides.some((other) => !cohort.has(other.slug) &&
        other.relatedPaths.some((link) => link.href === `/guides/${guide.slug}`)), 'Link each new guide from an established relevant guide');
      assert.equal(guide.sections.length, 4, 'Keep question-led guides focused');
    }
    if (isDecember19 || isDecember18 || isDecember17 || isDecember4 || isSearchLed || isNovember26 || isNovember27 || isNovember30) {
      // Search-led guides answer the query in the title and the first section, within a readable result title.
      assert.ok(`${guide.title} | Astroboat`.length <= 65, `Keep the search title readable: ${guide.title}`);
      assert.ok(guide.sections[0].paragraphs[0].split(/\s+/).length <= 70, 'Lead with a short direct answer');
      assert.ok(guide.relatedPaths.length >= (isSearchLed ? 4 : 3));
    }
    assert.doesNotMatch(readingText(guide), /\b(?:TODO|coming soon|lorem ipsum)\b/i);
  });
}

test('guides do not repeat whole explanatory paragraphs across topics', () => {
  const seen = new Set();
  for (const guide of astronomyGuides) {
    for (const paragraph of guide.sections.flatMap((section) => section.paragraphs)) {
      assert.ok(!seen.has(paragraph), `Repeated paragraph in ${guide.slug}`);
      seen.add(paragraph);
    }
  }
});

const baseUrl = process.env.GUIDE_TEST_BASE_URL;
const canonicalBase = 'https://space.astroboat.in';
test('published HTML, citations, tables, RSS, and sitemap', { skip: !baseUrl }, async () => {
  const index = await fetch(new URL('/guides', baseUrl));
  assert.equal(index.status, 200);
  const indexHtml = await index.text();
  for (const guide of astronomyGuides) {
    const route = `/guides/${guide.slug}`;
    assert.ok(indexHtml.includes(`href="${route}"`), `Index missing link to ${route}`);
    const response = await fetch(new URL(route, baseUrl));
    assert.equal(response.status, 200, route);
    const html = await response.text();
    const escapeHtml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#x27;');
    assert.ok(html.includes(escapeHtml(guide.title)), `Missing title: ${route}`);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
    const article = schemas.find((schema) => schema['@type'] === 'Article');
    assert.equal(article?.datePublished, guide.publishedAt);
    assert.equal(article?.dateModified, guide.updatedAt);
    assert.equal(article?.mainEntityOfPage, canonicalBase + route);
    assert.ok(html.includes(`rel="canonical" href="${canonicalBase + route}"`));
    if (december19Slugs.has(guide.slug) || december18Slugs.has(guide.slug) || december17Slugs.has(guide.slug) || december4Slugs.has(guide.slug) || november30Slugs.has(guide.slug) || november27Slugs.has(guide.slug) || november26Slugs.has(guide.slug) || searchLedSlugs.has(guide.slug) || fiveQuestionSlugs.has(guide.slug) || november22Slugs.has(guide.slug) || curiositySlugs.has(guide.slug)) {
      assert.ok(html.includes(`<title>${escapeHtml(guide.title)} | Astroboat</title>`), `Missing descriptive title: ${route}`);
      assert.ok(html.includes(`<meta name="description" content="${escapeHtml(guide.description)}"`));
      assert.ok(html.includes('<meta property="og:type" content="article"'));
      assert.ok(html.includes(`<meta property="og:url" content="${canonicalBase + route}"`));
      assert.ok(html.includes(`<meta property="article:published_time" content="${guide.publishedAt}"`));
      assert.ok(html.includes('<meta name="twitter:card" content="summary_large_image"'));
      assert.equal(article.headline, guide.title);
      assert.equal(article.description, guide.description);
      assert.equal(article.articleSection, guide.category);
      assert.deepEqual(article.keywords, [...guide.tags]);
      assert.deepEqual(article.citation, [...guide.sources].map((source) => source.url));
      const breadcrumbs = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');
      assert.equal(breadcrumbs?.itemListElement.at(-1).item, canonicalBase + route);
    }
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
    assert.doesNotMatch(response.headers.get('x-robots-tag') ?? '', /noindex/i);
    assert.ok(html.includes('On this page'));
    for (const section of guide.sections) {
      assert.ok(html.includes(`id="${section.id}"`));
      for (const paragraph of section.paragraphs) assert.ok(html.includes(escapeHtml(paragraph)), `Missing paragraph: ${route}/${section.id}`);
      for (const item of section.list?.items ?? []) assert.ok(html.includes(escapeHtml(item)));
      if (section.table) {
        assert.ok(html.includes(`<caption class="border-b border-astro-border px-4 py-3 text-left font-medium text-astro-text">${escapeHtml(section.table.caption)}</caption>`));
        assert.ok(html.includes('scope="col"'));
        assert.ok(html.includes('scope="row"'));
      }
      for (const url of section.sourceUrls ?? []) assert.ok(html.includes(`href="${escapeHtml(url)}"`));
    }
  }
  const { XMLParser } = require('fast-xml-parser');
  const parser = new XMLParser();
  const feed = parser.parse(await (await fetch(new URL('/feed.xml', baseUrl))).text());
  assert.equal(feed.rss.channel.item.length, publishedGuides.length);
  const feedLinks = new Set(feed.rss.channel.item.map((item) => item.link));
  const sitemap = parser.parse(await (await fetch(new URL('/sitemap.xml', baseUrl))).text());
  for (const guide of astronomyGuides) {
    const canonical = `${canonicalBase}/guides/${guide.slug}`;
    assert.ok(feedLinks.has(canonical), `Missing feed item: ${guide.slug}`);
    const entry = sitemap.urlset.url.find((item) => item.loc === canonical);
    assert.ok(entry, `Missing sitemap entry: ${guide.slug}`);
    assert.ok(String(entry.lastmod).startsWith(guide.updatedAt ?? guide.publishedAt));
  }
  assert.equal((await fetch(new URL('/guides/not-a-published-guide', baseUrl))).status, 404);
});

test('Events and Moon pages link to relevant observing guides', { skip: !baseUrl }, async () => {
  const paths = [
    ['/events', ['how-to-watch-a-meteor-shower', 'december-solstice-2026', 'august-2027-solar-eclipse']],
    ['/moon', ['why-moon-visible-during-day', 'what-is-a-blue-moon', 'how-far-away-is-the-moon']]
  ];
  for (const [path, slugs] of paths) {
    const response = await fetch(new URL(path, baseUrl));
    assert.equal(response.status, 200, path);
    const html = await response.text();
    for (const slug of slugs) assert.ok(html.includes(`href="/guides/${slug}"`), `Missing link: ${path} to ${slug}`);
  }
});
