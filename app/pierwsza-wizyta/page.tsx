import type { Metadata } from 'next';
import Img from '@/components/Img';
import { href } from '@/lib/base';

export const metadata: Metadata = { title: 'Pierwsza wizyta', description: 'Dawno nie było Cię u dentysty? Pierwsza wizyta w Mięcie to 60 minut rozmowy, spokojny przegląd i plan z ceną. Bezpłatnie.' };

const FAQ = [
  ['Wstydzę się stanu moich zębów.', 'Widzieliśmy wszystko. Nie oceniamy, tylko planujemy. Większość naszych pacjentów zaczynała od „nie byłem od lat”.'],
  ['Czy będzie bolało?', 'Nie powinno. Jeśli coś czujesz, mówisz i dokładamy znieczulenia. Zawsze.'],
  ['A jeśli nie stać mnie na całe leczenie?', 'Rozkładamy plan na etapy i raty 0%. Zaczynamy od tego, co najpilniejsze.'],
  ['Mam odruch wymiotny.', 'Mamy na to sposoby: krótsze etapy, spray znieczulający, pozycja półsiedząca.'],
];

export default function FirstVisit() {
  return (
    <>
      <section className="hero"><div className="wrap g2">
        <div className="rv in"><h1>Dawno nie było Cię u dentysty? Zacznijmy od rozmowy.</h1>
          <p className="lead">Pierwsza wizyta nie ma nic wspólnego z wiertłem. Siadasz na kanapie, mówisz, co Cię martwi, a my pokazujemy, co da się zrobić i ile to kosztuje. Trwa godzinę i jest bezpłatna.</p>
          <a className="btn b-green" style={{ marginTop: 'clamp(10px,3.56vh,32px)' }} href={href('/rezerwacja/?powod=pierwsza')}>Umów wizytę zapoznawczą</a></div>
        <div className="rv in"><Img n="m10" alt="Pacjentka rozmawia z dentystką na kanapie w poczekalni" arch ratio="4/5" eager /></div>
      </div></section>

      <section className="sec soft"><div className="wrap">
        <h2 className="rv" style={{ marginBottom: 'clamp(10px,5.33vh,48px)' }}>Co się wydarzy w ciągu godziny.</h2>
        <ol className="hour">
          {[['0:00', 'Rozmowa na kanapie', 'Opowiadasz, co Cię boli i czego się boisz. Nic nie oglądamy, jeśli nie chcesz.'], ['0:15', 'Spokojny przegląd', 'Lusterko, lampka i zdjęcie panoramiczne. Bez wiercenia, bez zastrzyków.'], ['0:30', 'Plan i cena na kartce', 'Pokazujemy zdjęcie na ekranie, tłumaczymy po ludzku i rozpisujemy koszty.'], ['0:45', 'Twoje pytania', 'Pytasz o wszystko. Plan zabierasz do domu i decydujesz, kiedy chcesz.']].map(([t, h, p]) => (
            <li key={t}><time>{t}</time><h3>{h}</h3><p>{p}</p></li>
          ))}
          <li className="end"><time>1:00</time><h3>Wychodzisz z planem</h3><p>Nic nie płacisz i niczego nie podpisujesz.</p></li>
        </ol>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="rv" style={{ marginBottom: 'clamp(10px,5.33vh,48px)' }}><h2>Twoje prawa w fotelu.</h2><p className="lead" style={{ marginTop: 14 }}>Spisaliśmy je, żeby nie trzeba było o nie prosić.</p></div>
        <div className="rights">
          {[['Prawo do stopu', 'Podnosisz rękę, przerywamy natychmiast. Bez pytań.'], ['Prawo do przerwy', 'Możesz wstać, napić się wody, wyjść na chwilę.'], ['Prawo do wiedzy', 'Przed każdym krokiem mówimy, co zrobimy i jak to poczujesz.'], ['Prawo do odmowy', 'Nie musisz zgodzić się na plan. Nie zmienia to naszego podejścia.'], ['Prawo do znieczulenia', 'Każde leczenie może być w znieczuleniu, także higienizacja.'], ['Prawo do towarzystwa', 'Może z Tobą wejść bliska osoba.']].map(([h, p], i) => (
            <div className="rv" key={h}><span className="p">§ {i + 1}</span><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div></section>

      <section className="sec dark"><div className="wrap">
        <h2 className="rv" style={{ marginBottom: 'clamp(10px,5.33vh,48px)' }}>Kiedy strach jest naprawdę duży.</h2>
        <ul className="price-list calm">
          {[['Wizyta adaptacyjna', 'Kilka krótkich spotkań bez leczenia, żeby przyzwyczaić się do gabinetu.', '0 zł'], ['Gaz rozweselający', 'Podtlenek azotu przez maseczkę. Cały czas wiesz, co się dzieje, tylko bez nerwów. Działa po 3 minutach, znika po 5.', '+150 zł'], ['Sedacja dożylna', 'Z anestezjologiem. Pamiętasz niewiele. Dobra przy dużych zabiegach.', '+900 zł']].map(([h, p, c]) => (
            <li key={h}><span><b className="nm">{h}</b><small>{p}</small></span><b>{c}</b></li>
          ))}
        </ul>
      </div></section>

      <section className="sec"><div className="wrap g2" style={{ alignItems: 'start' }}>
        <h2 className="rv">Pytania, które wstydzisz się zadać.</h2>
        <div className="faq rv">{FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div></section>

      <section className="sec soft"><div className="wrap" style={{ textAlign: 'center' }}>
        <h2 className="rv">Zacznij od herbaty.</h2>
        <p className="lead rv" style={{ margin: "14px auto 32px" }}>Wizyta zapoznawcza: 60 minut, 0 zł</p>
        <a className="btn b-green rv" href={href('/rezerwacja/?powod=pierwsza')}>Umów wizytę zapoznawczą</a>
      </div></section>
    </>
  );
}
