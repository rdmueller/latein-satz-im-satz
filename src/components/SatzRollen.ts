// Logic of SatzRollen.vue: the learner gives every word group of a Latin sentence its role (core, subject, subject
// accusative, predicate infinitive, object …) and, where the task asks, the time relation of the AcI. Pure functions,
// which the build tests over fixed seeds (the exercise contract). A task is one sentence of the prop saetze; the task
// number picks it.

export interface Gruppe {
  text: string;
  rolle: string;
}

export interface Satz {
  gruppen: Gruppe[];
  zeit?: string;
  deutsch: string;
}

export interface Meldungen {
  vertauscht: string;
  nominativ: string;
  akkObjekt: string;
  akkSubjekt: string;
  infinitivKern: string;
  kernInfinitiv: string;
  zeit: string;
  sonst: string;
}

/** The props the logic needs. */
export interface Props {
  rollen: { id: string; name: string; kurz: string; frage: string; farbe: string; linie: string }[];
  saetze: Satz[];
  aufgabe: string;
  zeitFrage?: string;
  gleichzeitig?: string;
  vorzeitig?: string;
  meldungen: Meldungen;
  /** The app's own messages for a group with role soll given role ist, checked before the built-in ones; {w} is the group. */
  eigeneMeldungen?: { soll: string; ist: string; text: string }[];
}

export interface Task extends Satz {
  /** The number of the sentence in saetze, from 0. */
  nummer: number;
}

/** The roles chosen, one per group in order, and the time relation where the task asks. */
export interface Answer {
  rollen: string[];
  zeit?: string;
}

/** The task of `seed`: the sentences in turn. */
export function generate(seed: number, props: Pick<Props, "saetze">): Task {
  const n = props.saetze.length;
  const nummer = (((Math.floor(seed) - 1) % n) + n) % n;
  const satz = props.saetze[nummer]!;
  return { ...satz, nummer };
}

const passt = (task: Task, answer: Answer | undefined): boolean =>
  answer !== undefined && Array.isArray(answer.rollen) && answer.rollen.length === task.gruppen.length;

/** Whether every group has its role and, where asked, the time relation is right. */
export function check(task: Task, answer: Answer): boolean {
  if (!passt(task, answer)) return false;
  const rollen = task.gruppen.every((g, i) => answer.rollen[i] === g.rolle);
  return rollen && (task.zeit === undefined || answer.zeit === task.zeit);
}

/** The right answer. */
export function solution(task: Task): Answer {
  const rollen = task.gruppen.map((g) => g.rolle);
  return task.zeit === undefined ? { rollen } : { rollen, zeit: task.zeit };
}

/** The solution with two roles swapped. */
function tausche(task: Task, a: string, b: string): Answer | undefined {
  const s = solution(task);
  const i = s.rollen.indexOf(a);
  const j = s.rollen.indexOf(b);
  if (i < 0 || j < 0) return undefined;
  s.rollen[i] = b;
  s.rollen[j] = a;
  return s;
}

/** A wrong answer: the first two groups of different roles swapped. */
export function wrong(task: Task): Answer {
  const s = solution(task);
  const j = s.rollen.findIndex((r) => r !== s.rollen[0]);
  const first = s.rollen[0]!;
  s.rollen[0] = s.rollen[j]!;
  s.rollen[j] = first;
  return s;
}

/**
 * The answer of each typical mistake of about.mistakes, in order: subject accusative and object swapped; subject and
 * subject accusative swapped; core and predicate infinitive swapped; the subject accusative taken for an object of the
 * core (no object in the AcI); the time relation wrong. undefined where the sentence has no such mistake.
 */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  const s = solution(task);
  const alsObjekt =
    s.rollen.includes("akkobjekt") || !s.rollen.includes("subjektsakkusativ")
      ? undefined
      : { ...s, rollen: s.rollen.map((r) => (r === "subjektsakkusativ" ? "akkobjekt" : r)) };
  const zeit =
    task.zeit === undefined ? undefined : { ...s, zeit: task.zeit === "vorzeitig" ? "gleichzeitig" : "vorzeitig" };
  return [
    tausche(task, "subjektsakkusativ", "akkobjekt"),
    tausche(task, "subjekt", "subjektsakkusativ"),
    tausche(task, "praedikat", "praedikatsinfinitiv"),
    alsObjekt,
    zeit,
  ];
}

/** Fill {w} (a word group) and {satz} into a message. */
export const fill = (text: string, task: Task, w = "") =>
  text.replace(/\{w\}/g, w).replace(/\{satz\}/g, task.gruppen.map((g) => g.text).join(" "));

/** The app's message for a wrong answer: the most specific typical mistake it shows. */
export function reason(
  task: Task,
  answer: Answer,
  props: Pick<Props, "meldungen" | "eigeneMeldungen">,
  _lang?: string,
): string | undefined {
  if (!passt(task, answer)) return undefined;
  const m = props.meldungen;
  const falsch = task.gruppen.map((g, i) => ({ g, ist: answer.rollen[i] })).filter((x) => x.ist !== x.g.rolle);
  for (const e of props.eigeneMeldungen ?? []) {
    const treffer = falsch.find((x) => x.g.rolle === e.soll && x.ist === e.ist);
    if (treffer) return fill(e.text, task, treffer.g.text);
  }
  const finde = (soll: string, ist: string) => falsch.find((x) => x.g.rolle === soll && x.ist === ist);
  const tausch = finde("subjektsakkusativ", "akkobjekt");
  if (tausch && finde("akkobjekt", "subjektsakkusativ")) return fill(m.vertauscht, task, tausch.g.text);
  const nom = finde("subjekt", "subjektsakkusativ");
  if (nom) return fill(m.nominativ, task, nom.g.text);
  const ik = finde("praedikatsinfinitiv", "praedikat");
  if (ik) return fill(m.infinitivKern, task, ik.g.text);
  const ki = finde("praedikat", "praedikatsinfinitiv");
  if (ki) return fill(m.kernInfinitiv, task, ki.g.text);
  const ao = finde("subjektsakkusativ", "akkobjekt");
  if (ao) return fill(m.akkObjekt, task, ao.g.text);
  const as = finde("subjektsakkusativ", "subjekt");
  if (as) return fill(m.akkSubjekt, task, as.g.text);
  if (falsch.length === 0 && task.zeit !== undefined && answer.zeit !== task.zeit) return fill(m.zeit, task);
  const erste = falsch[0];
  return erste ? fill(m.sonst, task, erste.g.text) : undefined;
}

/** The message when the learner checks before choosing every role. */
export function unanswered(_props?: Props, _lang?: string): string {
  return "Wähle zuerst für jedes Wort eine Rolle.";
}

const name = (props: Pick<Props, "rollen">, id: string | undefined) =>
  props.rollen.find((r) => r.id === id)?.name ?? id ?? "–";

/** An answer as text: each group with its role, then the time relation. */
export function show(
  answer: Answer,
  task: Task,
  props: Pick<Props, "rollen" | "gleichzeitig" | "vorzeitig">,
  _lang?: string,
): string {
  const teile = task.gruppen.map((g, i) => `${g.text} → ${name(props, answer.rollen[i])}`);
  if (answer.zeit !== undefined) {
    const z = answer.zeit === "vorzeitig" ? (props.vorzeitig ?? "vorzeitig") : (props.gleichzeitig ?? "gleichzeitig");
    teile.push(z);
  }
  return teile.join(", ");
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, _lang: string): { task: string; solution: string } {
  const frage = task.zeit === undefined ? "" : ` ${props.zeitFrage ?? ""}`;
  return {
    task: `${fill(props.aufgabe, task)}${frage}`.trim(),
    solution: `${show(solution(task), task, props)}. ${task.deutsch}`,
  };
}

/** The task once, with {Satz} for the sentence. */
export function template(props: Props, _lang: string): string {
  return props.aufgabe.replace(/\{satz\}/g, "{Satz}");
}

/** What sets a task: the sentence. */
export function params(task: Task, _props: Props, _lang: string): Record<string, string> {
  return { Satz: task.gruppen.map((g) => g.text).join(" ") };
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Ein lateinischer Satz steht in Wortgruppen da. Unter jeder Gruppe wählt das Kind eine Rolle (Kern, Subjekt, Subjektsakkusativ, Prädikatsinfinitiv, Akkusativobjekt …), bei manchen Sätzen dazu das Zeitverhältnis des AcI, und drückt „Prüfen“.",
  answer: "Je Wortgruppe eine Rolle; manchmal dazu gleichzeitig oder vorzeitig.",
  correct:
    "Richtig, wenn der Kern das Prädikat des Hauptsatzes ist, der Akkusativ, der im AcI handelt, Subjektsakkusativ, der Infinitiv Prädikatsinfinitiv, ein weiterer Akkusativ im AcI Akkusativobjekt, und das Zeitverhältnis zum Infinitiv passt (Infinitiv Präsens gleichzeitig, Infinitiv Perfekt vorzeitig).",
  mistakes: [
    "Subjektsakkusativ und Akkusativobjekt im AcI vertauscht.",
    "Das Subjekt (Nominativ) des Hauptsatzes für den Subjektsakkusativ gehalten und umgekehrt.",
    "Den Infinitiv für den Kern gehalten und das Prädikat des Hauptsatzes für den Kern des AcI.",
    "Den Subjektsakkusativ für ein Akkusativobjekt des Kerns gehalten.",
    "Das Zeitverhältnis verwechselt.",
  ],
};
