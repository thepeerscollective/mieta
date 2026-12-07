import type { Metadata } from 'next';
import PlanCard from '@/components/PlanCard';

export const metadata: Metadata = { title: 'Cennik', description: 'Pełny cennik gabinetu Mięta: wizyta zapoznawcza 0 zł, przegląd 180 zł, higienizacja 380 zł, leczenie kanałowe od 1 400 zł. Raty 0%.' };

export default function Prices() {
  return (
    <section className="sec price-page"><div className="wrap">
      <div className="pp-head">
        <h1>Policz rachunek, zanim przyjdziesz</h1>
        <p className="lead">Zaznacz, co Cię czeka, a ceny zsumują się na kartce obok. Bez wiecznego „od”: jeśli coś może kosztować więcej, piszemy dlaczego. Ceny aktualne od 1 października 2026.</p>
      </div>
      <PlanCard />
    </div></section>
  );
}
