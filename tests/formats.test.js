const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

describe('distribution entry points', function () {
  it('keeps callable, constructor, and exact results consistent across formats', async function () {
    const cjs = require('fraction.js');
    const esm = await import('fraction.js');
    const code = fs.readFileSync(require.resolve('../dist/fraction.min.js'), 'utf8');
    const browser = {};
    let amd;
    const define = Object.assign((deps, factory) => { amd = factory(); }, { amd: true });
    vm.runInNewContext(code, browser);
    vm.runInNewContext(code, { define });
    assert.equal(cjs, cjs.default);
    assert.equal(esm.default, esm.Fraction);
    for (const F of [cjs, esm.default, browser.Fraction, amd, require('../dist/fraction.min.js')]) {
      assert.equal(F({ s: -1, n: 3, d: 4 }).roundTo(1, 2).toFraction(), '-1/2');
      assert.equal(new F(2).pow(1, 2), null);
      assert.equal(F(1, 3).add(1, 6).equals(1, 2), true);
    }
  });
});
