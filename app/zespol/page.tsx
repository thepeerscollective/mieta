import type { Metadata } from 'next';
import Img from '@/components/Img';
import { TEAM } from '@/lib/data';
import { href } from '@/lib/base';

export const metadata: Metadata = { title: 'Zespół', description: 'Sześć osób, jeden gabinet. Każdy lekarz ma swoją specjalizację, ale pacjent ma jednego opiekuna od pierwszej rozmowy do końca leczenia.' };

export default function Team() {
  return (
    <>
      <section className="hero"><div className="wrap">
        <h1 className="rv in">Ludzie, którzy nie mówią „proszę szerzej”.</h1>
        <p className="lead rv in" style={{ marginTop: 'clamp(10px,2.67vh,24px)' }}>Sześć osób, jeden gabinet. Każdy lekarz ma swoją specjalizację, ale pacjent ma jednego opiekuna od pierwszej rozmowy do końca leczenia.</p>
      </div></section>
      <section style={{ paddingBottom: 'clamp(72px,9vw,128px)' }}><div className="wrap crew">
        {TEAM.map(d => (
          <article className="crew-row" key={d.id}>
            <Img n={d.img} alt={`Portret: ${d.name}`} arch />
            <div><h3>{d.name}</h3><p className="role">{d.role}</p></div>
            <p className="bio">{d.bio}</p>
            {d.name.startsWith('lek.') ? <a className="link" href={href(`/rezerwacja/?lekarz=${d.id}`)}>Umów się →</a> : <span />}
          </article>
        ))}
      </div></section>
      <section className="sec soft"><div className="wrap g2"><h2>Plan leczenia zabierasz do domu.</h2><p className="lead">Każdy etap z ceną, na jednej kartce. Możesz z nim pójść do innego gabinetu albo wrócić za rok, cena się nie zmienia.</p></div></section>
      <section className="sec"><div className="wrap g2"><div className="rv"><h2>Szukamy asystentki stomatologicznej.</h2><p className="lead" style={{ marginTop: 16 }}>Pełen etat, grafik bez sobót co drugi tydzień, szkolenia opłacane przez gabinet.</p></div><div className="rv"><a className="btn b-line" href="mailto:praca@mieta.pl">Napisz do nas</a></div></div></section>
    </>
  );
}
