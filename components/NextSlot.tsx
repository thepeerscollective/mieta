'use client';
import { useEffect, useState } from 'react';
import { href } from '@/lib/base';
import { freeHours, nextOpen, today, ymd } from '@/lib/slots';

const DAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];

/** Hero card: the nearest free appointment, from the same schedule the booking uses. */
export default function NextSlot() {
  const [slot, setSlot] = useState<{ label: string; url: string } | null>(null);
  useEffect(() => {
    const d = nextOpen(1)[0]; if (!d) return;
    const h = freeHours(d)[0];
    const diff = Math.round((d.getTime() - today().getTime()) / 864e5);
    const day = diff === 1 ? 'Jutro' : diff === 2 ? 'Pojutrze' : DAYS[d.getDay()][0].toUpperCase() + DAYS[d.getDay()].slice(1);
    setSlot({ label: `${day}, ${h}`, url: `/rezerwacja/?d=${ymd(d)}&h=${h}&lekarz=mieta` });
  }, []);
  return (
    <div className="slot">
      <p className="k"><span className="dot" />Wolny termin</p>
      <b suppressHydrationWarning>{slot?.label ?? ' '}</b>
      <p>lek. dent. Anna Mięta</p>
      <a className="link" href={href(slot?.url ?? '/rezerwacja/')}>Zarezerwuj →</a>
    </div>
  );
}
