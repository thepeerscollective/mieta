/** One fake schedule shared by the hero card, the day strip and the booking flow, so they never disagree. */
export const WEEK = ['8:00', '9:30', '11:00', '13:30', '15:00', '17:30', '19:00'];
export const SAT = ['9:00', '10:30', '12:00', '13:00'];
const day0 = (d: Date) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
export const today = () => day0(new Date());
export const isOpen = (d: Date) => d.getDay() !== 0 && d.getDate() % 5 !== 0 && day0(d) > today();
export const hoursFor = (d: Date) => (d.getDay() === 6 ? SAT : WEEK);
export const taken = (d: Date, h: string) => (d.getDate() + h.length * 3 + parseInt(h)) % 4 === 0;
export const freeHours = (d: Date) => (isOpen(d) ? hoursFor(d).filter(h => !taken(d, h)) : []);
export const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromYmd = (s: string) => { const [y, m, dd] = s.split('-').map(Number); return y && m && dd ? new Date(y, m - 1, dd) : null; };
export function nextOpen(n: number) {
  const out: Date[] = []; const t = today();
  for (let i = 0; i < 60 && out.length < n; i++) { t.setDate(t.getDate() + 1); if (freeHours(t).length) out.push(new Date(t)); }
  return out;
}
export const wolne = (n: number) => `${n} ${n === 1 ? 'wolny' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? 'wolne' : 'wolnych'}`;
