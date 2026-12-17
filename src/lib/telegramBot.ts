import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Il bot Telegram degli annunci del Mercato (17/12/2026), solo lato server. Una variabile su Vercel: TELEGRAM_BOT_TOKEN, che dà
 * @BotFather (segreto: mai nel codice né nei log, sta nell'indirizzo di ogni chiamata). Senza, il bot è spento.
 */
export function telegramToken(): string | null {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim() ?? "";
  return /^\d{5,15}:[A-Za-z0-9_-]{30,60}$/.test(token) ? token : null;
}

/** La parola che Telegram rimanda a ogni aggiornamento: ricavata dal token, così non c'è una seconda chiave da incollare. */
export const telegramSecret = (token: string): string => createHash("sha256").update(`originsmeta-telegram-webhook:${token}`).digest("hex");

export function telegramSecretOk(token: string, header: string | null): boolean {
  const want = Buffer.from(telegramSecret(token));
  const got = Buffer.from(header ?? "");
  return want.length === got.length && timingSafeEqual(want, got);
}

/** `gone`: la chat non c'è più o il bot non può scriverci. `movedTo`: il gruppo è diventato un supergruppo, con un altro numero. */
export type TelegramResult<T = unknown> = { ok: boolean; status: number; result: T | null; gone: boolean; movedTo: string | null };

/** Una chiamata all'API di Telegram; a un 429 aspetta quanto chiede (al massimo 5 secondi) e riprova due volte. Non lancia mai. */
export async function telegramCall<T = unknown>(token: string, method: string, body: unknown): Promise<TelegramResult<T>> {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; result?: T; description?: string; parameters?: { retry_after?: number; migrate_to_chat_id?: number } } | null;
      if (res.ok && json?.ok) return { ok: true, status: res.status, result: json.result ?? null, gone: false, movedTo: null };
      const wait = json?.parameters?.retry_after ?? 99;
      if (res.status === 429 && i < 2 && wait <= 5) {
        await new Promise((r) => setTimeout(r, wait * 1000 + 100));
        continue;
      }
      console.error("[telegram-bot]", method, res.status, json?.description ?? "");
      const why = json?.description ?? "";
      const moved = json?.parameters?.migrate_to_chat_id;
      return { ok: false, status: res.status, result: null, gone: res.status === 403 || /chat not found|thread not found|TOPIC_(CLOSED|DELETED)|not enough rights|CHAT_WRITE_FORBIDDEN/i.test(why), movedTo: moved ? String(moved) : null };
    } catch (error) {
      // il messaggio di fetch può contenere l'indirizzo, e con lui il token
      console.error("[telegram-bot]", method, error instanceof Error ? error.name : "errore");
      return { ok: false, status: 0, result: null, gone: false, movedTo: null };
    }
  }
}

let known: { token: string; name: string } | null = null;

/** Il nome utente del bot, senza @ (lo dice Telegram: nessuna variabile in più). */
export async function telegramName(token: string): Promise<string | null> {
  if (known?.token === token) return known.name;
  const r = await telegramCall<{ username?: string }>(token, "getMe", {});
  const name = r.result?.username ?? "";
  if (!/^\w{3,40}$/.test(name)) return null;
  known = { token, name };
  return name;
}
