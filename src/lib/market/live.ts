/** Ogni quanto la pagina chiede se c'è una lettura nuova (MarketLive.tsx). */
export const LIVE_EVERY_MS = 60_000;
/** Dopo un aggiornamento che ha riportato ancora i dati di prima (l'ISR li rigenera in quel momento): presto, ma poche volte. */
export const LIVE_RETRY_MS = 8_000;
export const LIVE_RETRIES = 3;

/** Quanto aspettare prima del prossimo controllo, con `tries` aggiornamenti già chiesti senza vedere la lettura nuova. */
export function liveDelay(tries: number): number {
  return tries > 0 && tries <= LIVE_RETRIES ? LIVE_RETRY_MS : LIVE_EVERY_MS;
}
