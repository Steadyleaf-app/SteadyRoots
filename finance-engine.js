/* SteadyRoots V4 financial calculation core. No network access or external dependencies. */
(function (root) {
  'use strict';
  const DAY = 86400000;
  const YEAR = 365.2425 * DAY;
  const num = value => Number.isFinite(Number(value)) ? Number(value) : 0;
  const clampMonths = years => Math.max(0, Math.round(num(years) * 12));
  function parseDate(value) {
    if (!value || typeof value !== 'string') return null;
    const d = new Date(value.length === 10 ? value + 'T12:00:00' : value);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  function yearsUntil(value, now = new Date()) {
    const target = parseDate(value);
    return target ? (target.getTime() - now.getTime()) / YEAR : 0;
  }
  function isFutureDate(value, now = new Date()) {
    const target = parseDate(value);
    if (!target) return false;
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return target.getTime() >= today.getTime() + DAY;
  }
  function toINR(value, currency, rates = {}) {
    const amount = num(value);
    if (!currency || currency === 'INR') return amount;
    const rate = num(rates[currency]);
    return rate > 0 ? amount * rate : 0;
  }
  function futureValue(principal, monthlyContribution, monthlyRate, months) {
    const p = num(principal), c = num(monthlyContribution), r = num(monthlyRate), n = Math.max(0, Math.floor(num(months)));
    if (!n) return p;
    const growth = Math.pow(1 + r, n);
    const contributions = Math.abs(r) < 1e-12 ? c * n : c * ((growth - 1) / r);
    return p * growth + contributions;
  }
  function calculateGoal(goal, now = new Date()) {
    const years = Math.max(0, yearsUntil(goal.date, now));
    const months = clampMonths(years);
    const todayValue = Math.max(0, num(goal.todayValue));
    const inflation = num(goal.inflation) / 100;
    const monthlyRate = num(goal.returnRate) / 1200;
    const futureCost = todayValue * Math.pow(1 + inflation, years);
    const savedFutureValue = num(goal.saved) * Math.pow(1 + monthlyRate, months);
    const monthlyFutureValue = Math.abs(monthlyRate) < 1e-12
      ? num(goal.monthly) * months
      : num(goal.monthly) * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    const projected = savedFutureValue + monthlyFutureValue;
    return { years, months, future: futureCost, projected, gap: futureCost - projected,
      coverage: futureCost > 0 ? Math.max(0, Math.min(100, projected / futureCost * 100)) : 0 };
  }
  function projectAccumulation({ corpus, monthly, annualRate, years, annualStepUp = 0 }) {
    let balance = Math.max(0, num(corpus));
    let contribution = Math.max(0, num(monthly));
    const monthlyRate = num(annualRate) / 1200;
    const months = clampMonths(years);
    for (let month = 0; month < months; month++) {
      balance = balance * (1 + monthlyRate) + contribution;
      if (annualStepUp && month > 0 && month % 12 === 0) contribution *= 1 + num(annualStepUp) / 100;
    }
    return balance;
  }
  function ageAt(dob, now = new Date()) {
    const birth = parseDate(dob);
    if (!birth || birth > now) return null;
    let age = now.getFullYear() - birth.getFullYear();
    const beforeBirthday = now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate());
    if (beforeBirthday) age--;
    return age;
  }
  root.SteadyRootsFinance = Object.freeze({ yearsUntil, isFutureDate, toINR, futureValue, calculateGoal, projectAccumulation, ageAt });
})(typeof window !== 'undefined' ? window : globalThis);
