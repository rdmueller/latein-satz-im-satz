import { expect, test } from "vite-plus/test";
import { check, describe, generate, mistakes, reason, show, solution, wrong, type Props } from "./SatzRollen.ts";

const rollen = [
  { id: "praedikat", name: "Kern", kurz: "Kern", frage: "", farbe: "rot", linie: "doppelt" },
  { id: "subjekt", name: "Subjekt", kurz: "", frage: "", farbe: "blau", linie: "einfach" },
  { id: "subjektsakkusativ", name: "Subjektsakkusativ", kurz: "", frage: "", farbe: "blau", linie: "einfach" },
  { id: "praedikatsinfinitiv", name: "Prädikatsinfinitiv", kurz: "", frage: "", farbe: "rot", linie: "doppelt" },
  { id: "akkobjekt", name: "Akkusativobjekt", kurz: "", frage: "", farbe: "gruen", linie: "gestrichelt" },
];
const meldungen = {
  vertauscht: "V {w}",
  nominativ: "N {w}",
  akkObjekt: "AO {w}",
  akkSubjekt: "AS {w}",
  infinitivKern: "IK {w}",
  kernInfinitiv: "KI {w}",
  zeit: "Z",
  sonst: "S {w}",
};
const props: Props = {
  rollen,
  aufgabe: "Gib jeder Wortgruppe ihre Rolle: {satz}",
  zeitFrage: "Zeitverhältnis?",
  gleichzeitig: "gleichzeitig",
  vorzeitig: "vorzeitig",
  meldungen,
  saetze: [
    {
      gruppen: [
        { text: "Custōs", rolle: "subjekt" },
        { text: "audit", rolle: "praedikat" },
        { text: "puerum", rolle: "subjektsakkusativ" },
        { text: "clāmāre", rolle: "praedikatsinfinitiv" },
      ],
      deutsch: "Der Wächter hört, dass der Junge schreit.",
    },
    {
      gruppen: [
        { text: "Puella", rolle: "subjekt" },
        { text: "putat", rolle: "praedikat" },
        { text: "elephantum", rolle: "subjektsakkusativ" },
        { text: "aquam", rolle: "akkobjekt" },
        { text: "bibisse", rolle: "praedikatsinfinitiv" },
      ],
      zeit: "vorzeitig",
      deutsch: "Das Mädchen glaubt, dass der Elefant Wasser getrunken hat.",
    },
  ],
};

test("the task numbers go through the sentences; the solution passes, wrong and every mistake fail", () => {
  for (let seed = 1; seed <= 67; seed++) {
    const task = generate(seed, props);
    expect(task.nummer).toBe((seed - 1) % 2);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const m of mistakes(task)) if (m !== undefined) expect(check(task, m)).toBe(false);
    expect(reason(task, wrong(task), props)).toBeDefined();
  }
});

test("each typical mistake gets its message, naming the group", () => {
  const eins = generate(1, props);
  const zwei = generate(2, props);
  const [vertauscht, nominativ, kern, alsObjekt, zeit] = mistakes(zwei);
  expect(reason(zwei, vertauscht!, props)).toBe("V elephantum");
  expect(reason(zwei, nominativ!, props)).toBe("N Puella");
  expect(reason(zwei, kern!, props)).toBe("IK bibisse");
  expect(alsObjekt).toBeUndefined();
  expect(reason(zwei, zeit!, props)).toBe("Z");
  expect(reason(eins, mistakes(eins)[3]!, props)).toBe("AO puerum");
  expect(mistakes(eins)[0]).toBeUndefined();
  expect(reason(eins, { rollen: ["subjekt", "praedikat", "subjekt", "praedikatsinfinitiv"] }, props)).toBe("AS puerum");
  expect(
    reason(eins, { rollen: ["subjekt", "praedikatsinfinitiv", "subjektsakkusativ", "praedikatsinfinitiv"] }, props),
  ).toBe("KI audit");
  expect(reason(eins, { rollen: ["akkobjekt", "praedikat", "subjektsakkusativ", "praedikatsinfinitiv"] }, props)).toBe(
    "S Custōs",
  );
});

test("an incomplete or malformed answer is wrong without a message", () => {
  const task = generate(2, props);
  expect(check(task, { rollen: ["subjekt"] })).toBe(false);
  expect(check(task, { rollen: solution(task).rollen })).toBe(false);
  expect(reason(task, { rollen: [] }, props)).toBeUndefined();
});

test("describe and show state the task and the solution", () => {
  const task = generate(2, props);
  const d = describe(task, props, "de");
  expect(d.task).toBe("Gib jeder Wortgruppe ihre Rolle: Puella putat elephantum aquam bibisse Zeitverhältnis?");
  expect(d.solution).toContain("elephantum → Subjektsakkusativ");
  expect(d.solution).toContain("vorzeitig");
  expect(show(solution(task), task, props)).toContain("bibisse → Prädikatsinfinitiv");
});

test("the app's own messages come before the built-in ones", () => {
  const eigene = { ...props, eigeneMeldungen: [{ soll: "praedikatsinfinitiv", ist: "praedikat", text: "E {w}" }] };
  const task = generate(2, eigene);
  expect(reason(task, mistakes(task)[2]!, eigene)).toBe("E bibisse");
  expect(reason(task, mistakes(task)[1]!, eigene)).toBe("N Puella");
});
