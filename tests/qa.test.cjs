const test = require('node:test');
const assert = require('node:assert/strict');
const { run, compare, report } = require('../qa.js');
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

test('comparison preserves each ID and includes reproduction steps', () => {
  const pairs = compare();
  assert.equal(pairs.length, 8);
  for (const pair of pairs) {
    assert.equal(pair.reported.id, pair.expected.id);
    assert.equal(pair.reported.pass, false);
    assert.equal(pair.expected.pass, true);
    assert.ok(pair.reported.steps.length > 0);
  }
});
test('download report contains every case, exact results and mode summaries', () => {
  const markdown = report();
  assert.match(markdown, /Reported defects: 0\/8 passed/);
  assert.match(markdown, /Expected behavior: 8\/8 passed/);
  assert.match(markdown, /Synthetic fixture results/);
  for (const pair of compare()) {
    assert.ok(markdown.includes(pair.reported.id));
    assert.ok(markdown.includes(pair.reported.steps));
    assert.ok(markdown.includes(JSON.stringify(pair.reported.observed)));
    assert.ok(markdown.includes(JSON.stringify(pair.expected.observed)));
  }
});
