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
const { getLegalDoc, isLegalPageReady, legalLastModified } = require('../../src/lib/legal/docs.ts');
const { legalPageValues, legalValues } = require('../../src/content/legal/values.ts');
const sources = {
  'pricing.en': require('../../src/content/legal/pricing.en.ts').pricing_en,
  'pricing.vi': require('../../src/content/legal/pricing.vi.ts').pricing_vi,
  'privacy.en': require('../../src/content/legal/privacy.en.ts').privacy_en,
  'privacy.vi': require('../../src/content/legal/privacy.vi.ts').privacy_vi,
  'terms.en': require('../../src/content/legal/terms.en.ts').terms_en,
  'terms.vi': require('../../src/content/legal/terms.vi.ts').terms_vi,
  'refund.en': require('../../src/content/legal/refund.en.ts').refund_en,
  'refund.vi': require('../../src/content/legal/refund.vi.ts').refund_vi,
};
const docKeys = { pricing: 'pricing', terms: 'terms', refund: 'refund-policy', privacy: 'privacy' };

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

test('every page is published in both languages with every placeholder filled', () => {
  // The "## " headings of each source file (the Vietnamese pricing adds Founding and seat discounts).
  const sections = { pricing: { en: 5, vi: 7 }, terms: { en: 14, vi: 14 }, 'refund-policy': { en: 4, vi: 4 }, privacy: { en: 11, vi: 11 } };
  for (const key of Object.values(docKeys)) {
    assert.ok(isLegalPageReady(key), key);
    for (const lang of ['en', 'vi']) {
      const doc = getLegalDoc(key, lang);
      assert.ok(!JSON.stringify(doc).includes('{{'), `${key}.${lang}`);
      assert.equal(doc.blocks.filter(block => block.type === 'h2').length, sections[key][lang], `${key}.${lang}`);
    }
  }
  assert.equal(getLegalDoc('privacy', 'en').blocks.filter(block => block.type === 'table').length, 2);
  assert.equal(getLegalDoc('terms', 'vi').updated, legalValues.vi.EFFECTIVE_DATE);
  assert.equal(getLegalDoc('refund-policy', 'en').updated, legalValues.en.EFFECTIVE_DATE);
});

test('each page\'s date is one real day, written in each language\'s format', () => {
  // The release day (CEO 16/12/2026), VI dd/MM/yyyy and EN "d Month yyyy"; the Privacy Policy has its own date, the
  // day its ely_intent update went live (CEO 17/12/2026).
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  for (const key of Object.values(docKeys)) {
    const own = legalPageValues[key];
    const expected = { vi: own?.vi.EFFECTIVE_DATE ?? legalValues.vi.EFFECTIVE_DATE, en: own?.en.EFFECTIVE_DATE ?? legalValues.en.EFFECTIVE_DATE };
    assert.equal(getLegalDoc(key, 'vi').updated, expected.vi, key);
    assert.equal(getLegalDoc(key, 'en').updated, expected.en, key);
    const vi = expected.vi.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    assert.ok(vi, `${key}: ${expected.vi}`);
    const [day, month, year] = [Number(vi[1]), Number(vi[2]), Number(vi[3])];
    const date = new Date(Date.UTC(year, month - 1, day));
    assert.deepEqual([date.getUTCDate(), date.getUTCMonth() + 1, date.getUTCFullYear()], [day, month, year], key);
    assert.equal(expected.en, `${day} ${months[month - 1]} ${year}`, key);
    assert.equal(legalLastModified(key), date.toISOString().slice(0, 10), key);
  }
  // Only the Privacy Policy has its own date.
  assert.deepEqual(Object.keys(legalPageValues), ['privacy']);
  assert.notEqual(getLegalDoc('privacy', 'vi').updated, getLegalDoc('terms', 'vi').updated);
});

test('the shown words are the source words with only the placeholders replaced', () => {
  for (const [file, key] of Object.entries(docKeys)) {
    for (const lang of ['en', 'vi']) {
      const { body } = splitFrontMatter(sources[`${file}.${lang}`]);
      const filled = body.replace(/\{\{([A-Z_]+)\}\}/g, (_, name) => legalPageValues[key]?.[lang]?.[name] ?? legalValues[lang][name]);
      assert.deepEqual(getLegalDoc(key, lang).blocks, parseBlocks(filled), `${file}.${lang}`);
    }
  }
});

test("each page's title is the text's own heading", () => {
  for (const [file, key] of Object.entries(docKeys)) {
    for (const lang of ['en', 'vi']) {
      const heading = sources[`${file}.${lang}`].match(/^# (.+)$/m)[1];
      assert.equal(getLegalDoc(key, lang).title, heading, `${file}.${lang}`);
    }
  }
});

test('an unanswered placeholder takes its pages offline', () => {
  const saved = legalValues.en.PHONE;
  try {
    legalValues.en.PHONE = null;
    assert.equal(getLegalDoc('terms', 'en'), null);
    assert.equal(isLegalPageReady('refund-policy'), false);
    assert.ok(getLegalDoc('pricing', 'en'), 'pricing has no PHONE placeholder');
  } finally {
    legalValues.en.PHONE = saved;
  }
});
