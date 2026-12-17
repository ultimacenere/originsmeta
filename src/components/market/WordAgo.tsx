import { ReadAgo } from "./ReadAgo";

/** "trovata 5 ore fa": il testo con l'ora al posto di {when}. Con `hideWord` la parola resta per i lettori di schermo. */
export function WordAgo({ text, hideWord = false, ...ago }: { text: string; hideWord?: boolean; iso: string; locale: string; utcLabel: string }) {
  const [before, after = ""] = text.split("{when}");
  return (
    <>
      {hideWord ? <span className="mkt-when-word">{before}</span> : before}
      <ReadAgo {...ago} plain />
      {hideWord ? <span className="mkt-when-word">{after}</span> : after}
    </>
  );
}
