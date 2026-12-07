'use client';
import { useEffect, useRef, useState } from 'react';
import { PRICES } from '@/lib/data';
import { href } from '@/lib/base';

const nums = (p: string) => (p.replace(/ /g, ' ').match(/\d[\d ]*/g) ?? []).map(x => +x.replace(/ /g, ''));
const fmt = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** Click treatments, they land on a handwritten plan card with a running total. */
export default function PlanCard() {
  const [picked, setPicked] = useState<string[]>([]);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => { const l = list.current; if (l) l.scrollTop = l.scrollHeight; }, [picked.length]);
  const all = PRICES.flatMap(([, items]) => items);
  const rows = all.filter(([a]) => picked.includes(a));
  let lo = 0, hi = 0;
  rows.forEach(([, p]) => { const n = nums(p); if (!n.length) return; lo += Math.min(...n); hi += Math.max(...n); });
  const toggle = (a: string) => setPicked(p => p.includes(a) ? p.filter(x => x !== a) : [...p, a]);
  const today = new Date().toLocaleDateString('pl-PL');

  return (
    <div className="plan">
      <div className="plan-list">
        {PRICES.map(([g, items]) => (
          <div className="pgroup" key={g}>
            <h2>{g}</h2>
            <ul>{items.map(([a, b, c]) => (
              <li key={a}><label>
                <input type="checkbox" checked={picked.includes(a)} onChange={() => toggle(a)} />
                <span className="pn">{a}<small>{c}</small></span><b>{b}</b>
              </label></li>
            ))}</ul>
          </div>
        ))}
      </div>
      <aside className="card-wrap">
        <div className="paper" id="kartka">
          <p className="ph-head">plan leczenia <span suppressHydrationWarning>{today}</span></p>
          {rows.length === 0
            ? <p className="hand empty">tu dopiszemy zabiegi, które zaznaczysz po lewej</p>
            : <ol className="hand" ref={list}>{rows.map(([a, b]) => <li key={a}><span>{a}</span><span>{b}</span></li>)}</ol>}
          <p className="hand sum"><span>razem</span><span>{rows.length ? (lo === hi ? `${fmt(lo)} zł` : `${fmt(lo)}–${fmt(hi)} zł`) : '…'}</span></p>
          <p className="hand sig">lek. dent. Anna Mięta</p>
        </div>
        <div className="row">
          <button className="btn b-line" disabled={!rows.length} onClick={() => window.print()}>Zapisz kartkę jako PDF</button>
          <a className="btn b-green" href={href('/rezerwacja/')}>Umów wizytę</a>
        </div>
        <p className="paper-note">To orientacyjna kartka. Prawdziwą wypisujemy po przeglądzie, z ceną każdego etapu. Ceny się nie zmieniają w trakcie leczenia: jeśli trzeba zrobić więcej, najpierw rozmawiamy. Od 1 500 zł możesz rozłożyć koszt na raty 0%, do 24 rat.</p>
      </aside>
      {rows.length > 0 && <a className="msum" href="#kartka"><span>{`razem: ${lo === hi ? fmt(lo) : `${fmt(lo)}–${fmt(hi)}`} zł`}</span><b>zobacz kartkę ↓</b></a>}
    </div>
  );
}
