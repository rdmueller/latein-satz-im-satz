// Logic of ZeitLeiste.vue: a time line per sentence. The red mark is the time of the core (Kern); the action of the AcI
// lies before it (vorzeitig) or on it (gleichzeitig). The zone "nachher" stays empty for now: the future infinitive
// comes in a later chapter (nachzeitig).

export const ZEITEN = ["vorzeitig", "gleichzeitig", "nachzeitig"] as const;
export type Zeit = (typeof ZEITEN)[number];

/** The zone (0: before, 1: on the core, 2: after) of an action. */
export function zone(zeit: string): number {
  const i = (ZEITEN as readonly string[]).indexOf(zeit);
  return i < 0 ? 1 : i;
}

/** The actions of a line, sorted into the three zones. */
export function zonen<T extends { zeit: string }>(handlungen: readonly T[]): T[][] {
  const out: T[][] = [[], [], []];
  for (const h of handlungen) out[zone(h.zeit)]!.push(h);
  return out;
}
