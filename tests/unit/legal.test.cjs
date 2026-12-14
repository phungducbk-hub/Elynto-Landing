/* eslint-disable @typescript-eslint/no-require-imports -- Compile actual content modules in the Node harness. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  mod._compile(outputText, filename);
};
// Resolve the "@/..." alias for the modules under test.
const Module = require('node:module');
const resolve = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  if (request.startsWith('@/')) request = path.join(__dirname, '../../src', request.slice(2)) + '.ts';
  return resolve.call(this, request, ...rest);
};

const { parseBlocks, splitFrontMatter } = require('../../src/lib/legal/markdown.ts');
const { getLegalDoc, isLegalPageReady } = require('../../src/lib/legal/docs.ts');
const { legalValues } = require('../../src/content/legal/values.ts');
const sources = {
  'pricing.en': require('../../src/content/legal/pricing.en.ts').pricing_en,
  'pricing.vi': require('../../src/content/legal/pricing.vi.ts').pricing_vi,
  'privacy.en': require('../../src/content/legal/privacy.en.ts').privacy_en,
  'privacy.vi': require('../../src/content/legal/privacy.vi.ts').privacy_vi,
};

test('the texts contain no em or en dash', () => {
  for (const [name, text] of Object.entries(sources)) assert.ok(!/[–—]/.test(text), name);
  for (const values of Object.values(legalValues)) for (const value of Object.values(values)) assert.ok(!value || !/[–—]/.test(value));
});

test('every pricing number is shown exactly as in the source table', () => {
  for (const lang of ['en', 'vi']) {
    const { body } = splitFrontMatter(sources[`pricing.${lang}`]);
    const table = parseBlocks(body).find(block => block.type === 'table');
    const shown = getLegalDoc('pricing', lang).blocks.find(block => block.type === 'table');
    assert.deepEqual(shown, table);
    assert.equal(table.header.length, 4);
    assert.ok(table.rows.every(row => row.length === 4));
  }
  assert.ok(sources['pricing.en'].includes('| Billed monthly | $15 | $12 | $20 |'));
  assert.ok(sources['pricing.vi'].includes('| Trả theo tháng | 199.000 ₫ | 149.000 ₫ | 259.000 ₫ |'));
});

test('a page with an unanswered placeholder is not published, and filling every value publishes it', () => {
  assert.ok(isLegalPageReady('pricing'));
  assert.equal(isLegalPageReady('refund-policy'), false);
  const unanswered = Object.entries(legalValues.en).filter(([, value]) => value === null).map(([name]) => name);
  if (unanswered.length) assert.equal(getLegalDoc('privacy', 'en'), null);

  const saved = JSON.parse(JSON.stringify(legalValues));
  try {
    for (const lang of ['en', 'vi']) for (const name of Object.keys(legalValues[lang])) legalValues[lang][name] ??= `TEST_${name}`;
    for (const lang of ['en', 'vi']) {
      const doc = getLegalDoc('privacy', lang);
      assert.ok(doc, lang);
      assert.ok(!JSON.stringify(doc).includes('{{'));
      assert.equal(doc.blocks.filter(block => block.type === 'h2').length, 11);
      assert.equal(doc.blocks.filter(block => block.type === 'table').length, 2);
    }
  } finally {
    for (const lang of ['en', 'vi']) Object.assign(legalValues[lang], saved[lang]);
  }
});
