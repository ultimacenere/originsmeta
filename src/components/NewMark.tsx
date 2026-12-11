/** Il bollino rosa «NUOVO» nell'angolo di una scheda (stile di quello dei post-it freschi). Il contenitore è `relative`. */
export function NewMark({ label, tip }: { label: string; tip?: string }) {
  return (
    <span className="new-mark" title={tip}>
      {label}
      {tip ? <span className="sr-only"> ({tip})</span> : null}
    </span>
  );
}
