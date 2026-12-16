"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { BuilderLabels } from "@/components/DeckBuilder";
import type { BuilderPrice } from "@/app/api/builder/meta/route";
import type { LegendaryStats } from "@/lib/community/builderMeta";
import { trackEvent } from "@/lib/analytics";
import { deckDiff, deckSlugs, deckSummary, isChanged, type Draft, type ViewCard } from "@/lib/builderTools";
import type { BuilderUiLabels } from "@/lib/builderUiLabels";
import { decodeOmCode } from "@/lib/deckcode";
import { deckCardImagePath } from "@/lib/deckLink";
import { RULES, type DeckState } from "@/lib/deckrules";
import { supabaseBrowser } from "@/lib/supabase/client";
import { CardFace, Modal, ShareField, fill } from "./parts";
import s from "./builder.module.css";

type Common = { ui: BuilderUiLabels; labels: BuilderLabels; locale: string; onClose: () => void; toast: ReactNode };
type CardOf = (slug: string) => ViewCard | undefined;

export const letter = (i: number) => String.fromCharCode(65 + i);

/* ---------- Condividi: immagine, link, codice del gioco, lista ---------- */
export function ShareDialog({
  ui,
  labels,
  onClose,
  toast,
  say,
  name,
  code,
  imageData,
  link,
  gameCode,
  gameNote,
  textList,
  placement,
}: Common & {
  say: (text: string) => void;
  name: string;
  /** codice corto del mazzo (deckLink.ts); null con carte aggiunte a mano: niente immagine */
  code: string | null;
  imageData: string;
  link: string;
  gameCode: string | null;
  gameNote?: string;
  textList: string;
  placement: string;
}) {
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  const png = code ? deckCardImagePath(code, name, "png", imageData) : "";
  const copyImage = async () => {
    say(ui.imagePreparing);
    try {
      // la promessa va data subito a ClipboardItem: Safari rifiuta la scrittura dopo un'attesa
      const blob = fetch(png).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.blob();
      });
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      say(ui.imageCopied);
      trackEvent("deck_share", { method: "image", placement });
    } catch {
      say(ui.imageFailed);
    }
  };
  const nativeShare = async () => {
    try {
      await navigator.share({ title: name || "OriginsMeta", url: link });
      trackEvent("deck_share", { method: "native", placement });
    } catch {
      /* condivisione annullata */
    }
  };
  return (
    <Modal title={labels.shareTitle} close={labels.close} onClose={onClose} toast={toast}>
      {code ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- disegnata dal server, già della misura giusta */}
          <img className={s.shareImage} src={deckCardImagePath(code, name, "jpg", imageData)} alt={ui.imageAlt} width={1200} height={630} />
          <p className={s.small}>{ui.imageNote}</p>
        </>
      ) : (
        <p className={s.small}>{ui.imageMissing}</p>
      )}
      <ShareField
        id="share-link"
        label={labels.shareLink}
        value={link}
        copy={labels.copyLink}
        copied={labels.copied}
        primary
        onCopied={() => {
          say(ui.linkCopied);
          trackEvent("deck_share", { method: "link", placement });
        }}
      />
      <div className={s.buttons}>
        {code ? (
          <>
            <button type="button" className="btn btn-ghost" onClick={copyImage}>
              {ui.copyImage}
            </button>
            <a className="btn btn-ghost" href={deckCardImagePath(code, name, "big", imageData)} download onClick={() => trackEvent("deck_share", { method: "image_download", placement })}>
              {ui.download}
            </a>
          </>
        ) : null}
        {canShare ? (
          <button type="button" className="btn btn-ghost" onClick={nativeShare}>
            {labels.shareNative}
          </button>
        ) : null}
      </div>
      <ShareField id="share-game" label={labels.shareGame} value={gameCode} copy={labels.copyGame} copied={labels.copied} note={gameNote} onCopied={() => trackEvent("game_code_copy", { placement })} />
      <ShareField id="share-text" label={labels.shareText} value={textList} copy={labels.copyText} copied={labels.copied} multiline onCopied={() => trackEvent("deck_share", { method: "text", placement })} />
    </Modal>
  );
}

/* ---------- Confronta: due mazzi, che cosa hanno di diverso ---------- */
export function CompareDialog({
  ui,
  labels,
  locale,
  onClose,
  toast,
  decks,
  first,
  cardOf,
  linkCode,
  stats,
  onDuplicate,
}: Common & {
  decks: DeckState[];
  first: number;
  cardOf: CardOf;
  linkCode: (d: DeckState) => string | null;
  /** può chiedere quota e win rate (con l'accesso) */
  stats: boolean;
  /** copia un mazzo in un'altra casella; assente con un mazzo solo */
  onDuplicate?: (from: number, to: number) => void;
}) {
  const [a, setA] = useState(first);
  const [b, setB] = useState(() => {
    const full = decks.findIndex((d, i) => i !== first && deckSlugs(d).length > 0);
    return full >= 0 ? full : (first + 1) % decks.length;
  });
  const A = decks[a];
  const B = decks[b];
  const diff = deckDiff(A, B);
  const sa = deckSummary(A, cardOf);
  const sb = deckSummary(B, cardOf);
  const max = Math.max(1, ...sa.curve, ...sb.curve);
  const avg = (n: number) => new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
  const changed = (d: DeckState) => deckSlugs(d).filter((x) => {
    const c = cardOf(x);
    return c && (isChanged(c) || c.next);
  }).length;
  const codes = [A, B].map((d) => (d.legendary && d.cards.length === RULES.distinctCards ? linkCode(d) : null));
  const ask = stats && codes.some(Boolean) ? codes.map((c) => c ?? "").join(",") : "";
  const [rates, setRates] = useState<{ ask: string; lists: (number | null)[] } | null>(null);
  useEffect(() => {
    if (!ask) return;
    let alive = true;
    fetch(`/api/builder/stats?d=${ask}`)
      .then((r) => (r.ok ? (r.json() as Promise<LegendaryStats>) : null))
      .then((r) => {
        if (alive && r) setRates({ ask, lists: r.lists });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [ask]);
  const rate = rates && rates.ask === ask ? rates.lists : [];
  const pct = (n: number | null | undefined) => (typeof n === "number" ? new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(n / 100) : "–");
  const sorted = (list: string[]) =>
    list
      .map(cardOf)
      .filter((c): c is ViewCard => Boolean(c))
      .sort((x, y) => Number(y.legendary) - Number(x.legendary) || (x.mana ?? 99) - (y.mana ?? 99) || x.name.localeCompare(y.name));
  const group = (title: string, list: string[]) => (
    <section>
      <h3>
        {title} <span>{list.length}</span>
      </h3>
      {list.length ? (
        <ul className={s.mini}>
          {sorted(list).map((c) => (
            <li key={c.slug} className={s.card} data-peek={c.slug}>
              <CardFace card={c} ui={ui} sizes="90px" />
              <span className="sr-only">{c.name}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className={s.small}>{ui.none}</p>
      )}
    </section>
  );
  const row = (label: string, x: string | number, y: string | number) => (
    <tr>
      <th scope="row">{label}</th>
      <td>{x}</td>
      <td>{y}</td>
    </tr>
  );
  const pick = (value: number, set: (i: number) => void, other: number) => (
    <select value={value} onChange={(e) => set(Number(e.target.value))} aria-label={labels.deckLabel}>
      {decks.map((d, i) => (
        <option key={i} value={i} disabled={i === other}>
          {letter(i)}: {d.name.trim() || (d.legendary && cardOf(d.legendary)?.name) || ui.untitled}
        </option>
      ))}
    </select>
  );
  return (
    <Modal title={ui.compareTitle} close={labels.close} onClose={onClose} toast={toast} wide>
      <div className={s.pick}>
        <span className={s.keyA} aria-hidden="true" />
        {pick(a, setA, b)}
        <span className={s.keyB} aria-hidden="true" />
        {pick(b, setB, a)}
      </div>
      <div className={s.compare}>
        {group(fill(ui.onlyIn, { x: letter(a) }), diff.onlyA)}
        {group(labels.shared, diff.common)}
        {group(fill(ui.onlyIn, { x: letter(b) }), diff.onlyB)}
      </div>
      <div className={s.twin} aria-hidden="true">
        {sa.curve.map((n, i) => (
          <div key={i}>
            <span>
              <i className={s.keyA} style={{ height: `${(n / max) * 100}%` }} />
              <i className={s.keyB} style={{ height: `${(sb.curve[i] / max) * 100}%` }} />
            </span>
            {i === sa.curve.length - 1 ? `${i}+` : i}
          </div>
        ))}
      </div>
      <table className={s.table}>
        <thead>
          <tr>
            <td />
            <th scope="col">{letter(a)}</th>
            <th scope="col">{letter(b)}</th>
          </tr>
        </thead>
        <tbody>
          {row(ui.average, avg(sa.average), avg(sb.average))}
          {row(ui.unitsSpells, fill(ui.unitsSpellsValue, { u: sa.units, s: sa.spells }), fill(ui.unitsSpellsValue, { u: sb.units, s: sb.spells }))}
          {row(ui.low, sa.low, sb.low)}
          {changed(A) + changed(B) ? row(ui.changing, changed(A), changed(B)) : null}
          {rate.some((r) => typeof r === "number") ? row(ui.listWinRate, pct(rate[0]), pct(rate[1])) : null}
        </tbody>
      </table>
      {onDuplicate ? (
        <div className={s.buttons}>
          <button type="button" className="btn btn-ghost" disabled={!deckSlugs(A).length} onClick={() => onDuplicate(a, b)}>
            {fill(ui.duplicate, { a: letter(a), b: letter(b) })}
          </button>
        </div>
      ) : null}
    </Modal>
  );
}

/* ---------- Bozze: nel browser e, con l'accesso, i mazzi privati del profilo ---------- */
type ProfileDeck = { id: string; name: string; code_om: string | null; updated_at: string };

export function DraftsDialog({
  ui,
  labels,
  locale,
  onClose,
  toast,
  drafts,
  cardOf,
  slot,
  canKeep,
  loggedIn,
  onKeep,
  onOpen,
  onDelete,
}: Common & {
  drafts: Draft[];
  cardOf: CardOf;
  /** la casella in cui si apre una bozza; null con un mazzo solo */
  slot: string | null;
  canKeep: boolean;
  loggedIn: boolean;
  onKeep: () => void;
  /** `draftId`: mazzo privato del profilo, così "Salva privato" aggiorna quello */
  onOpen: (deck: DeckState, draftId?: string) => void;
  onDelete: (code: string) => void;
}) {
  const [mine, setMine] = useState<ProfileDeck[]>([]);
  useEffect(() => {
    const sb = loggedIn ? supabaseBrowser() : null;
    if (!sb) return;
    let alive = true;
    void (async () => {
      const { data: session } = await sb.auth.getSession();
      const owner = session.session?.user.id;
      if (!owner) return;
      const { data } = await sb.from("community_decks").select("id, name, code_om, updated_at").eq("owner", owner).eq("status", "draft").order("updated_at", { ascending: false }).limit(50);
      if (alive && data) setMine(data as ProfileDeck[]);
    })();
    return () => {
      alive = false;
    };
  }, [loggedIn]);

  const line = (key: string, deck: DeckState, when: string | number, actions: ReactNode) => {
    const leg = deck.legendary ? cardOf(deck.legendary) : undefined;
    const avg = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(deckSummary(deck, cardOf).average);
    const copies = (deck.legendary ? 1 : 0) + deck.cards.length * RULES.copiesPerCard;
    return (
      <li key={key}>
        {leg?.art ? (
          // eslint-disable-next-line @next/next/no-img-element -- miniatura già pronta
          <img src={leg.art} alt="" width={56} height={44} loading="lazy" />
        ) : (
          <span />
        )}
        <div>
          <b>{deck.name.trim() || ui.untitled}</b>
          <small>
            {leg?.name ?? ui.noLegendary}, {copies}/{RULES.deckSize}, {ui.average.toLocaleLowerCase(locale)} {avg}, {new Intl.DateTimeFormat(locale, { day: "numeric", month: "short" }).format(new Date(when))}
          </small>
        </div>
        <span className={s.lineActions}>{actions}</span>
      </li>
    );
  };
  const openLabel = slot ? fill(ui.draftOpen, { x: slot }) : ui.draftOpenOne;
  return (
    <Modal title={ui.drafts} close={labels.close} onClose={onClose} toast={toast}>
      <p className={s.small}>{ui.draftsNote}</p>
      <div className={s.buttons}>
        <button type="button" className="btn btn-ghost" disabled={!canKeep} onClick={onKeep}>
          {ui.draftKeep}
        </button>
      </div>
      {drafts.length ? (
        <ul className={s.lines}>
          {drafts.map((d) => {
            const deck = decodeOmCode(d.code);
            return deck
              ? line(
                  d.code,
                  deck,
                  d.at,
                  <>
                    <button type="button" className={s.pill} onClick={() => onOpen(deck)}>
                      {openLabel}
                    </button>
                    <button type="button" className={s.quiet} onClick={() => onDelete(d.code)} aria-label={`${ui.draftDelete}: ${deck.name.trim() || ui.untitled}`}>
                      {ui.draftDelete}
                    </button>
                  </>,
                )
              : null;
          })}
        </ul>
      ) : (
        <p className={s.small}>{ui.draftsEmpty}</p>
      )}
      {mine.length ? (
        <>
          <h3 className={s.sub}>{ui.draftsProfile}</h3>
          <ul className={s.lines}>
            {mine.map((d) => {
              const deck = d.code_om ? decodeOmCode(d.code_om) : null;
              return deck
                ? line(
                    d.id,
                    { ...deck, name: d.name },
                    d.updated_at,
                    <button type="button" className={s.pill} onClick={() => onOpen({ ...deck, name: d.name }, d.id)}>
                      {openLabel}
                    </button>,
                  )
                : null;
            })}
          </ul>
        </>
      ) : null}
    </Modal>
  );
}

/* ---------- Mercato: le versioni da collezione delle carte del mazzo ---------- */
export function MarketDialog({ ui, labels, locale, onClose, toast, cards, money }: Common & { cards: { card: ViewCard; price: BuilderPrice }[]; money: (usdCents: number) => string }) {
  return (
    <Modal title={ui.marketTitle} close={labels.close} onClose={onClose} toast={toast}>
      <p className={s.small}>{ui.marketNote}</p>
      <table className={s.table}>
        <thead>
          <tr>
            <th scope="col">{ui.marketCard}</th>
            <th scope="col">{ui.marketVersion}</th>
            <th scope="col">{ui.marketFrom}</th>
            <td />
          </tr>
        </thead>
        <tbody>
          {[...cards]
            .sort((x, y) => x.price.p - y.price.p)
            .map(({ card, price }) => (
              <tr key={card.slug}>
                <th scope="row">{card.name}</th>
                <td>{price.v}</td>
                <td>{money(price.p)}</td>
                <td>
                  <a className="link-mint" href={`/${locale}/market/${price.s}`} aria-label={`${ui.marketOpen}: ${card.name}`}>
                    {ui.marketOpen}
                  </a>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </Modal>
  );
}
