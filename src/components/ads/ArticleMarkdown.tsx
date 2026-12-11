import { Fragment } from "react";
import type { Locale } from "@/lib/i18n";
import { adsLabels } from "@/lib/adsLabels";
import { MAX_ARTICLE_ADS, adsEnabled, type InContentSlot } from "@/lib/ads/nitro";
import { splitForAds } from "@/lib/ads/splitMarkdown";
import { Markdown } from "@/components/Markdown";
import { AdSlot } from "./AdSlot";

/**
 * Il testo di una news o di una guida con gli annunci fra una sezione e l'altra (11/12/2026): circa uno ogni schermata
 * di testo, al massimo MAX_ARTICLE_ADS per articolo. `part` distingue i pezzi di un testo già diviso dalla pagina (liste dei
 * mazzi, video), così due spazi non hanno mai lo stesso id. Con gli annunci spenti è il solo `<Markdown>`.
 */
export function ArticleMarkdown({ source, locale, slot, part = 0, speakers }: { source: string; locale: Locale; slot: Extract<InContentSlot, "newsMid" | "guideMid">; part?: number; speakers?: string[] }) {
  const chunks = adsEnabled() ? splitForAds(source, part === 0 ? MAX_ARTICLE_ADS : 1) : [source];
  return (
    <>
      {chunks.map((chunk, i) => (
        <Fragment key={i}>
          {/* sul telefono lo spazio esce dal margine del pannello, altrimenti il riquadro da 300 px non ci sta */}
          {i > 0 ? <AdSlot slot={slot} n={part * 10 + i} label={adsLabels[locale].label} className="-mx-6 sm:mx-0" /> : null}
          <Markdown source={chunk} linkCards={locale} speakers={speakers} />
        </Fragment>
      ))}
    </>
  );
}
