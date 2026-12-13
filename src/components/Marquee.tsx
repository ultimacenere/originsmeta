"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const PAUSE_AFTER_INTERACTION = 6000;

/**
 * Quante volte ripetere la lista dentro una copia perché la copia sia più larga della striscia (23/09/2026).
 * Il ciclo di scorrimento si regge su due copie identiche: se una copia non riempie la striscia non c'è niente
 * da far scorrere e il nastro resta fermo — era il motivo per cui con pochi eventi su uno schermo largo la
 * striscia non si muoveva (§1 punto 27.4 della KB). Tetto a 8 per non moltiplicare i nodi all'infinito.
 */
const MAX_REPEATS = 8;

/**
 * Il nastro che scorre (13/12/2026, staccato da TickerMarquee.tsx: lo usano la striscia del calendario e il listino del
 * Mercato): scorre da solo (requestAnimationFrame, non CSS) così si può anche navigare a mano con le frecce, la rotella o
 * il dito; si ferma al passaggio del mouse. La lista è duplicata e, superata la prima copia, la posizione torna indietro
 * di una copia: il ciclo non ha mai un salto visibile. Con "riduci il movimento" attivo non scorre da solo ma resta navigabile.
 */
export function Marquee({
  ariaLabel,
  prevLabel,
  nextLabel,
  speed = 16,
  className = "",
  watch,
  list,
  tail,
}: {
  ariaLabel: string;
  prevLabel: string;
  nextLabel: string;
  /** velocità in pixel al secondo */
  speed?: number;
  className?: string;
  /** quando cambia si rimisura quante volte ripetere la lista */
  watch: unknown;
  /** le voci di una ripetizione; `hidden` = copia di servizio, da nascondere ai lettori di schermo e alla tastiera */
  list: (key: string, hidden: boolean) => React.ReactNode;
  /** lo stacco fra la fine e l'inizio del ciclo */
  tail: (hidden: boolean) => React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const [hover, setHover] = useState(false);
  /** ripetizioni della lista dentro ogni copia: si misurano nel browser (vedi MAX_REPEATS) */
  const [repeats, setRepeats] = useState(1);

  /*
   * Il ciclo di animazione gira solo quando serve (21/09/2026): striscia dentro lo schermo e scheda visibile.
   * Fuori schermo o a scheda nascosta si ferma del tutto, invece di chiedere un fotogramma a vuoto 60 volte al
   * secondo. I due segnali arrivano da IntersectionObserver e visibilitychange, mai letti durante il render.
   */
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    // più notifiche nello stesso giro (dentro e fuori in fretta): conta l'ultima
    const io = new IntersectionObserver((entries) => setInView(entries[entries.length - 1].isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const onVisibility = () => setPageVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  /*
   * Quante ripetizioni servono perché una copia superi la larghezza della striscia (23/09/2026). Si misura la
   * lista vera disegnata (una copia = `repeats` ripetizioni più il blocco col logo) e si ricalcola quando la
   * finestra cambia misura o arrivano i tornei del calendario. Il valore si alza solo di quanto serve, con il
   * tetto di MAX_REPEATS, e non scende mai sotto 1: nessun ciclo fra misura e render.
   */
  useEffect(() => {
    const el = ref.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const measure = () => {
      const copy = track.scrollWidth / 2;
      if (copy <= 0) return;
      const unit = copy / repeats;
      if (unit <= 0) return;
      // una copia deve superare la striscia: mezzo elemento in più evita di restare a filo
      const needed = Math.min(MAX_REPEATS, Math.max(1, Math.ceil((el.clientWidth + unit / 2) / unit)));
      if (needed !== repeats) setRepeats(needed);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [repeats, watch]);

  /*
   * Posizione con i decimali (23/09/2026). A 16 px al secondo ogni fotogramma vale 0,27 px, e `scrollLeft` non
   * tiene i decimali: scriverci sopra `+= 0,27` sessanta volte al secondo lascia la striscia a zero per sempre.
   * È il motivo per cui il nastro restava fermo anche con la lista ripetuta (misurato in pagina: tre incrementi
   * da 0,27 px di fila, scrollLeft ancora 0; con 5 px si muove). Quindi il conto lo teniamo noi qui, in virgola
   * mobile, e allo scroll passiamo il totale: il movimento avanza di un pixel ogni quattro fotogrammi, cioè piano
   * e senza scatti visibili. `applied` ricorda l'ultimo valore scritto: se nel frattempo la posizione è cambiata
   * per mano di qualcuno (rotella, dito, frecce) ci si risincronizza invece di riportare indietro la striscia.
   */
  const pos = useRef(0);
  const applied = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || hover || !inView || !pageVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    pos.current = el.scrollLeft;
    applied.current = el.scrollLeft;
    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const half = el.scrollWidth / 2;
      if (now > pausedUntil.current && half > el.clientWidth) {
        // scorrimento arrivato da fuori (rotella, dito, frecce): si riparte da dove si trova ora
        if (Math.abs(el.scrollLeft - applied.current) > 2) pos.current = el.scrollLeft;
        pos.current += (speed * dt) / 1000;
        if (pos.current >= half) pos.current -= half;
        el.scrollLeft = pos.current;
        applied.current = el.scrollLeft;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [hover, speed, inView, pageVisible]);

  const pause = () => {
    pausedUntil.current = performance.now() + PAUSE_AFTER_INTERACTION;
  };

  const nudge = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    pause();
    const half = el.scrollWidth / 2;
    const stepPx = Math.max(240, el.clientWidth * 0.6);
    // le due copie sono identiche: il riposizionamento di una copia intera non si vede
    if (dir < 0 && el.scrollLeft - stepPx < 0) el.scrollLeft += half;
    if (dir > 0 && el.scrollLeft + stepPx >= half) el.scrollLeft -= half;
    el.scrollBy({ left: dir * stepPx, behavior: "smooth" });
  };

  return (
    <div className={`ticker ${className}`} role="group" aria-label={ariaLabel} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocusCapture={() => setHover(true)} onBlurCapture={() => setHover(false)}>
      <button type="button" className="ticker-arrow left-2" onClick={() => nudge(-1)} aria-label={prevLabel}>
        ‹
      </button>
      <div ref={ref} className="ticker-scroll" onWheel={pause} onTouchStart={pause} onPointerDown={pause}>
        <div ref={trackRef} className="ticker-track">
          {/* Due copie identiche per il ciclo; dentro ognuna la lista si ripete quanto basta a superare la
              larghezza della striscia, altrimenti non ci sarebbe niente da scorrere (vedi MAX_REPEATS). */}
          {[0, 1].map((copy) => (
            <Fragment key={copy}>
              {Array.from({ length: repeats }, (_, rep) => (
                <Fragment key={rep}>{list(`${copy}-${rep}`, copy === 1 || rep > 0)}</Fragment>
              ))}
              {tail(copy === 1)}
            </Fragment>
          ))}
        </div>
      </div>
      <button type="button" className="ticker-arrow right-2" onClick={() => nudge(1)} aria-label={nextLabel}>
        ›
      </button>
    </div>
  );
}
