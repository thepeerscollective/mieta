'use client';
import { useEffect, useState } from 'react';
import { href } from '@/lib/base';
import { freeHours, nextOpen, wolne, ymd } from '@/lib/slots';

const D = ['nd', 'pon', 'wt', 'śr', 'czw', 'pt', 'sob'];

/** Next five open days with the number of free slots, linking into the booking flow on that day. */
export default function DayStrip() {
  const [days, setDays] = useState<{ d: Date; free: number }[]>([]);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => { setDays(nextOpen(5).map(d => ({ d, free: freeHours(d).length }))); }, []);
  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="days" role="group" aria-label="Najbliższe dni">
        {days.map((x, i) => (
          <button key={i} className="day" aria-pressed={sel === i} onClick={() => setSel(sel === i ? null : i)}>
            <span>{D[x.d.getDay()]}</span><b>{x.d.getDate()}</b><span>{wolne(x.free)}</span>
          </button>
        ))}
      </div>
      {sel === null
        ? <p className="k" style={{ margin: 0 }}>Wybierz dzień, a pokażemy godziny</p>
        : <a className="btn b-green" style={{ justifySelf: 'start' }} href={href(`/rezerwacja/?d=${ymd(days[sel].d)}`)}>{`Wybierz godzinę, ${D[days[sel].d.getDay()]} ${days[sel].d.getDate()} →`}</a>}
    </div>
  );
}
