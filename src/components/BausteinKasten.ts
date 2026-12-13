// Logic of BausteinKasten.vue: the box of a building block with a core of its own (AcI, participle, ablative absolute)
// takes the colour of the role with which it docks: green dashed as an accusative object, orange as an adverbial,
// violet as an attribute.

/** The CSS class of the box's border, from the colour of its docking role. */
export function randKlasse(farbe: string | undefined): string {
  return `bk-rand-${farbe ?? "grau"}`;
}
