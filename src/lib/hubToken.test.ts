/** Il token con cui l'hub legge i numeri: `node --test src/lib/hubToken.test.ts`. */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac, generateKeyPairSync, sign, type JsonWebKey } from "node:crypto";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { HUB_AUDIENCE, HUB_ISSUER, HUB_SUBJECT, hubAuthorized } from "./hubToken.ts";

const NOW = Date.UTC(2026, 11, 11, 12);
const pair = generateKeyPairSync("rsa", { modulusLength: 2048 });
const other = generateKeyPairSync("rsa", { modulusLength: 2048 });
const jwk = { ...(pair.publicKey.export({ format: "jwk" }) as JsonWebKey), kid: "k1" };
const keys = async () => [jwk];
const b64 = (v: unknown) => Buffer.from(JSON.stringify(v)).toString("base64url");
const good = { iss: HUB_ISSUER, aud: HUB_AUDIENCE, sub: HUB_SUBJECT, iat: NOW / 1000 - 10, nbf: NOW / 1000 - 10, exp: NOW / 1000 + 3600 };

function token(claims: object = {}, head: object = {}, key = pair.privateKey): string {
  const body = `${b64({ alg: "RS256", typ: "JWT", kid: "k1", ...head })}.${b64({ ...good, ...claims })}`;
  return `Bearer ${body}.${sign("RSA-SHA256", Buffer.from(body), key).toString("base64url")}`;
}
const ok = (h: string | null) => hubAuthorized(h, keys, NOW);

test("passa solo l'hub in produzione", async () => {
  assert.equal(await ok(token()), true);
  assert.equal(await ok(token({ aud: ["x", HUB_AUDIENCE] })), true);
  for (const sub of [HUB_SUBJECT.replace(":omnimeta:", ":guildrunmeta:"), HUB_SUBJECT.replace("production", "preview"), `${HUB_SUBJECT}x`, undefined]) assert.equal(await ok(token({ sub })), false, String(sub));
  assert.equal(await ok(token({ iss: "https://oidc.vercel.com/altro-team" })), false);
  assert.equal(await ok(token({ aud: "https://vercel.com/altro-team" })), false);
  assert.equal(await ok(token({ aud: undefined })), false);
});

test("scaduto, non ancora valido o senza scadenza", async () => {
  assert.equal(await ok(token({ exp: NOW / 1000 - 60 })), false);
  assert.equal(await ok(token({ exp: undefined })), false);
  assert.equal(await ok(token({ exp: "9999999999" })), false);
  assert.equal(await ok(token({ nbf: NOW / 1000 + 300 })), false);
});

test("firma di un'altra chiave, chiave sconosciuta, algoritmo cambiato, corpo manomesso", async () => {
  assert.equal(await ok(token({}, {}, other.privateKey)), false);
  assert.equal(await ok(token({}, { kid: "k2" })), false);
  assert.equal(await ok(token({}, { alg: "none" })), false);
  const hs = `${b64({ alg: "HS256", kid: "k1" })}.${b64(good)}`;
  const pem = pair.publicKey.export({ type: "spki", format: "pem" }).toString();
  assert.equal(await ok(`Bearer ${hs}.${createHmac("sha256", pem).update(hs).digest("base64url")}`), false);
  const [h, , s] = token({ sub: "altro" }).split(".");
  assert.equal(await ok(`${h}.${b64(good)}.${s}`), false);
  assert.equal(await ok(`${h}.${b64(good)}.`), false);
});

test("testi qualsiasi, e chiavi che non si leggono", async () => {
  for (const h of [null, "", "Bearer ", "Bearer a.b.c", "Bearer segreto-qualsiasi", token().replace("Bearer ", ""), `Bearer ${"a".repeat(9000)}.b.c`]) assert.equal(await ok(h), false);
  const noise = console.error;
  console.error = () => {};
  try {
    assert.equal(await hubAuthorized(token(), async () => Promise.reject(new Error("rete")), NOW), false);
  } finally {
    console.error = noise;
  }
});
