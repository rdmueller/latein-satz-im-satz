import { expect, test } from "vite-plus/test";
import {
  aciGruppen,
  aciKern,
  aciPosition,
  bausteine,
  eintraege,
  fuellen,
  kern,
  LETZTER,
  markiert,
  sichtbar,
} from "./SatzBild.ts";

const satz = [
  { text: "Mercātor", rolle: "subjekt" },
  { text: "dīcit", rolle: "praedikat" },
  { text: "elephantum", rolle: "subjektsakkusativ", imAci: true },
  { text: "venīre", rolle: "praedikatsinfinitiv", imAci: true },
];

test("the core is the predicate of the main clause, not the infinitive of the AcI", () => {
  expect(kern(satz)?.text).toBe("dīcit");
  expect(aciKern(satz)?.text).toBe("venīre");
  expect(bausteine(satz).map((g) => g.text)).toEqual(["Mercātor"]);
  expect(aciGruppen(satz).map((g) => g.text)).toEqual(["elephantum", "venīre"]);
  expect(aciPosition(satz)).toBe(1);
});

test("each part shows from its step on", () => {
  expect(sichtbar(0)).toEqual({ kern: false, bausteine: false, aci: false, deutsch: false });
  expect(sichtbar(LETZTER)).toEqual({ kern: true, bausteine: true, aci: true, deutsch: true });
  const [subj, verb, akk] = satz;
  expect(markiert(verb!, satz, 1)).toBe(true);
  expect(markiert(subj!, satz, 1)).toBe(false);
  expect(markiert(subj!, satz, 2)).toBe(true);
  expect(markiert(akk!, satz, 2)).toBe(false);
  expect(markiert(akk!, satz, 3)).toBe(true);
});

test("an AcI before the core stands first among the building blocks", () => {
  const vorn = [
    { text: "elephantum", rolle: "subjektsakkusativ", imAci: true },
    { text: "venīre", rolle: "praedikatsinfinitiv", imAci: true },
    { text: "dīcit", rolle: "praedikat" },
  ];
  expect(aciPosition(vorn)).toBe(0);
  expect(aciPosition([{ text: "venit", rolle: "praedikat" }])).toBe(-1);
  expect(fuellen("Schritt {n} von {m}", 2, 5)).toBe("Schritt 2 von 5");
});

test("a participle block docks onto the core, or inside the box of its word", () => {
  const pc = [
    { text: "Aulus", rolle: "subjekt" },
    { text: "elephantum", rolle: "akkobjekt" },
    { text: "captum", rolle: "partizip", imAci: true },
    { text: "videt", rolle: "praedikat" },
  ];
  expect(aciKern(pc, "partizip")?.text).toBe("captum");
  expect(eintraege(pc).map((e) => (e.aci ? "[Baustein]" : e.g?.text))).toEqual(["Aulus", "elephantum", "[Baustein]"]);
  const attr = eintraege(pc, "bezug", 1);
  expect(attr.map((e) => (e.aci ? "[Baustein]" : e.g?.text))).toEqual(["Aulus", "elephantum"]);
  expect(attr[1]?.mitBaustein).toBe(true);
});
