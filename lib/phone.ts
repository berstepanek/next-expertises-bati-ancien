/* Numéros de téléphone français (fixe et mobile), partagés client/serveur. */

/** Normalise un numéro français en +33XXXXXXXXX, ou null s'il est invalide.
 *  Accepte 0X XX XX XX XX, +33 X XX XX XX XX et 0033…, avec espaces, points,
 *  tirets ou parenthèses. */
export function normalizeFrenchPhone(input: unknown): string | null {
  if (typeof input !== "string") return null;
  const compact = input.replace(/[\s.\-()]/g, "");
  const match = compact.match(/^(?:0|\+33|0033)([1-9]\d{8})$/);
  return match ? `+33${match[1]}` : null;
}

/** +33612345678 → « +33 6 12 34 56 78 » */
export function formatFrenchPhone(e164: string): string {
  const national = e164.replace(/^\+33/, "");
  return `+33 ${national[0]} ${national.slice(1).replace(/(\d{2})(?=\d)/g, "$1 ")}`;
}
