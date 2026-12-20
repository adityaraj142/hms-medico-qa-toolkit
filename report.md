# HMS Medico Bug Bounty Report

**Scope:** Student Lab QA, 7 December 2026. Eight findings recorded in the supplied workbook and report.

1. **Overview – Upcoming appointments:** Open the Upcoming appointments card and inspect its dates. Expected future visits only. Actual five appointments appeared with dates spanning 1990–2000.

2. **Appointments – Reversed bookings:** Create appointments from 15:00 to 14:00 and 16:00 to 13:00, then refresh. Expected rejection of reversed time ranges. Actual both remained scheduled.

3. **Patients – Pagination:** Open Patients and click Next. Expected page numbers 1 and 2. Actual page numbers 0 and 1 appeared.

4. **Overview – Swapped counts:** Compare the dashboard patient and care-team totals with their lists. Expected 280 patients and 96 staff. Actual counts were reversed.

5. **Billing – Partial invoice:** Filter partial invoices and inspect the invoice. Expected total ₹0.60 and balance ₹0.40. Actual both columns showed ₹0.40.

6. **Patients – Future birth date:** Create synthetic patients with birth date 2099-12-31, then refresh. Expected validation rejection. Actual both records retained this date.

7. **Patients – Full-name search:** Search the synthetic patient's full name, then first name. Expected one exact full-name match. Actual full name returned zero, first name returned two.

8. **Patients – Alphabetic phone:** Edit synthetic patient phone to lettersOnly and refresh. Expected validation rejection. Actual both records retained letters.

Original evidence is retained privately. The public toolkit uses fictional fixtures to reproduce these reported outcomes and test the expected behavior. The defect report maps the findings to regression case IDs.
