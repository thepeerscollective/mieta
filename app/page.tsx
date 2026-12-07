import Img from '@/components/Img';
import Listen from '@/components/Listen';
import Playlist from '@/components/Playlist';
import Room from '@/components/Room';
import DayStrip from '@/components/DayStrip';
import NextSlot from '@/components/NextSlot';
import { TEAM } from '@/lib/data';
import { href } from '@/lib/base';

export default function Home() {
  return (
    <>
      <section className="hero hero-snd"><div className="wrap">
        <div className="hs-text">
          <p className="where">gabinet stomatologiczny na Podgórzu</p>
          <h1>Najpierw posłuchaj wiertła. Potem zdecyduj.</h1>
          <p className="lead">Większość z nas boi się dźwięku, nie bólu. Tu usłyszysz, jak naprawdę brzmi gabinet i jak brzmi w słuchawkach, które dostajesz na fotelu.</p>
          <Listen />
          <div className="row"><a className="btn b-green" href={href('/rezerwacja/?powod=pierwsza')}>Umów pierwszą wizytę, 0 zł</a><a className="link" href={href('/cennik/')}>albo najpierw cennik</a></div>
        </div>
        <div className="hero-img">
          <Img n="m08" alt="Fotel stomatologiczny, na nim słuchawki z redukcją szumów i pilot do telewizora" arch eager />
          <NextSlot />
        </div>
      </div></section>

      <section className="sec"><div className="wrap">
        <div className="pl-head">
          <h2>Leczenie, utwór po utworze</h2>
          <p className="lead">Każdy zabieg ma swoją długość, swój najgłośniejszy dźwięk i cenę, którą znasz przed wizytą. Kliknij, żeby posłuchać.</p>
        </div>
        <Playlist />
      </div></section>

      <section className="sec soft"><div className="wrap room-wrap">
        <div>
          <h2>Rozejrzyj się po poczekalni</h2>
          <p className="lead">Parter, bez schodów, ul. Limanowskiego 12. Kliknij coś na zdjęciu, na telefonie dotknij kropki.</p>
        </div>
        <Room />
      </div></section>

      <section className="sec"><div className="wrap crew">
        <h2>Przy fotelu</h2>
        <ul>
          {TEAM.map(d => (
            <li key={d.id}><Img n={d.img} alt={`Portret: ${d.name}`} /><div><b>{d.name}</b><span>{d.role}</span><span className="after">{d.after}</span></div></li>
          ))}
        </ul>
        <a className="link" href={href('/zespol/')}>Więcej o zespole</a>
      </div></section>

      <section className="sec dark"><div className="wrap book">
        <div>
          <h2>Umów się bez dzwonienia</h2>
          <p className="lead">Wybierasz dzień i godzinę. Magda z recepcji potwierdza SMS-em tego samego dnia.</p>
        </div>
        <DayStrip />
      </div></section>
    </>
  );
}
