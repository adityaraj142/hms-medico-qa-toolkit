# Original test execution summary

Source: two supplied HMS Medico test-case workbooks and the eight-item Markdown report. Both workbooks contain identical text in rows 11–18. All eight cases were marked Fail on 7 December 2026, Student Lab (QA); release and reviewer were not provided.

The table below preserves the findings while replacing record-specific references with synthetic equivalents for public distribution.

| ID | Reproduction | Expected | Observed |
| --- | --- | --- | --- |
| HMS_TC_001 | Open Upcoming appointments. | Future visits only. | Five visits dated 1990–2000. |
| HMS_TC_002 | Book 15:00–14:00; refresh. | Reject reversed times. | 15:00–14:00 and 16:00–13:00 saved. |
| HMS_TC_003 | Open Patients; select Next. | Page 1, then 2. | Page 0, then 1. |
| HMS_TC_004 | Compare Patients and Care team totals. | 280 patients and 96 staff. | 96 patients and 280 staff. |
| HMS_TC_005 | Filter partial invoices and inspect a selected invoice. | Total ₹0.60, balance ₹0.40. | Both ₹0.40. |
| HMS_TC_006 | Add synthetic patient born 2099-12-31; refresh. | Reject future dates. | Date retained twice. |
| HMS_TC_007 | Search synthetic patient's full name. | One exact match. | Full name returns zero; first name returns two. |
| HMS_TC_008 | Save lettersOnly as phone; refresh. | Reject letters. | Both records retained lettersOnly. |

The supplied report references eight screenshots. Embedded workbook images and original report artifacts are private source evidence. Each automated scenario in this repository uses fictional records and an explicitly simulated application adapter.
