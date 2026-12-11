/**
 * Testi della finestra per chi blocca gli annunci (11/12/2026, src/components/ads/AdWall.tsx), otto lingue. Nessun import a
 * runtime: passano interi al componente client.
 */
import type { Locale } from "./i18n";

export type AdWallLabels = {
  title: string;
  text: string;
  /** Tre passi: l'estensione, spegnerla qui, gli altri blocchi (Brave, Firefox, DNS, VPN) */
  steps: readonly [string, string, string];
  reload: string;
  /** Prima dell'indirizzo email */
  other: string;
  /** La frase nel paragrafo #ads dell'informativa */
  privacy: string;
};

export const adWallLabels: Record<Locale, AdWallLabels> = {
  en: {
    title: "Turn off your ad blocker for OriginsMeta",
    text: "OriginsMeta is free and runs on ads. Turn off your ad blocker for this site, then reload the page.",
    steps: [
      "Click your ad blocker's icon, usually at the top right of the browser (uBlock, AdBlock, AdGuard, Ghostery…).",
      "Turn it off for originsmeta.com.",
      "On Brave, Opera, Firefox or Edge, also lower the shields or tracking protection for this site. If a DNS or VPN filters your ads, allow originsmeta.com and nitropay.com.",
    ],
    reload: "I turned it off, reload",
    other: "Not using an ad blocker? Write to us:",
    privacy: "If an ad blocker stops the ads, the site asks you to turn it off: your browser only checks whether the ad files load, and nothing is saved.",
  },
  it: {
    title: "Disattiva l'ad blocker per OriginsMeta",
    text: "OriginsMeta è gratis e vive di pubblicità. Disattiva l'ad blocker per questo sito e ricarica la pagina.",
    steps: [
      "Clicca sull'icona dell'ad blocker, di solito in alto a destra nel browser (uBlock, AdBlock, AdGuard, Ghostery…).",
      "Disattivalo per originsmeta.com.",
      "Su Brave, Opera, Firefox o Edge abbassa anche gli scudi o la protezione antitracciamento per questo sito. Se un DNS o una VPN ti filtra gli annunci, consenti originsmeta.com e nitropay.com.",
    ],
    reload: "L'ho disattivato, ricarica",
    other: "Non usi un ad blocker? Scrivici:",
    privacy: "Se un ad blocker ferma gli annunci, il sito ti chiede di disattivarlo: il browser controlla solo se i file degli annunci arrivano, e non salva niente.",
  },
  es: {
    title: "Desactiva el bloqueador de anuncios en OriginsMeta",
    text: "OriginsMeta es gratis y se mantiene con la publicidad. Desactiva el bloqueador en este sitio y recarga la página.",
    steps: [
      "Haz clic en el icono del bloqueador, normalmente arriba a la derecha del navegador (uBlock, AdBlock, AdGuard, Ghostery…).",
      "Desactívalo para originsmeta.com.",
      "En Brave, Opera, Firefox o Edge, baja también los escudos o la protección contra rastreo en este sitio. Si un DNS o una VPN filtra tus anuncios, permite originsmeta.com y nitropay.com.",
    ],
    reload: "Ya lo desactivé, recargar",
    other: "¿No usas un bloqueador? Escríbenos:",
    privacy: "Si un bloqueador detiene los anuncios, el sitio te pide que lo desactives: el navegador solo comprueba si los archivos de los anuncios llegan y no guarda nada.",
  },
  fr: {
    title: "Désactivez votre bloqueur de publicité sur OriginsMeta",
    text: "OriginsMeta est gratuit et vit de la publicité. Désactivez le bloqueur pour ce site, puis rechargez la page.",
    steps: [
      "Cliquez sur l'icône du bloqueur, en général en haut à droite du navigateur (uBlock, AdBlock, AdGuard, Ghostery…).",
      "Désactivez-le pour originsmeta.com.",
      "Sur Brave, Opera, Firefox ou Edge, baissez aussi les boucliers ou la protection contre le pistage pour ce site. Si un DNS ou un VPN filtre vos publicités, autorisez originsmeta.com et nitropay.com.",
    ],
    reload: "C'est fait, recharger",
    other: "Vous n'utilisez pas de bloqueur\u00a0? Écrivez-nous\u00a0:",
    privacy: "Si un bloqueur arrête les annonces, le site vous demande de le désactiver\u00a0: le navigateur vérifie seulement si les fichiers des annonces arrivent et n'enregistre rien.",
  },
  pt: {
    title: "Desative o bloqueador de anúncios no OriginsMeta",
    text: "O OriginsMeta é gratuito e vive de publicidade. Desative o bloqueador neste site e recarregue a página.",
    steps: [
      "Clique no ícone do bloqueador, geralmente no canto superior direito do navegador (uBlock, AdBlock, AdGuard, Ghostery…).",
      "Desative-o para originsmeta.com.",
      "No Brave, Opera, Firefox ou Edge, reduza também os escudos ou a proteção contra rastreamento neste site. Se um DNS ou uma VPN filtra seus anúncios, permita originsmeta.com e nitropay.com.",
    ],
    reload: "Já desativei, recarregar",
    other: "Não usa bloqueador? Escreva para nós:",
    privacy: "Se um bloqueador impede os anúncios, o site pede que você o desative: o navegador só verifica se os arquivos dos anúncios chegam e não salva nada.",
  },
  de: {
    title: "Schalte deinen Werbeblocker für OriginsMeta aus",
    text: "OriginsMeta ist kostenlos und lebt von Werbung. Schalte den Werbeblocker für diese Seite aus und lade sie neu.",
    steps: [
      "Klicke auf das Symbol deines Werbeblockers, meist oben rechts im Browser (uBlock, AdBlock, AdGuard, Ghostery…).",
      "Schalte ihn für originsmeta.com aus.",
      "In Brave, Opera, Firefox oder Edge senke auch die Schilde oder den Tracking-Schutz für diese Seite. Filtert ein DNS oder VPN deine Werbung, erlaube originsmeta.com und nitropay.com.",
    ],
    reload: "Ist aus, neu laden",
    other: "Du nutzt keinen Werbeblocker? Schreib uns:",
    privacy: "Wenn ein Werbeblocker die Anzeigen stoppt, bittet dich die Seite, ihn auszuschalten: Der Browser prüft nur, ob die Werbedateien ankommen, und speichert nichts.",
  },
  ru: {
    title: "Отключите блокировщик рекламы на OriginsMeta",
    text: "OriginsMeta — бесплатный сайт, он живёт за счёт рекламы. Отключите блокировщик для этого сайта и обновите страницу.",
    steps: [
      "Нажмите на значок блокировщика, обычно он справа вверху в браузере (uBlock, AdBlock, AdGuard, Ghostery…).",
      "Отключите его для originsmeta.com.",
      "В Brave, Opera, Firefox или Edge отключите для этого сайта и щиты или защиту от отслеживания. Если рекламу фильтрует DNS или VPN, разрешите originsmeta.com и nitropay.com.",
    ],
    reload: "Отключено, обновить",
    other: "Не пользуетесь блокировщиком? Напишите нам:",
    privacy: "Если блокировщик останавливает рекламу, сайт просит его отключить: браузер лишь проверяет, загружаются ли файлы рекламы, и ничего не сохраняет.",
  },
  "zh-cn": {
    title: "请为 OriginsMeta 关闭广告拦截器",
    text: "OriginsMeta 免费开放，靠广告维持运营。请为本站关闭广告拦截器，然后重新加载页面。",
    steps: [
      "点击广告拦截器图标，通常在浏览器右上角（uBlock、AdBlock、AdGuard、Ghostery……）。",
      "为 originsmeta.com 关闭它。",
      "如果使用 Brave、Opera、Firefox 或 Edge，还需为本站降低防护盾或跟踪防护等级。如果由 DNS 或 VPN 过滤广告，请放行 originsmeta.com 和 nitropay.com。",
    ],
    reload: "已关闭，重新加载",
    other: "没有使用广告拦截器？请联系我们：",
    privacy: "如果广告拦截器阻止了广告，网站会请你将其关闭：浏览器只检查广告文件能否加载，不会保存任何内容。",
  },
};
