"use server";

import { revalidatePath } from "next/cache";
import { locales } from "@/lib/i18n";
import { currentUser } from "@/lib/supabase/server";
import { isMissing } from "./achievements";

/**
 * "Mostra i miei numeri del Tracker sulla mia pagina pubblica" in /account/stats (29/11/2026): accende o spegne i numeri
 * pubblici dell'iscritto con la funzione `tracker_public_set` (blocco NUMERI DEL TRACKER IN PUBBLICO di schema.sql), con la
 * sua sessione: il database lo fa solo per l'iscritto della sessione. Un salvataggio uguale a quello che c'è non scrive e
 * non rigenera nulla; dopo un cambio la pagina /u si rigenera subito in tutte le lingue.
 */

export type TrackerPublicState = {
  ok?: boolean;
  value?: boolean;
  error?: "notLoggedIn" | "missing" | "db";
};

export async function saveTrackerPublic(_prev: TrackerPublicState, formData: FormData): Promise<TrackerPublicState> {
  const { supabase, user } = await currentUser();
  if (!supabase) return { error: "db" };
  if (!user) return { error: "notLoggedIn" };
  const want = formData.get("show_tracker") === "on";
  const [now, profile] = await Promise.all([supabase.rpc("tracker_public_mine"), supabase.from("profiles").select("username").eq("id", user.id).maybeSingle()]);
  if (now.error) {
    if (isMissing(now)) return { error: "missing" };
    console.error("[tracker-public] saveTrackerPublic (lettura):", now.error.message);
    return { error: "db" };
  }
  if ((now.data === true) === want) return { ok: true, value: want };
  const res = await supabase.rpc("tracker_public_set", { p_on: want });
  if (res.error) {
    if (isMissing(res)) return { error: "missing" };
    console.error("[tracker-public] saveTrackerPublic:", res.error.message);
    return { error: "db" };
  }
  const username = (profile.data as { username: string | null } | null)?.username;
  if (username) for (const l of locales) revalidatePath(`/${l}/u/${username}`);
  return { ok: true, value: res.data === true };
}
