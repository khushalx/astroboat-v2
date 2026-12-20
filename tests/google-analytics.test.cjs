const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const React = require('react');
const ts = require('typescript');

const source = readFileSync(path.join(__dirname, '../components/analytics/GoogleAnalytics.tsx'), 'utf8');
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX }
});

function load(env = {}) {
  const exports = {};
  vm.runInNewContext(outputText, {
    exports,
    process: { env },
    require: (id) => id === 'next/script' ? { default: 'script' } : require(id)
  });
  return exports.GoogleAnalytics;
}

test('the existing Google tag loads once during transition', () => {
  const scripts = React.Children.toArray(load()({}).props.children);
  assert.equal(scripts.length, 2);
  assert.equal(scripts.filter((script) => script.props.src).length, 1);
  assert.equal(scripts[0].props.src, 'https://www.googletagmanager.com/gtm.js?id=G-TW7TT5F1PL');
  assert.equal(scripts[0].props.id, 'astroboat-google-tag');
  assert.equal(scripts[1].props.id, 'astroboat-ga');
  assert.ok(scripts.every((script) => script.props.strategy === 'afterInteractive'));
  assert.doesNotMatch(scripts[1].props.children, /gtag\(['"]config/);
});

test('the environment can override the tag and an explicit empty ID disables it', () => {
  const component = load({ NEXT_PUBLIC_GA_ID: 'G-EXAMPLE123' });
  const scripts = React.Children.toArray(component({}).props.children);
  assert.equal(scripts[0].props.src, 'https://www.googletagmanager.com/gtm.js?id=G-EXAMPLE123');
  assert.equal(load({ NEXT_PUBLIC_GA_ID: '' })({}), null);
  assert.equal(component({ id: '' }), null);
});

test('invalid IDs cannot load a script or inject markup', () => {
  for (const id of ['invalid', 'G-123&other=value', 'G-123</script>', 'G-123"', 'G-123 ']) {
    assert.equal(load({ NEXT_PUBLIC_GA_ID: id })({}), null);
  }
});

test('initialization preserves the data layer and supports existing editorial events', () => {
  const scripts = React.Children.toArray(load({ NEXT_PUBLIC_GA_ID: 'G-EXAMPLE123' })({}).props.children);
  const original = [{ existing: true }];
  const context = { dataLayer: original };
  context.window = context;
  vm.runInNewContext(scripts[1].props.children, context);
  assert.equal(context.dataLayer, original);
  assert.equal(original.length, 2);
  assert.equal(original[1][0], 'js');
  context.gtag('event', 'article_opened', { slug: 'can-fire-burn-in-space' });
  assert.equal(original[2][0], 'event');
  assert.equal(original[2][1], 'article_opened');
});
