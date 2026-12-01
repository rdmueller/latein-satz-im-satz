// Logic of SatzBild.vue: which part of the sentence diagram shows at which step. A sentence is a list of word groups,
// each with its role; the groups of the AcI (or later another construction) form one building block that docks onto
// the core (Kern), the predicate of the main clause, and has a core of its own.

export interface Gruppe {
  text: string;
  rolle: string;
  imAci?: boolean;
}

/** The steps of the diagram, in order. */
export const SCHRITTE = ["satz", "kern", "bausteine", "aci", "deutsch"] as const;
export type Schritt = (typeof SCHRITTE)[number];

/** The number of the last step (0-based). */
export const LETZTER = SCHRITTE.length - 1;

/** What shows at step n (0-based), each part from its step on. */
export function sichtbar(n: number) {
  return {
    kern: n >= 1,
    bausteine: n >= 2,
    aci: n >= 3,
    deutsch: n >= 4,
  };
}

/** The core of the main clause: the first group with the role praedikat outside the AcI. */
export function kern(satz: readonly Gruppe[]): Gruppe | undefined {
  return satz.find((g) => g.rolle === "praedikat" && !g.imAci);
}

/** The building blocks of the main clause besides the core, in the order of the sentence. */
export function bausteine(satz: readonly Gruppe[]): Gruppe[] {
  return satz.filter((g) => !g.imAci && g !== kern(satz));
}

/** The groups of the AcI, in the order of the sentence. */
export function aciGruppen(satz: readonly Gruppe[]): Gruppe[] {
  return satz.filter((g) => g.imAci);
}

/** The core of the AcI (the predicate infinitive). */
export function aciKern(satz: readonly Gruppe[]): Gruppe | undefined {
  return aciGruppen(satz).find((g) => g.rolle === "praedikatsinfinitiv");
}

/** The index of the AcI block among the building blocks of the main clause: where its first word stands. */
export function aciPosition(satz: readonly Gruppe[]): number {
  const first = satz.findIndex((g) => g.imAci);
  if (first < 0) return -1;
  return satz.slice(0, first).filter((g) => !g.imAci && g !== kern(satz)).length;
}

/** The mark a group shows at step n: its role, the AcI frame, or none yet. */
export function markiert(g: Gruppe, satz: readonly Gruppe[], n: number): boolean {
  const s = sichtbar(n);
  if (g === kern(satz)) return s.kern;
  if (g.imAci) return s.aci;
  return s.bausteine;
}

/** Fill {n} and {m} into a text. */
export const fuellen = (text: string, n: number, m: number) =>
  text.replace(/\{n\}/g, String(n)).replace(/\{m\}/g, String(m));
