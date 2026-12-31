/* eslint-disable @typescript-eslint/no-require-imports -- Compile the actual TS module in this Node-only test harness. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (mod, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
  mod._compile(outputText, filename);
};
const { planOfHeading, planSignupUrl, SIGNUP_INTERVAL } = require('../../src/lib/plan-signup.ts');
const { pricing_en } = require('../../src/content/legal/pricing.en.ts');
const { pricing_vi } = require('../../src/content/legal/pricing.vi.ts');

test('every plan column of both price lists has a code the app knows', () => {
  for (const text of [pricing_en, pricing_vi]) {
    const header = text.split('\n').find((line) => line.startsWith('| | **'));
    assert.deepEqual(header.split('|').slice(2, 5).map(planOfHeading), ['SOLO', 'TEAM', 'BUSINESS']);
  }
  assert.equal(planOfHeading('**Enterprise**'), null);
  assert.equal(planOfHeading('Team'), null);
});

test('the sign-up address carries the plan and an interval the app sells, and keeps what it had', () => {
  assert.ok([1, 12].includes(SIGNUP_INTERVAL), 'sold in VND and in USD');
  assert.equal(planSignupUrl('https://app.elynto.io/sign-up', 'TEAM'), 'https://app.elynto.io/sign-up?plan=TEAM&interval=12');
  assert.equal(planSignupUrl('https://app.elynto.io/sign-up?ref=landing', 'SOLO'), 'https://app.elynto.io/sign-up?ref=landing&plan=SOLO&interval=12');
  assert.equal(planSignupUrl('https://app.elynto.io/sign-up', null), 'https://app.elynto.io/sign-up');
});

test('free guests are not offered in the price lists (CEO, 29/12/2026)', () => {
  for (const text of [pricing_en, pricing_vi]) assert.doesNotMatch(text, /khách mời|guest/i);
});
