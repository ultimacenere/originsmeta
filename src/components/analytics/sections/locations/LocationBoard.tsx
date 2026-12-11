"use client";

import { useMemo, useState } from "react";
import Link from "@/components/IntentLink";
import { NewMark } from "@/components/NewMark";
import { CardArt } from "@/components/analytics/parts";

/*
  Il tabellone dei luoghi di /analytics/locations (11/12/2026): una scheda per luogo con le Leggendarie che lì vanno meglio e
  peggio del loro solito e le carte che vincono. Scelta una Leggendaria (le carte in fila, come negli Scontri: di nuovo sulla
  stessa o «Tutte» per togliere la scelta), restano i luoghi dove ha giocato, da quello dove rende di più; in fondo quelli con
  poche partite, senza il confronto col solito (`delta` null).
*/

export type BoardLeg = { slug: string; name: string; art: string | null; delta: number | null; n: number; sure: boolean; text: string; games: string };
export type BoardLocation = {
  slug: string;
  name: string;
  effect: string;
  share: string;
  href: string;
  /** segnalino NEW: luogo nuovo o cambiato di recente */
  news?: { label: string; tip: string };
  legs: BoardLeg[];
  cards: { slug: string; name: string; href: string; wr: string; games: string }[];
};
export type PickLeg = { slug: string; name: string; short: string; src?: string; thumb?: string };
type Labels = { pick: string; pickAll: string; pickHint: string; noLeg: string; search: string; none: string; better: string; worse: string; cards: string; showAll: string };

/** Quanti luoghi prima di «Mostra tutti». */
const FIRST = 18;

export function LocationBoard({ locations, legendaries, labels }: { locations: BoardLocation[]; legendaries: PickLeg[]; labels: Labels }) {
  const [leg, setLeg] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const found = locations.filter((l) => !needle || l.name.toLowerCase().includes(needle) || l.effect.toLowerCase().includes(needle));
    if (!leg) return found;
    const of = (l: BoardLocation) => l.legs.find((x) => x.slug === leg);
    const score = (l: BoardLocation) => of(l)?.delta ?? -1000;
    return found.filter(of).sort((a, b) => score(b) - score(a) || (of(b)?.n ?? 0) - (of(a)?.n ?? 0));
  }, [locations, leg, q]);
  const shown = open || q || leg ? list : list.slice(0, FIRST);

  return (
    <div>
      <div className={`an-picks lc-picks ${leg ? "has-pick" : ""}`} role="group" aria-label={labels.pick}>
        {legendaries.map((l) => (
          <button key={l.slug} type="button" className="an-pick" aria-pressed={leg === l.slug} aria-label={l.name} onClick={() => setLeg(leg === l.slug ? "" : l.slug)}>
            <span className="an-pick-art">
              <CardArt src={l.src} thumb={l.thumb} name={l.name} width={78} />
            </span>
            <span className="an-pick-name" aria-hidden="true">
              {l.short}
            </span>
          </button>
        ))}
      </div>
      <p className="sez-note mt-1">{labels.pickHint}</p>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        {leg ? (
          <button type="button" className="btn btn-ghost" onClick={() => setLeg("")}>
            {labels.pickAll}
          </button>
        ) : null}
        <label className="flex min-w-0 flex-1 basis-48 flex-col gap-1 sm:max-w-xs">
          <span className="sez-note">{labels.search}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" className="lc-field w-full" />
        </label>
      </div>
      {shown.length ? (
        <ul className="lc-grid">
          {shown.map((l) => (
            <li key={l.slug} className="sez-panel lc-card">
              {l.news ? <NewMark {...l.news} /> : null}
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-lg font-semibold text-chalk">
                  <Link href={l.href} prefetch={false} className="hover:text-mint">
                    {l.name}
                  </Link>
                </h2>
                <span className="sez-note shrink-0">{l.share}</span>
              </div>
              <p className="text-sm text-pale">{l.effect}</p>
              {leg ? <Legs rows={l.legs.filter((x) => x.slug === leg)} /> : <Split l={l} labels={labels} />}
              {l.cards.length ? (
                <div>
                  <p className="sez-note">{labels.cards}</p>
                  <ul className="mt-1 grid gap-0.5">
                    {l.cards.map((c) => (
                      <li key={c.slug} className="flex items-baseline justify-between gap-3 text-sm">
                        <Link href={c.href} prefetch={false} className="truncate text-chalk hover:text-mint">
                          {c.name}
                        </Link>
                        <span className="shrink-0">
                          <span className="sez-num">{c.wr}</span> <span className="sez-note">{c.games}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="sez-note mt-5">{leg && !q ? labels.noLeg.replace("{leg}", legendaries.find((x) => x.slug === leg)?.name ?? "") : labels.none}</p>
      )}
      {shown.length < list.length ? (
        <button type="button" className="btn btn-ghost mt-5" onClick={() => setOpen(true)}>
          {labels.showAll}
        </button>
      ) : null}
    </div>
  );
}

function Split({ l, labels }: { l: BoardLocation; labels: Labels }) {
  const sorted = l.legs.filter((x): x is BoardLeg & { delta: number } => x.delta !== null).sort((a, b) => b.delta - a.delta);
  const up = sorted.filter((x) => x.delta > 0).slice(0, 2);
  const down = sorted.filter((x) => x.delta < 0).slice(-2).reverse();
  return (
    <>
      {up.length ? (
        <div>
          <p className="sez-note">{labels.better}</p>
          <Legs rows={up} />
        </div>
      ) : null}
      {down.length ? (
        <div>
          <p className="sez-note">{labels.worse}</p>
          <Legs rows={down} />
        </div>
      ) : null}
    </>
  );
}

function Legs({ rows }: { rows: BoardLeg[] }) {
  return (
    <ul className="mt-1 grid gap-1.5">
      {rows.map((x) => (
        <li key={x.slug} className="flex items-center gap-2.5">
          <span className="lc-face">
            {x.art ? (
              // eslint-disable-next-line @next/next/no-img-element -- ritaglio tondo dell'arte, WebP piccolo
              <img src={x.art} alt="" loading="lazy" decoding="async" />
            ) : null}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate font-display font-semibold text-chalk">{x.name}</span>
            <span className="sez-note">
              {x.text} · {x.games}
            </span>
          </span>
          {x.delta !== null ? (
            <span className={`sez-num shrink-0 ${!x.sure ? "lc-unsure" : x.delta > 0 ? "sez-up" : "sez-down"}`}>
              {x.delta > 0 ? "+" : x.delta < 0 ? "−" : ""}
              {Math.abs(x.delta)}
            </span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
