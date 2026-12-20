(function (root) {
  'use strict';
  const today = '2026-12-07';
  const patients = [{ first: 'QA Sample', last: 'Alpha' }, { first: 'QA Sample', last: 'Beta' }];
  const visits = ['1990-01-01', '1992-02-02', '1995-03-03', '1998-04-04', '2000-05-05', '2026-12-08'];
  function adapter(reported) {
    return {
      upcoming: () => reported ? visits.slice(0, 5) : visits.filter(date => date > today),
      book: (start, end) => reported || end > start,
      pages: () => reported ? [0, 1] : [1, 2],
      counts: () => reported ? { patients: 96, staff: 280 } : { patients: 280, staff: 96 },
      invoice: (total, paid) => ({ total: reported ? total - paid : total, balance: total - paid }),
      saveBirthDate: date => reported || date <= today,
      search: query => patients.filter(patient => reported ? patient.first.toLowerCase().includes(query.toLowerCase()) : `${patient.first} ${patient.last}`.toLowerCase().includes(query.toLowerCase())),
      savePhone: phone => reported || /^\+?[0-9]{7,15}$/.test(phone)
    };
  }
  const cases = [
    { id: 'HMS_TC_001', module: 'Overview', title: 'Past visits listed as upcoming', expected: 'Only future appointments', actual: app => app.upcoming(), check: observed => observed.length > 0 && observed.every(date => date > today) },
    { id: 'HMS_TC_002', module: 'Appointments', title: 'Reversed appointment times', expected: 'Invalid ranges rejected; valid range accepted', actual: app => [app.book('15:00', '14:00'), app.book('16:00', '13:00'), app.book('13:00', '15:00')], check: observed => !observed[0] && !observed[1] && observed[2] },
    { id: 'HMS_TC_003', module: 'Patients', title: 'Zero-based pagination', expected: 'Pages 1 and 2', actual: app => app.pages(), check: observed => observed[0] === 1 && observed[1] === 2 },
    { id: 'HMS_TC_004', module: 'Overview', title: 'Swapped dashboard counts', expected: '280 patients, 96 staff', actual: app => app.counts(), check: observed => observed.patients === 280 && observed.staff === 96 },
    { id: 'HMS_TC_005', module: 'Billing', title: 'Partial invoice total', expected: '60 paise total, 40 paise balance', actual: app => app.invoice(60, 20), check: observed => observed.total === 60 && observed.balance === 40 },
    { id: 'HMS_TC_006', module: 'Patients', title: 'Future birth date', expected: 'Future date rejected; past date accepted', actual: app => [app.saveBirthDate('2099-12-31'), app.saveBirthDate('2000-01-01')], check: observed => !observed[0] && observed[1] },
    { id: 'HMS_TC_007', module: 'Patients', title: 'Full-name search', expected: 'Full name returns 1; shared first name returns 2', actual: app => [app.search('QA Sample Alpha').length, app.search('QA Sample').length], check: observed => observed[0] === 1 && observed[1] === 2 },
    { id: 'HMS_TC_008', module: 'Patients', title: 'Alphabetic phone number', expected: 'Letters rejected; numeric number accepted', actual: app => [app.savePhone('lettersOnly'), app.savePhone('1234567890')], check: observed => !observed[0] && observed[1] }
  ];
  function run(mode) {
    if (!['reported', 'expected'].includes(mode)) throw new Error('Unknown fixture mode');
    const app = adapter(mode === 'reported');
    return cases.map(({ id, module, title, expected, actual, check }) => {
      const observed = actual(app);
      return { id, module, title, expected, observed, pass: check(observed) };
    });
  }
  const api = { run };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.HmsQA = api;
})(globalThis);
