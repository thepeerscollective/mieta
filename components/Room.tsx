import Img from '@/components/Img';
import { href } from '@/lib/base';

const SPOTS: [number, number, string, string, string][] = [
  [52, 80, 'herbata', 'pierwsze 15 minut spędzasz tutaj, nie na fotelu', '/pierwsza-wizyta/'],
  [43, 44, 'drzwi do gabinetu', 'wejdziesz, kiedy będziesz gotowa albo gotowy', '/rezerwacja/'],
  [66, 60, 'słuchawki', 'leżą na każdym fotelu, posłuchaj ich na górze strony', '#posluchaj'],
  [13, 30, 'kartka z ceną', 'cały plan i koszt dostajesz na papierze, do domu', '/cennik/'],
];

/** Small waiting-room photo with clickable objects. A side door into the site, not the main thing. */
export default function Room() {
  return (
    <div className="room">
      <Img n="m05" alt="Poczekalnia gabinetu Mięta: kanapa, stolik z herbatą, łukowe przejście do gabinetu" />
      {SPOTS.map(([x, y, t, d, h]) => (
        <a key={t} className="spot" style={{ left: `${x}%`, top: `${y}%`, transform: x < 25 ? 'translate(-18%,-50%)' : undefined }} href={h.startsWith('#') ? h : href(h)}>
          <i aria-hidden="true" /><b>{t}</b><span>{d}</span>
        </a>
      ))}
    </div>
  );
}
