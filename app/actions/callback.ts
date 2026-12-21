"use server";

import { site } from "@/lib/content";
import { formatFrenchPhone, normalizeFrenchPhone } from "@/lib/phone";

export type CallbackState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const SUCCESS_MESSAGE = "Merci, nous vous rappelons très vite.";
const GENERIC_ERROR = `L'envoi a échoué. Réessayez ou appelez-nous au ${site.phone.label}.`;

/** Demande de rappel : notification push ntfy.sh au topic NTFY_TOPIC (serveur uniquement). */
export async function requestCallback(
  _prev: CallbackState,
  formData: FormData,
): Promise<CallbackState> {
  // Pot de miel : les robots remplissent ce champ caché.
  if (formData.get("website")) {
    return { status: "success", message: SUCCESS_MESSAGE };
  }

  const phone = normalizeFrenchPhone(formData.get("phone"));
  if (!phone) {
    return {
      status: "error",
      message: "Numéro de téléphone invalide (ex. 06 12 34 56 78).",
    };
  }

  const topic = process.env.NTFY_TOPIC;
  if (!topic) {
    console.error("[callback] NTFY_TOPIC manquant");
    return { status: "error", message: GENERIC_ERROR };
  }

  try {
    const res = await fetch(`https://ntfy.sh/${encodeURIComponent(topic)}`, {
      method: "POST",
      cache: "no-store",
      // En-têtes HTTP en ASCII uniquement ; les accents vont dans le corps.
      headers: {
        Title: "Demande de rappel",
        Tags: "telephone_receiver",
        Priority: "high",
        Click: `tel:${phone}`,
      },
      body: `Rappeler le ${formatFrenchPhone(phone)} (demande depuis le site).`,
    });

    if (!res.ok) {
      console.error(
        "[callback] ntfy:",
        res.status,
        (await res.text()).slice(0, 300),
      );
      return { status: "error", message: GENERIC_ERROR };
    }

    return { status: "success", message: SUCCESS_MESSAGE };
  } catch (err) {
    console.error("[callback] Erreur d'envoi:", err, (err as Error).cause);
    return { status: "error", message: GENERIC_ERROR };
  }
}
