import { createPublicKey, verify } from "node:crypto";

/**
 * Il bot Discord del sito (17/12/2026), solo lato server: firma dei comandi in arrivo e chiamate all'API. Tre variabili su Vercel,
 * dal portale discord.com/developers: DISCORD_APP_ID e DISCORD_PUBLIC_KEY (General Information), DISCORD_BOT_TOKEN (Bot, segreto:
 * mai nel codice). Senza, il bot è spento e il resto del sito non cambia.
 */
export function botConfig(): { appId: string; publicKey: string; token: string } | null {
  const appId = process.env.DISCORD_APP_ID?.trim() ?? "";
  const publicKey = process.env.DISCORD_PUBLIC_KEY?.trim() ?? "";
  const token = process.env.DISCORD_BOT_TOKEN?.trim() ?? "";
  return /^\d{5,25}$/.test(appId) && /^[0-9a-f]{64}$/i.test(publicKey) && token.length > 40 ? { appId, publicKey, token } : null;
}

/** Firma Ed25519 di Discord su data + corpo. Discord manda apposta richieste con la firma sbagliata e vuole un 401. */
export function signatureOk(publicKey: string, signature: string | null, timestamp: string | null, body: string, now = Date.now()): boolean {
  if (!signature || !timestamp || !/^[0-9a-f]{128}$/i.test(signature) || !/^\d{1,12}$/.test(timestamp)) return false;
  // una richiesta vera ripetuta più tardi non vale
  if (Math.abs(now / 1000 - Number(timestamp)) > 300) return false;
  try {
    const key = createPublicKey({ key: Buffer.concat([Buffer.from("302a300506032b6570032100", "hex"), Buffer.from(publicKey, "hex")]), format: "der", type: "spki" });
    return verify(null, Buffer.from(timestamp + body), key, Buffer.from(signature, "hex"));
  } catch {
    return false;
  }
}

export type BotResult = { ok: boolean; status: number; code: number | null };

/** Una chiamata all'API di Discord; a un 429 aspetta quanto chiede (al massimo 5 secondi) e riprova due volte. Non lancia mai. */
export async function botCall(token: string, method: "POST" | "PUT", path: string, body: unknown): Promise<BotResult> {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(`https://discord.com/api/v10${path}`, {
        method,
        headers: { authorization: `Bot ${token}`, "content-type": "application/json", "user-agent": "DiscordBot (https://originsmeta.com, 1.0)" },
        body: JSON.stringify(body),
        cache: "no-store",
        signal: AbortSignal.timeout(8_000),
      });
      const json = (await res.json().catch(() => null)) as { retry_after?: number; code?: number; message?: string } | null;
      if (res.ok) return { ok: true, status: res.status, code: null };
      const wait = json?.retry_after ?? 99;
      if (res.status === 429 && i < 2 && wait <= 5) {
        await new Promise((r) => setTimeout(r, wait * 1000 + 100));
        continue;
      }
      console.error("[discord-bot]", method, path.replace(/\d{5,}/g, "…"), res.status, json?.code ?? "", json?.message ?? "");
      return { ok: false, status: res.status, code: json?.code ?? null };
    } catch (error) {
      console.error("[discord-bot]", error instanceof Error ? error.message : error);
      return { ok: false, status: 0, code: null };
    }
  }
}
