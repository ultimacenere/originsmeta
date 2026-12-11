"use client";

import { useMemo, useState } from "react";
import Link from "@/components/IntentLink";

/*
  Il tabellone dei luoghi di /analytics/locations (11/12/2026): una scheda per luogo con le Leggendarie che lì vanno meglio e
  peggio del loro solito e le carte che vincono. Scelta una Leggendaria, i luoghi si ordinano da quello dove rende di più.
*/

export type BoardLeg = { slug: string; name: string; art: string | null; delta: number; sure: boolean; text: string; games: string };
export type BoardLocation = {
  slug: string;
  name: string;
  effect: string;
  share: string;
  href: string;
  legs: BoardLeg[];
  cards: { slug: string; name: string; href: string; wr: string; games: string }[];
};
type Labels = { pick: string; pickAll: string; pickHint: string; search: string; none: string; better: string; worse: string; cards: string; fewGames: string; showAll: string };

/** Quanti luoghi prima di «Mostra tutti». */
const FIRST = 18;

export function LocationBoard({ locations, legendaries, labels }: { locations: BoardLocation[]; legendaries: { slug: string; name: string }[]; labels: Labels }) {
  const [leg, setLeg] = useState("");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const found = locations.filter((l) => !needle || l.name.toLowerCase().includes(needle) || l.effect.toLowerCase().includes(needle));
    if (!leg) return found;
    const d = (l: BoardLocation) => l.legs.find((x) => x.slug === leg)?.delta;
    return found.filter((l) => d(l) !== undefined).sort((a, b) => (d(b) ?? 0) - (d(a) ?? 0));
  }, [locations, leg, q]);
  const shown = open || q || leg ? list : list.slice(0, FIRST);

  return (
    <div>
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-0 flex-col gap-1">
          <span className="sez-note">{labels.pick}</span>
          <select value={leg} onChange={(e) => setLeg(e.target.value)} className="lc-field">
            <option value="">{labels.pickAll}</option>
            {legendaries.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-0 flex-1 basis-48 flex-col gap-1 sm:max-w-xs">
          <span className="sez-note">{labels.search}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" className="lc-field w-full" />
        </label>
      </div>
      <p className="sez-note mt-2">{labels.pickHint}</p>

      {shown.length ? (
        <ul className="lc-grid">
          {shown.map((l) => (
            <li key={l.slug} className="sez-panel lc-card">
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
        <p className="sez-note mt-5">{labels.none}</p>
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
  const sorted = [...l.legs].sort((a, b) => b.delta - a.delta);
  const up = sorted.filter((x) => x.delta > 0).slice(0, 2);
  const down = sorted.filter((x) => x.delta < 0).slice(-2).reverse();
  if (!up.length && !down.length) return <p className="sez-note">{labels.fewGames}</p>;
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
          <span className={`sez-num shrink-0 ${!x.sure ? "lc-unsure" : x.delta > 0 ? "sez-up" : "sez-down"}`}>
            {x.delta > 0 ? "+" : x.delta < 0 ? "−" : ""}
            {Math.abs(x.delta)}
          </span>
        </li>
      ))}
    </ul>
  );
}
