const test = require('node:test');
const assert = require('node:assert/strict');
const { run } = require('../qa.js');
const reported = run('reported');
const expected = run('expected');
test('all eight unique IDs map to the original report', () => {
  assert.deepEqual(reported.map(result => result.id), Array.from({ length: 8 }, (_, index) => `HMS_TC_00${index + 1}`));
  assert.deepEqual(expected.map(result => result.id), reported.map(result => result.id));
});
for (const [index, result] of reported.entries()) {
  test(`${result.id}: reported fixture reproduces failure`, () => assert.equal(result.pass, false));
  test(`${result.id}: expected fixture passes`, () => assert.equal(expected[index].pass, true));
}
test('fixture results are deterministic and mode selection is validated', () => {
  assert.deepEqual(run('reported'), reported);
  assert.throws(() => run('unknown'), /Unknown fixture mode/);
});
