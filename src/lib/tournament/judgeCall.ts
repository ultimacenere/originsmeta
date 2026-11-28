import type { Locale } from "@/lib/i18n";

/**
 * Chiamata dell'arbitro dalla stanza della partita (28/11/2026, Pierluigi durante l'Harvest Bowl: «riusciamo ad
 * aggiungere un tasto per chiamare i giudici?»). Uno dei due giocatori chiama, con una nota facoltativa; la chiamata va in
 * cima alla coda «Da sistemare» della gestione, dove organizzatore, arbitri e admin la segnano come gestita. SQL nel
 * blocco CHIAMATA DELL'ARBITRO di schema.sql (judge_call, judge_call_close, match_judge_call, tournament_judge_calls_open).
 */

/** Una chiamata aperta non si ripete prima di tanti minuti (uguale all'intervallo di judge_call). */
export const JUDGE_CALL_REPEAT_MINUTES = 3;
/** Lunghezza massima della nota (uguale al vincolo della tabella e al left(…, 200) di judge_call). */
export const JUDGE_NOTE_MAX = 200;
export const JUDGE_RPC_ERRORS = ["judge_call_recent"] as const;

export type JudgeCall = { calledAt: string; note: string | null; handledAt: string | null; caller: string | null };
export type OpenJudgeCall = { matchId: string; calledAt: string; note: string | null; caller: string | null };

/** Nota pulita come la pulisce il database: spazi compressi, fino a 200 caratteri, vuota = null. */
export function cleanJudgeNote(raw: unknown): string | null {
  const s = String(raw ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, JUDGE_NOTE_MAX);
  return s || null;
}

/** Millisecondi che mancano prima di poter richiamare (0 = si può). Una chiamata gestita si può ripetere subito. */
export function judgeCallWait(call: Pick<JudgeCall, "calledAt" | "handledAt"> | null, now: number): number {
  if (!call || call.handledAt) return 0;
  const at = Date.parse(call.calledAt);
  if (Number.isNaN(at)) return 0;
  return Math.max(0, at + JUDGE_CALL_REPEAT_MINUTES * 60_000 - now);
}

export type JudgeCallLabels = {
  title: string;
  hint: string;
  noteLabel: string;
  notePlaceholder: string;
  button: string;
  again: string;
  called: string;
  handled: string;
  waitAgain: string;
  staffOpen: string;
  staffNone: string;
  close: string;
  queue: string;
  by: string;
  recent: string;
};

const it: JudgeCallLabels = {
  title: "Serve un arbitro?",
  hint: "Gli arbitri del torneo vedono la chiamata nella pagina di gestione e aprono questa stanza.",
  noteLabel: "Motivo (facoltativo)",
  notePlaceholder: "Es. l'avversario non risponde, risultato sbagliato",
  button: "Chiama un arbitro",
  again: "Chiama di nuovo",
  called: "Arbitro chiamato alle {time}",
  handled: "Un arbitro ha preso in carico la chiamata delle {time}.",
  waitAgain: "Puoi richiamare fra {n} min.",
  staffOpen: "Un giocatore ha chiamato un arbitro alle {time}",
  staffNone: "Nessuna chiamata dell'arbitro aperta. I giocatori di questa partita hanno qui il tasto «Chiama un arbitro».",
  close: "Segna come gestita",
  queue: "Arbitro chiamato",
  by: "da {name}",
  recent: "Hai già chiamato un arbitro da poco: aspetta qualche minuto.",
};

const en: JudgeCallLabels = {
  title: "Need a judge?",
  hint: "The tournament judges see the call on the management page and open this room.",
  noteLabel: "Reason (optional)",
  notePlaceholder: "E.g. opponent not answering, wrong result",
  button: "Call a judge",
  again: "Call again",
  called: "Judge called at {time}",
  handled: "A judge has taken the call from {time}.",
  waitAgain: "You can call again in {n} min.",
  staffOpen: "A player called a judge at {time}",
  staffNone: "No open judge call. The players of this match have the “Call a judge” button here.",
  close: "Mark as handled",
  queue: "Judge called",
  by: "by {name}",
  recent: "You called a judge a moment ago: wait a few minutes.",
};

const es: JudgeCallLabels = {
  title: "¿Necesitas un árbitro?",
  hint: "Los árbitros del torneo ven la llamada en la página de gestión y abren esta sala.",
  noteLabel: "Motivo (opcional)",
  notePlaceholder: "P. ej. el rival no responde, resultado incorrecto",
  button: "Llamar a un árbitro",
  again: "Llamar de nuevo",
  called: "Árbitro llamado a las {time}",
  handled: "Un árbitro ha atendido la llamada de las {time}.",
  waitAgain: "Puedes volver a llamar en {n} min.",
  staffOpen: "Un jugador ha llamado a un árbitro a las {time}",
  staffNone: "Ninguna llamada al árbitro abierta. Los jugadores de esta partida tienen aquí el botón «Llamar a un árbitro».",
  close: "Marcar como atendida",
  queue: "Árbitro llamado",
  by: "por {name}",
  recent: "Ya has llamado a un árbitro hace poco: espera unos minutos.",
};

const fr: JudgeCallLabels = {
  title: "Besoin d'un arbitre ?",
  hint: "Les arbitres du tournoi voient l'appel sur la page de gestion et ouvrent cette salle.",
  noteLabel: "Motif (facultatif)",
  notePlaceholder: "Ex. l'adversaire ne répond pas, résultat erroné",
  button: "Appeler un arbitre",
  again: "Appeler de nouveau",
  called: "Arbitre appelé à {time}",
  handled: "Un arbitre a pris en charge l'appel de {time}.",
  waitAgain: "Vous pourrez rappeler dans {n} min.",
  staffOpen: "Un joueur a appelé un arbitre à {time}",
  staffNone: "Aucun appel à l'arbitre ouvert. Les joueurs de ce match ont ici le bouton « Appeler un arbitre ».",
  close: "Marquer comme traité",
  queue: "Arbitre appelé",
  by: "par {name}",
  recent: "Vous avez appelé un arbitre il y a peu : attendez quelques minutes.",
};

const pt: JudgeCallLabels = {
  title: "Precisa de um juiz?",
  hint: "Os juízes do torneio veem o chamado na página de gestão e abrem esta sala.",
  noteLabel: "Motivo (opcional)",
  notePlaceholder: "Ex.: o adversário não responde, resultado errado",
  button: "Chamar um juiz",
  again: "Chamar de novo",
  called: "Juiz chamado às {time}",
  handled: "Um juiz atendeu o chamado das {time}.",
  waitAgain: "Você pode chamar de novo em {n} min.",
  staffOpen: "Um jogador chamou um juiz às {time}",
  staffNone: "Nenhum chamado de juiz aberto. Os jogadores desta partida têm aqui o botão “Chamar um juiz”.",
  close: "Marcar como atendido",
  queue: "Juiz chamado",
  by: "por {name}",
  recent: "Você chamou um juiz há pouco: espere alguns minutos.",
};

const de: JudgeCallLabels = {
  title: "Brauchst du einen Schiedsrichter?",
  hint: "Die Schiedsrichter des Turniers sehen den Ruf auf der Verwaltungsseite und öffnen diesen Raum.",
  noteLabel: "Grund (optional)",
  notePlaceholder: "Z. B. Gegner antwortet nicht, falsches Ergebnis",
  button: "Schiedsrichter rufen",
  again: "Erneut rufen",
  called: "Schiedsrichter gerufen um {time}",
  handled: "Ein Schiedsrichter hat den Ruf von {time} übernommen.",
  waitAgain: "Du kannst in {n} Min. erneut rufen.",
  staffOpen: "Ein Spieler hat um {time} einen Schiedsrichter gerufen",
  staffNone: "Kein offener Schiedsrichter-Ruf. Die Spieler dieses Matches haben hier den Button „Schiedsrichter rufen“.",
  close: "Als erledigt markieren",
  queue: "Schiedsrichter gerufen",
  by: "von {name}",
  recent: "Du hast gerade erst einen Schiedsrichter gerufen: Warte ein paar Minuten.",
};

const ru: JudgeCallLabels = {
  title: "Нужен судья?",
  hint: "Судьи турнира видят вызов на странице управления и открывают эту комнату.",
  noteLabel: "Причина (необязательно)",
  notePlaceholder: "Например, соперник не отвечает, неверный результат",
  button: "Вызвать судью",
  again: "Вызвать снова",
  called: "Судья вызван в {time}",
  handled: "Судья принял вызов от {time}.",
  waitAgain: "Повторный вызов через {n} мин.",
  staffOpen: "Игрок вызвал судью в {time}",
  staffNone: "Открытых вызовов судьи нет. У игроков этого матча здесь есть кнопка «Вызвать судью».",
  close: "Отметить как решённый",
  queue: "Вызван судья",
  by: "от {name}",
  recent: "Вы уже вызывали судью совсем недавно: подождите несколько минут.",
};

const zhCn: JudgeCallLabels = {
  title: "需要裁判吗？",
  hint: "赛事裁判会在管理页面看到呼叫，并进入这个房间。",
  noteLabel: "原因（可选）",
  notePlaceholder: "例如：对手没有回应、结果有误",
  button: "呼叫裁判",
  again: "再次呼叫",
  called: "已于 {time} 呼叫裁判",
  handled: "裁判已处理 {time} 的呼叫。",
  waitAgain: "{n} 分钟后可再次呼叫。",
  staffOpen: "有玩家于 {time} 呼叫了裁判",
  staffNone: "没有未处理的裁判呼叫。本场比赛的玩家在这里有“呼叫裁判”按钮。",
  close: "标记为已处理",
  queue: "呼叫裁判",
  by: "来自 {name}",
  recent: "你刚刚呼叫过裁判：请等几分钟。",
};

export const judgeCallLabels: Record<Locale, JudgeCallLabels> = { en, it, es, fr, pt, de, ru, "zh-cn": zhCn };
