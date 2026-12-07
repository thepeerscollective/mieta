'use client';
/** Synthesised clinic sounds (Web Audio). mix: 0 = how it really sounds, 1 = in our noise-cancelling headphones. */
export type Snd = { name: string; db: number; quiet: number; like: string; likeQ: string };
export const SOUNDS: Snd[] = [
  { name: 'wiertło turbinowe', db: 78, quiet: 56, like: 'jak suszarka do włosów', likeQ: 'jak deszcz za oknem' },
  { name: 'ssak', db: 65, quiet: 43, like: 'jak ekspres do kawy', likeQ: 'jak lodówka w nocy' },
  { name: 'skaler', db: 70, quiet: 48, like: 'jak czajnik przed zagotowaniem', likeQ: 'jak szum w muszli' },
  { name: 'mikrosilnik', db: 60, quiet: 38, like: 'jak zwykła rozmowa', likeQ: 'jak szept' },
];

export const dbAt = (s: Snd, mix: number) => Math.round(s.db - (s.db - s.quiet) * mix);
const gainAt = (mix: number) => 0.5 * Math.pow(0.12, mix);
const lpAt = (mix: number) => 16000 * Math.pow(1100 / 16000, mix);

let ac: AudioContext | null = null;
let cur: { stop: () => void; master: GainNode; lp: BiquadFilterNode; an: AnalyserNode } | null = null;

export function analyser() { return cur?.an ?? null; }
export function stopSound() { cur?.stop(); cur = null; }

export function setMix(mix: number) {
  if (!cur || !ac) return;
  const t = ac.currentTime;
  cur.master.gain.setTargetAtTime(gainAt(mix), t, .08);
  cur.lp.frequency.setTargetAtTime(lpAt(mix), t, .08);
}

export function playSound(i: number, mix: number, onEnd: () => void, ms = 8000) {
  stopSound();
  ac = ac ?? new AudioContext();
  const a = ac;
  const master = a.createGain(); master.gain.value = gainAt(mix);
  const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = lpAt(mix);
  const an = a.createAnalyser(); an.fftSize = 128;
  master.connect(lp).connect(an).connect(a.destination);
  const srcs: AudioScheduledSourceNode[] = [];
  const noise = (type: BiquadFilterType, f: number, g: number) => {
    const buf = a.createBuffer(1, a.sampleRate * 2, a.sampleRate); const d = buf.getChannelData(0);
    for (let k = 0; k < d.length; k++) d[k] = Math.random() * 2 - 1;
    const n = a.createBufferSource(); n.buffer = buf; n.loop = true;
    const bf = a.createBiquadFilter(); bf.type = type; bf.frequency.value = f;
    const gn = a.createGain(); gn.gain.value = g; n.connect(bf).connect(gn).connect(master); n.start(); srcs.push(n);
  };
  const tone = (type: OscillatorType, f: number, g: number, wob = 0) => {
    const o = a.createOscillator(); o.type = type; o.frequency.value = f;
    const gn = a.createGain(); gn.gain.value = g; o.connect(gn).connect(master);
    if (wob) { const l = a.createOscillator(); l.frequency.value = wob; const lg = a.createGain(); lg.gain.value = f * .015; l.connect(lg).connect(o.frequency); l.start(); srcs.push(l); }
    o.start(); srcs.push(o);
  };
  if (i === 0) { noise('highpass', 3500, .25); tone('sine', 6400, .12, 7); tone('sine', 3200, .04, 5); }
  if (i === 1) { noise('lowpass', 900, .5); noise('bandpass', 2200, .12); }
  if (i === 2) { noise('bandpass', 4200, .2); tone('triangle', 5100, .08, 50); }
  if (i === 3) { tone('sawtooth', 420, .06, 3); noise('bandpass', 1500, .12); }
  const t = setTimeout(() => { stopSound(); onEnd(); }, ms);
  cur = { master, lp, an, stop: () => { clearTimeout(t); srcs.forEach(s => { try { s.stop(); } catch { /* stopped */ } }); master.disconnect(); } };
}

/* tiny shared store so the hero player and the playlist stay in sync */
type St = { playing: string | null; snd: number; mix: number };
let st: St = { playing: null, snd: 0, mix: 0 };
const subs = new Set<() => void>();
const emit = () => subs.forEach(f => f());
export const store = {
  get: () => st,
  sub: (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; },
  toggle(id: string, snd: number) {
    if (st.playing === id) { stopSound(); st = { ...st, playing: null }; return emit(); }
    st = { ...st, playing: id, snd };
    playSound(snd, st.mix, () => { st = { ...st, playing: null }; emit(); });
    emit();
  },
  pick(snd: number) { const was = st.playing; st = { ...st, snd }; if (was) { st.playing = null; this.toggle('hero', snd); } else emit(); },
  mix(m: number) { st = { ...st, mix: m }; setMix(m); emit(); },
};
