// Shared logic of the role marks (colour and line), as in the sentence diagram of latein-saetze (#532): every role
// shows a colour and a line together, so that a mark never relies on colour alone.

/** The colours of the roles in src/data/rollen.yaml. */
export const FARBEN = ["rot", "blau", "gruen", "tuerkis", "orange", "violett", "magenta", "grau"] as const;
/** The lines of the roles in src/data/rollen.yaml. */
export const LINIEN = [
  "doppelt",
  "einfach",
  "gestrichelt",
  "gepunktet",
  "strichpunktiert",
  "gewellt",
  "rahmen",
  "dick",
  "keine",
] as const;

export type Farbe = (typeof FARBEN)[number];
export type Linie = (typeof LINIEN)[number];

/** A role of src/data/rollen.yaml. */
export interface Rolle {
  id: string;
  name: string;
  kurz: string;
  frage: string;
  farbe: string;
  linie: string;
}

/** The CSS classes of a mark: colour and line; an unknown value falls back to grey without a line. */
export function klassen(farbe: string | undefined, linie: string | undefined): string[] {
  const f = (FARBEN as readonly string[]).includes(farbe ?? "") ? farbe : "grau";
  const l = (LINIEN as readonly string[]).includes(linie ?? "") ? linie : "keine";
  return [`rw-farbe-${f}`, `rw-linie-${l}`];
}

/** The role with this id, if there is one. */
export function rolle(rollen: readonly Rolle[], id: string | undefined): Rolle | undefined {
  return rollen.find((r) => r.id === id);
}
