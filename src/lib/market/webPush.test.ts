/**
 * Test di Web Push senza dipendenze (webPush.ts, 09/12/2026): `node --test src/lib/market/webPush.test.ts`.
 * - Cifratura aes128gcm (RFC 8291): l'esempio della RFC byte per byte e il giro completo, decifrato come farebbe il browser.
 * - VAPID (RFC 8292): JWT ES256 verificato con la chiave pubblica, aud = origine del servizio push, scadenza.
 * - Chiavi dalle variabili d'ambiente: tre variabili, forme giuste, altrimenti null (push spente).
 */
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { createDecipheriv, createECDH, createPublicKey, generateKeyPairSync, hkdfSync, randomBytes, verify } from "node:crypto";
// @ts-expect-error TS5097: Node richiede l'estensione .ts nell'import
import { RECORD_SIZE, encryptPayload, pushHeaders, vapidFromEnv, vapidJwt, type VapidConfig } from "./webPush.ts";

const b64u = (buf: Uint8Array) => Buffer.from(buf).toString("base64url");

/** Come lo decifra il browser (RFC 8291, lato user agent). */
function decrypt(message: Buffer, ua: ReturnType<typeof createECDH>, auth: Buffer): Buffer {
  const salt = message.subarray(0, 16);
  const rs = message.readUInt32BE(16);
  const idlen = message.readUInt8(20);
  const asPublic = message.subarray(21, 21 + idlen);
  const body = message.subarray(21 + idlen);
  assert.equal(rs, RECORD_SIZE);
  const shared = ua.computeSecret(asPublic);
  const keyInfo = Buffer.concat([Buffer.from("WebPush: info\0"), ua.getPublicKey(), asPublic]);
  const ikm = Buffer.from(hkdfSync("sha256", shared, auth, keyInfo, 32));
  const cek = Buffer.from(hkdfSync("sha256", ikm, salt, Buffer.from("Content-Encoding: aes128gcm\0"), 16));
  const nonce = Buffer.from(hkdfSync("sha256", ikm, salt, Buffer.from("Content-Encoding: nonce\0"), 12));
  const decipher = createDecipheriv("aes-128-gcm", cek, nonce);
  decipher.setAuthTag(body.subarray(body.length - 16));
  const plain = Buffer.concat([decipher.update(body.subarray(0, body.length - 16)), decipher.final()]);
  assert.equal(plain[plain.length - 1], 2, "delimitatore dell'ultimo record");
  return plain.subarray(0, plain.length - 1);
}

function vapidKeys(): VapidConfig {
  const { privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  const jwk = privateKey.export({ format: "jwk" }) as { x: string; y: string; d: string };
  const pub = Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, "base64url"), Buffer.from(jwk.y, "base64url")]);
  return { publicKey: b64u(pub), privateKey: jwk.d, subject: "mailto:staff@originsmeta.com" };
}

describe("cifratura aes128gcm (RFC 8291)", () => {
  test("l'esempio della RFC 8291, sezione 5", () => {
    const server = createECDH("prime256v1");
    server.setPrivateKey(Buffer.from("yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw", "base64url"));
    const out = encryptPayload(Buffer.from("When I grow up, I want to be a watermelon"), { p256dh: "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4", auth: "BTBZMqHH6r4Tts7J_aSIgg" }, { salt: Buffer.from("DGv6ra1nlYgDCS1FRnbzlw", "base64url"), serverKeys: server });
    assert.equal(
      b64u(out),
      "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN",
    );
  });
  test("giro completo: il browser decifra il JSON dell'avviso", () => {
    const ua = createECDH("prime256v1");
    ua.generateKeys();
    const auth = randomBytes(16);
    const message = { title: "Avviso di prezzo: Dracula", body: "Sceso del 12,5%: 3,40 € (era 3,88 €)", url: "https://originsmeta.com/it/market/dracula", tag: "om-price-1" };
    const out = encryptPayload(Buffer.from(JSON.stringify(message)), { p256dh: b64u(ua.getPublicKey()), auth: b64u(auth) });
    assert.deepEqual(JSON.parse(decrypt(out, ua, auth).toString("utf8")), message);
    // un sale e una chiave del server nuovi a ogni messaggio
    const again = encryptPayload(Buffer.from(JSON.stringify(message)), { p256dh: b64u(ua.getPublicKey()), auth: b64u(auth) });
    assert.notEqual(b64u(again.subarray(0, 16)), b64u(out.subarray(0, 16)));
  });
  test("chiavi del browser sbagliate o contenuto troppo grande: errore, niente invio", () => {
    assert.throws(() => encryptPayload(Buffer.from("x"), { p256dh: b64u(randomBytes(65)), auth: b64u(randomBytes(16)) }));
    const ua = createECDH("prime256v1");
    ua.generateKeys();
    assert.throws(() => encryptPayload(Buffer.alloc(5000), { p256dh: b64u(ua.getPublicKey()), auth: b64u(randomBytes(16)) }), /too large/);
  });
});

describe("VAPID (RFC 8292)", () => {
  test("JWT ES256 firmato con la chiave privata, verificato con la pubblica", () => {
    const cfg = vapidKeys();
    const jwt = vapidJwt("https://fcm.googleapis.com/fcm/send/abc:def", cfg, 1_800_000_000);
    const [h, p, s] = jwt.split(".");
    assert.deepEqual(JSON.parse(Buffer.from(h, "base64url").toString()), { typ: "JWT", alg: "ES256" });
    assert.deepEqual(JSON.parse(Buffer.from(p, "base64url").toString()), { aud: "https://fcm.googleapis.com", exp: 1_800_000_000 + 12 * 3600, sub: "mailto:staff@originsmeta.com" });
    const pub = Buffer.from(cfg.publicKey, "base64url");
    const key = createPublicKey({ key: { kty: "EC", crv: "P-256", x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33)) }, format: "jwk" });
    assert.ok(verify("sha256", Buffer.from(`${h}.${p}`), { key, dsaEncoding: "ieee-p1363" }, Buffer.from(s, "base64url")));
  });
  test("intestazioni: aes128gcm, TTL, vapid t=…, k=…, Topic solo se valido", () => {
    const cfg = vapidKeys();
    const h = pushHeaders("https://updates.push.services.mozilla.com/wpush/v2/x", cfg, { ttl: 3600, topic: "om-price-12" });
    assert.equal(h["Content-Encoding"], "aes128gcm");
    assert.equal(h.TTL, "3600");
    assert.match(h.Authorization, new RegExp(`^vapid t=[^.]+\\.[^.]+\\.[^,]+, k=${cfg.publicKey}$`));
    assert.equal(h.Topic, "om-price-12");
    assert.equal(pushHeaders("https://fcm.googleapis.com/x", cfg, { topic: "non valido!" }).Topic, undefined);
  });
  test("chiavi dalle variabili: tutte e tre e scritte bene, altrimenti push spente", () => {
    const cfg = vapidKeys();
    const env = { VAPID_PUBLIC_KEY: cfg.publicKey, VAPID_PRIVATE_KEY: cfg.privateKey, VAPID_SUBJECT: "mailto:staff@originsmeta.com" };
    assert.deepEqual(vapidFromEnv(env), cfg);
    assert.equal(vapidFromEnv({ ...env, VAPID_SUBJECT: "https://originsmeta.com" })?.subject, "https://originsmeta.com");
    assert.equal(vapidFromEnv({ ...env, VAPID_PRIVATE_KEY: undefined }), null);
    assert.equal(vapidFromEnv({ ...env, VAPID_SUBJECT: "staff@originsmeta.com" }), null, "serve mailto: o https:");
    assert.equal(vapidFromEnv({ ...env, VAPID_PUBLIC_KEY: b64u(randomBytes(32)) }), null, "chiave pubblica di 65 byte");
    assert.equal(vapidFromEnv({}), null);
  });
  test("senza le tre variabili la coppia si ricava da CRON_SECRET: sempre la stessa, e firma davvero", () => {
    const secret = "s".repeat(40);
    const cfg = vapidFromEnv({ CRON_SECRET: secret })!;
    assert.deepEqual(vapidFromEnv({ CRON_SECRET: `${secret}\n` }), cfg);
    assert.notEqual(vapidFromEnv({ CRON_SECRET: "t".repeat(40) })?.publicKey, cfg.publicKey);
    assert.equal(vapidFromEnv({ CRON_SECRET: "corto" }), null);
    assert.equal(vapidFromEnv({ CRON_SECRET: secret, VAPID_SUBJECT: "mailto:a@b.it" }), null, "variabili scritte a metà: push spente, non chiavi diverse");
    const pub = Buffer.from(cfg.publicKey, "base64url");
    const key = createPublicKey({ key: { kty: "EC", crv: "P-256", x: b64u(pub.subarray(1, 33)), y: b64u(pub.subarray(33)) }, format: "jwk" });
    const [h, p, sig] = vapidJwt("https://fcm.googleapis.com/fcm/send/x", cfg).split(".");
    assert.ok(verify("sha256", Buffer.from(`${h}.${p}`), { key, dsaEncoding: "ieee-p1363" }, Buffer.from(sig, "base64url")));
  });
});
