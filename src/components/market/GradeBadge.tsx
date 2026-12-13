import { gradeName, type GradeLabels } from "@/lib/market/grades";
import "./market.css";

/** Il grado di una copia in una targhetta (14/12/2026 anche nel Tabellone): oro per S ed Enhanced 10, «?» se l'offerta è appena comparsa e non l'abbiamo ancora letta. */
export function GradeBadge({ grade, labels }: { grade: string | null | undefined; labels: GradeLabels }) {
  if (!grade) return null;
  const name = gradeName(grade, labels);
  return (
    <span className={`mkt-grade ${grade === "S" || grade === "10E" ? "is-top" : grade === "?" ? "is-unread" : ""}`} title={name}>
      <span className="sr-only">{name}</span>
      <span aria-hidden="true">{grade}</span>
    </span>
  );
}
