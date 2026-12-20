const { run } = require('./qa.js');
for (const mode of ['reported', 'expected']) {
  const results = run(mode);
  console.log(`\n${mode.toUpperCase()} — ${results.filter(r => r.pass).length}/8 passed`);
  for (const result of results) console.log(`${result.pass ? 'PASS' : 'FAIL'} ${result.id} ${result.title}: ${JSON.stringify(result.observed)}`);
}
