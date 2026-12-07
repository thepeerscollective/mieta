'use client';
import { useEffect, useRef } from 'react';
import { SOUNDS, analyser, dbAt, store } from '@/lib/sound';
import { useSound } from '@/lib/useSound';

const N = 48;
function base(i: number) {
  let s = i * 13 + 7;
  return Array.from({ length: N }, () => { s = (s * 9301 + 49297) % 233280; return .25 + (s / 233280) * .75; });
}

/** The first thing on the page: play the drill, then slide it into our headphones. */
export default function Listen() {
  const { playing, snd, mix } = useSound();
  const s = SOUNDS[snd];
  const on = playing === 'hero';
  const bars = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bars.current; if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    const b = base(snd); const scale = 1 - mix * .68;
    if (!playing) { kids.forEach((k, i) => { k.style.transform = `scaleY(${b[i] * scale * .55})`; }); return; }
    let raf = 0; const data = new Uint8Array(64);
    const tick = () => {
      const an = analyser();
      if (an) { an.getByteFrequencyData(data); kids.forEach((k, i) => { const v = data[(i * 1.2 | 0) % 64] / 255; k.style.transform = `scaleY(${Math.max(.06, Math.min(1, v * 1.6 + b[i] * .15))})`; }); }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [playing, snd, mix]);

  return (
    <div className="player" id="posluchaj">
      <div className="pl-top">
        <button className={`bigplay${on ? ' on' : ''}`} onClick={() => store.toggle('hero', snd)} aria-label={`${on ? 'Zatrzymaj' : 'Odtwórz'}: ${s.name}`}>
          {on ? <svg viewBox="0 0 20 20"><rect x="4" y="3" width="4" height="14" /><rect x="12" y="3" width="4" height="14" /></svg> : <svg viewBox="0 0 20 20"><polygon points="5,2 18,10 5,18" /></svg>}
        </button>
        <div className="pl-now">
          <div className="pl-pick" role="group" aria-label="Który dźwięk">
            {SOUNDS.map((x, i) => <button key={x.name} aria-pressed={snd === i} onClick={() => store.pick(i)}>{x.name}</button>)}
          </div>
          <p className="pl-like">{mix < .5 ? s.like : s.likeQ}</p>
        </div>
        <p className="pl-db" aria-live="polite"><b>{dbAt(s, mix)}</b> dB</p>
      </div>
      <div className="pl-bars" ref={bars} aria-hidden="true">{Array.from({ length: N }, (_, i) => <i key={i} />)}</div>
      <div className="pl-mode" role="group" aria-label="Jak słuchasz">
        <button aria-pressed={mix < .5} onClick={() => store.mix(0)}>bez słuchawek</button>
        <button aria-pressed={mix >= .5} onClick={() => store.mix(1)}>w słuchawkach</button>
      </div>
    </div>
  );
}
