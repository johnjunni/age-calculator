// Same logic as your original script.js — sirf export kiya
export function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export const todayMidnight = () => {
  const t = new Date();
  t.setHours(0, 0, 0, 0);
  return t;
};

export const fmt = n => Number(n).toLocaleString('en-US');

export const longDate = d =>
  d.toLocaleDateString('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });

export const weekdayName = d =>
  d.toLocaleDateString('en-US', { weekday: 'long' });

export function diffYMD(start, end) {
  if (start > end) [start, end] = [end, start];
  let s = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const e = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  let years = 0, months = 0;

  while (true) {
    const n = new Date(s.getFullYear() + 1, s.getMonth(), s.getDate());
    if (n <= e) { s = n; years++; } else break;
  }
  while (true) {
    const n = new Date(s.getFullYear(), s.getMonth() + 1, s.getDate());
    if (n <= e) { s = n; months++; } else break;
  }
  return { years, months, days: Math.round((e - s) / 86400000) };
}

export function totalDays(start, end) {
  if (start > end) [start, end] = [end, start];
  return Math.round((end - start) / 86400000);
}

export function workingDays(start, end) {
  if (start > end) [start, end] = [end, start];
  let cur = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const last = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  let count = 0;
  while (cur < last) {
    const d = cur.getDay();
    if (d !== 0 && d !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}