"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { isChanged, type ViewCard } from "@/lib/builderTools";
import type { BuilderUiLabels } from "@/lib/builderUiLabels";
import s from "./builder.module.css";

export const fill = (text: string, vars: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));

const pair = (c: { power?: number; health?: number }) => `${c.power ?? "?"}/${c.health ?? "?"}`;

/** "4 mana (era 5), 3/3 (era 2/3), ottiene Rinascita": che cosa cambia in una carta con la patch. Vuoto se non cambia. */
export function changeText(c: ViewCard, ui: BuilderUiLabels): string {
  const out: string[] = [];
  if (c.costChanged) out.push(`${fill(ui.mana, { v: c.mana ?? "?" })} (${fill(ui.was, { v: c.was?.mana ?? "?" })})`);
  if (c.statsChanged && c.was) out.push(`${pair(c)} (${fill(ui.was, { v: pair(c.was) })})`);
  if (c.note) out.push(c.note);
  return out.join(", ");
}

/** Nome, costo, statistiche, cambiamenti e testo: quello che chi non vede la carta sente al posto dell'immagine. */
export function cardSpeech(c: ViewCard, ui: BuilderUiLabels): string {
  return [c.name, fill(ui.mana, { v: c.mana ?? "?" }), c.type === "unit" ? pair(c) : "", changeText(c, ui), c.ability ?? ""].filter(Boolean).join(". ");
}

/**
 * La faccia della carta: la carta ufficiale intera, con i crediti impressi, e sopra il costo (che le carte ufficiali non
 * stampano) e attacco/vita nella fascia del nome. Senza illustrazione, un riquadro con nome e testo. `art`: sul telefono i
 * posti del mazzo mostrano la sola finestra d'illustrazione, la carta intera lì non si leggerebbe.
 */
export function CardFace({ card: c, ui, sizes, eager = false, art = false }: { card: ViewCard; ui: BuilderUiLabels; sizes: string; eager?: boolean; art?: boolean }) {
  const changed = isChanged(c);
  const img = c.image ? (
    // eslint-disable-next-line @next/next/no-img-element -- miniature già pronte in public/cards, con srcset scritto qui
    <img
      className={s.full}
      src={c.image}
      srcSet={c.thumb ? `${c.thumb} 160w, ${c.image} 480w` : undefined}
      sizes={sizes}
      alt=""
      width={480}
      height={690}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  ) : null;
  return (
    <>
      {img ? (
        art && c.art ? (
          <picture className={s.picture}>
            <source media="(max-width: 1023px)" srcSet={c.art} />
            {img}
          </picture>
        ) : (
          img
        )
      ) : (
        <span className={`${s.tile} ${c.legendary ? s.tileLegendary : ""}`}>
          <b>{c.name}</b>
          <span className={s.tileText}>{c.ability}</span>
        </span>
      )}
      <span className={`${s.mana} ${c.costChanged ? s.hot : ""}`}>{c.mana ?? "?"}</span>
      {c.type === "unit" ? <span className={`${s.stats} ${c.statsChanged ? s.hot : ""}`}>{pair(c)}</span> : changed && c.image ? <span className={`${s.stats} ${s.hot}`}>{ui.changes}</span> : null}
    </>
  );
}

/** Finestra del builder: <dialog> nativo, così fuoco, Esc e sfondo inerte li gestisce il browser. */
export function Modal({ title, close, onClose, wide = false, toast, children }: { title: string; close: string; onClose: () => void; wide?: boolean; toast?: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);
  return (
    <dialog ref={ref} aria-labelledby={id} className={`${s.dialog} ${wide ? s.wide : ""}`} onClose={onClose} onClick={(e) => (e.target === e.currentTarget ? ref.current?.close() : undefined)}>
      <div className={s.dialogBody}>
        <div className={s.dialogHead}>
          <h2 id={id} className="t-section">
            {title}
          </h2>
          <button type="button" className={s.quiet} onClick={() => ref.current?.close()}>
            {close}
          </button>
        </div>
        {children}
      </div>
      {toast}
    </dialog>
  );
}

const PEEK_WIDTH = 288;

/**
 * L'anteprima di una carta: col mouse dopo un attimo di sosta, con la tastiera quando la carta prende il fuoco, sul telefono
 * tenendo premuto. Ascolta gli elementi con `data-peek` dentro `root`, così il pool non si ridisegna a ogni passaggio. Sta
 * nel livello più alto (popover), quindi si vede anche sopra le finestre.
 */
export function Peek({ root, children }: { root: RefObject<HTMLElement | null>; children: (slug: string) => ReactNode }) {
  const [at, setAt] = useState<{ slug: string; rect: DOMRect } | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let timer = 0;
    let held = false;
    let mouse = false;
    const target = (e: Event) => (e.target instanceof Element ? e.target.closest<HTMLElement>("[data-peek]") : null);
    const hide = () => {
      window.clearTimeout(timer);
      setAt(null);
    };
    const show = (t: HTMLElement) => setAt({ slug: t.dataset.peek ?? "", rect: t.getBoundingClientRect() });
    const over = (e: PointerEvent) => {
      mouse = e.pointerType === "mouse";
      if (!mouse) return;
      const t = target(e);
      window.clearTimeout(timer);
      if (!t) return setAt(null);
      timer = window.setTimeout(() => show(t), 320);
    };
    const focus = (e: FocusEvent) => {
      const t = target(e);
      if (t?.matches(":focus-visible")) show(t);
      else hide();
    };
    const touch = (e: TouchEvent) => {
      held = false;
      hide();
      const t = target(e);
      if (!t) return;
      timer = window.setTimeout(() => {
        held = true;
        show(t);
      }, 420);
    };
    const lift = () => {
      window.clearTimeout(timer);
      if (held) timer = window.setTimeout(() => setAt(null), 1500);
    };
    // dopo una pressione lunga il dito si alza e il browser manda un clic: la carta si guardava, non si sceglieva
    const click = (e: MouseEvent) => {
      if (held) {
        e.preventDefault();
        e.stopPropagation();
        held = false;
        return;
      }
      hide();
    };
    const menu = (e: Event) => {
      if (target(e) && window.matchMedia("(pointer: coarse)").matches) e.preventDefault();
    };
    // solo gli scorrimenti che spostano le carte: la striscia degli eventi in cima al sito scorre da sola di continuo
    const scrolled = (e: Event) => {
      if (e.target instanceof Node && (e.target.contains(el) || el.contains(e.target))) {
        hide();
        // fermo lo scorrimento col mouse immobile non arrivano altri eventi: si guarda che carta c'è sotto
        if (mouse) {
          timer = window.setTimeout(() => {
            const t = el.querySelector<HTMLElement>("[data-peek]:hover");
            if (t) show(t);
          }, 320);
        }
      }
    };
    el.addEventListener("pointerover", over);
    el.addEventListener("pointerleave", hide);
    el.addEventListener("focusin", focus);
    el.addEventListener("focusout", hide);
    el.addEventListener("touchstart", touch, { passive: true });
    el.addEventListener("touchmove", hide, { passive: true });
    el.addEventListener("touchend", lift);
    el.addEventListener("click", click, true);
    el.addEventListener("dragstart", hide);
    el.addEventListener("contextmenu", menu);
    window.addEventListener("scroll", scrolled, { capture: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("pointerover", over);
      el.removeEventListener("pointerleave", hide);
      el.removeEventListener("focusin", focus);
      el.removeEventListener("focusout", hide);
      el.removeEventListener("touchstart", touch);
      el.removeEventListener("touchmove", hide);
      el.removeEventListener("touchend", lift);
      el.removeEventListener("click", click, true);
      el.removeEventListener("dragstart", hide);
      el.removeEventListener("contextmenu", menu);
      window.removeEventListener("scroll", scrolled, { capture: true });
    };
  }, [root]);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el || !at) return;
    if (typeof el.showPopover === "function" && !el.matches(":popover-open")) el.showPopover();
    const { rect } = at;
    const h = el.offsetHeight;
    let x = rect.right + 12;
    if (x + PEEK_WIDTH > window.innerWidth - 8) x = rect.left - PEEK_WIDTH - 12;
    if (x < 8) x = Math.max(8, (window.innerWidth - PEEK_WIDTH) / 2);
    el.style.left = `${x}px`;
    el.style.top = `${Math.max(8, Math.min(window.innerHeight - h - 8, rect.top + rect.height / 2 - h / 2))}px`;
  }, [at]);

  if (!at) return null;
  return createPortal(
    <div ref={box} popover="manual" aria-hidden="true" className={s.peek} style={{ width: PEEK_WIDTH }}>
      {children(at.slug)}
    </div>,
    document.body,
  );
}

/** Una voce da copiare: campo in sola lettura (si seleziona al tocco, se gli appunti non vanno) e il tasto che dice che cosa copia. */
export function ShareField({
  id,
  label,
  value,
  copy,
  copied,
  note,
  multiline = false,
  primary = false,
  onCopied,
}: {
  id: string;
  label: string;
  value: string | null;
  copy: string;
  copied: string;
  note?: string;
  multiline?: boolean;
  primary?: boolean;
  onCopied?: () => void;
}) {
  const [done, setDone] = useState(false);
  const doCopy = async () => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      onCopied?.();
      setDone(true);
      window.setTimeout(() => setDone(false), 2000);
    } catch {
      // appunti non disponibili: si seleziona il testo, basta Ctrl+C (o "Copia" dal menu del telefono)
      const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
      el?.focus();
      el?.select();
    }
  };
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      {value !== null || !note ? (
        <div className={s.fieldRow}>
          {multiline ? (
            <textarea id={id} readOnly value={value ?? ""} rows={4} onFocus={(e) => e.currentTarget.select()} />
          ) : (
            <input id={id} readOnly value={value ?? "…"} onFocus={(e) => e.currentTarget.select()} />
          )}
          <button type="button" onClick={doCopy} disabled={!value} className={`btn ${primary ? "btn-primary" : "btn-ghost"} shrink-0`}>
            {done ? `${copied} ✓` : copy}
          </button>
        </div>
      ) : null}
      {note ? <p className={s.small}>{note}</p> : null}
      <span className="sr-only" role="status">
        {done ? copied : ""}
      </span>
    </div>
  );
}
