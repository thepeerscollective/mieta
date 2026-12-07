import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Polityka prywatności', description: 'Jak gabinet Mięta przetwarza dane pacjentów.' };

export default function Privacy() {
  return (
    <section className="sec"><div className="wrap privacy">
      <h1>Polityka prywatności</h1>
      <p className="lead">Mięta to koncept gabinetu zaprojektowany przez peers collective. Ta strona nie zbiera żadnych danych: formularze i rezerwacja są pokazowe, nic nie jest wysyłane ani zapisywane. Nie używamy ciasteczek ani narzędzi śledzących.</p>
      <h2>Jak wyglądałoby to w prawdziwym gabinecie</h2>
      <dl>
        <div><dt>Kto przetwarza dane</dt><dd>Gabinet, który prowadzi Twoją dokumentację, czyli administrator danych.</dd></div>
        <div><dt>Po co</dt><dd>Żeby umówić wizytę, odpisać na wiadomość, prowadzić dokumentację medyczną i rozliczyć leczenie.</dd></div>
        <div><dt>Jak długo</dt><dd>Dokumentację medyczną 20 lat od ostatniego wpisu, bo tak każe ustawa o prawach pacjenta. Wiadomości z formularza tylko tak długo, jak trwa rozmowa.</dd></div>
        <div><dt>Twoje prawa</dt><dd>Wgląd w dane i ich kopia, poprawienie, ograniczenie albo usunięcie tego, czego nie musimy przechowywać, oraz skarga do Prezesa UODO.</dd></div>
      </dl>
    </div></section>
  );
}
