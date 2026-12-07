'use client';
import { useState } from 'react';
import Img from '@/components/Img';
import { href } from '@/lib/base';

const SPOTS: [number, number, string, string, string][] = [
  [24, 68, 'kanapa', 'pierwsze 15 minut rozmawiamy tutaj, nie na fotelu', '/pierwsza-wizyta/'],
  [54, 46, 'fotel w gabinecie', 'widać go od wejścia, nic nie jest schowane. umów się', '/rezerwacja/'],
  [71, 75, 'książki na stoliku', 'między nimi leży cennik, ten sam co na stronie', '/cennik/'],
  [87, 57, 'fotel w poczekalni', 'stąd słychać gabinet. posłuchaj, jak brzmi', '#posluchaj'],
];

/** Small waiting-room photo with clickable objects. A side door into the site, not the main thing. */
export default function Room() {
  const [open, setOpen] = useState(-1);
  return (
    <div className="room">
      <Img n="m05" alt="Poczekalnia gabinetu Mięta: kanapa, okrągły stolik z książkami, fotel i łukowe przejście do gabinetu" />
      {SPOTS.map(([x, y, t, d, h], i) => (
        <a key={t} className={`spot${x > 65 ? ' flip' : ''}${open === i ? ' open' : ''}`}
          onClick={e => { if (matchMedia('(hover: none)').matches && open !== i) { e.preventDefault(); setOpen(i); } }} style={{ left: `${x}%`, top: `${y}%` }} href={h.startsWith('#') ? h : href(h)}>
          <i aria-hidden="true" /><b>{t}</b><span>{d}</span>
        </a>
      ))}
    </div>
  );
}
