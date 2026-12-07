'use client';
import { TREATMENTS } from '@/lib/data';
import { SOUNDS, dbAt, store } from '@/lib/sound';
import { useSound } from '@/lib/useSound';
import { href } from '@/lib/base';

/** Treatments as tracks: length, the loudest thing you'll hear, the price. */
export default function Playlist() {
  const { playing, mix } = useSound();
  return (
    <ol className="tracks">
      {TREATMENTS.map((t, i) => {
        const s = SOUNDS[t.snd]; const on = playing === t.slug;
        return (
          <li key={t.slug} className={on ? 'on' : ''}>
            <button className="tplay" onClick={() => store.toggle(t.slug, t.snd)} aria-label={`${on ? 'Zatrzymaj' : 'Odtwórz'}: ${s.name}`}>
              <span className="tn">{i + 1}</span>
              {on ? <svg viewBox="0 0 20 20"><rect x="4" y="3" width="4" height="14" /><rect x="12" y="3" width="4" height="14" /></svg> : <svg viewBox="0 0 20 20"><polygon points="5,2 18,10 5,18" /></svg>}
            </button>
            <a className="tt" href={href(t.slug === 'kanalowe' ? '/leczenie/kanalowe/' : `/leczenie/#${t.slug}`)}><b>{t.title}</b><small>{t.short}</small></a>
            <span className="tlen">{t.time}</span>
            <span className="tloud">{`najgłośniej: ${s.name}, ${dbAt(s, mix)} dB`}</span>
            <span className="tpr">{t.from}</span>
          </li>
        );
      })}
      <li className="last">
        <span className="tplay" aria-hidden="true"><span className="tn">7</span></span>
        <a className="tt" href={href('/rezerwacja/?powod=pierwsza')}><b>Ostatni utwór: twoja wizyta</b><small>kanapa, herbata, rozmowa. fotel tylko jeśli chcesz</small></a>
        <span className="tlen">60 min</span>
        <span className="tloud">najgłośniej: czajnik</span>
        <a className="tpr" href={href('/rezerwacja/?powod=pierwsza')}>0 zł, umów →</a>
      </li>
    </ol>
  );
}
