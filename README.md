# HMS Medico QA Regression Toolkit

A Codex-assisted student QA project based on eight failed HMS Medico test cases executed in the Student Lab on 7 December 2026. It provides an offline reproducible regression suite using synthetic fixture implementations of reported behavior and expected fixes.

## Run

- [Open the live dashboard](https://adityaraj142.github.io/hms-medico-qa-toolkit/). Select **Compare both modes** to review before/after results side by side. Download the Markdown regression report for your QA evidence.

- Download the release archive and extract it. Open `index.html` in a browser. Select **Reported defects** or **Expected behavior**, then run the eight checks. No server, account, or network is required.
- Alternatively, clone the repository and open `index.html`.
- For automated checks, install Node.js 20 or later and run `npm test`. Run `npm run demo` to print the reported and expected fixture results.

## Scope

All eight original findings are represented. The simulator recreates the behavior recorded by the supplied test cases. It does not connect to the original HMS system or verify deployed fixes. Only synthetic test data and sanitized defect descriptions are published. Original screenshots and XLSX files are retained privately because embedded images can show actual records.

| ID | Module | Reported defect |
| --- | --- | --- |
| HMS_TC_001 | Overview | Past visits displayed as upcoming |
| HMS_TC_002 | Appointments | Reversed booking times accepted |
| HMS_TC_003 | Patients | Pagination starts at zero |
| HMS_TC_004 | Overview | Patient and staff totals swapped |
| HMS_TC_005 | Billing | Partial invoice total displays balance |
| HMS_TC_006 | Patients | Future birth date accepted |
| HMS_TC_007 | Patients | Full-name search fails |
| HMS_TC_008 | Patients | Alphabetic phone accepted |

The original observations and reproduction procedures are in [docs/defect-report.md](docs/defect-report.md). The implementation is in `qa.js`, browser entry point in `index.html`, and tests in `tests/qa.test.cjs`. GitHub Actions runs tests on pushes and pull requests. See the [architecture diagram](docs/architecture.svg) for the data flow and [workshop-aligned bug report](report.md) for the original eight findings.
