<script setup lang="ts">
// The exercise "Rollen geben": a Latin sentence in word groups; under each group a radio group of roles, marked with
// "●", the role's colour and its line, as in latein-saetze (#532). Where the task asks, a radio group for the time
// relation of the AcI follows. It is the input of the task: it emits the answer once every group has a role (and the
// time relation is chosen), else undefined. The explainer draws "Prüfen", checks and gives the feedback.
import { computed, ref, useId } from "vue";
import RollenWort from "./RollenWort.vue";
import { fill, generate } from "./SatzRollen.ts";

const props = defineProps<{
  /** The roles, from src/data/rollen.yaml. */
  rollen: { id: string; name: string; kurz: string; frage: string; farbe: string; linie: string }[];
  /** The role ids offered for every group, in this order. @verbatim */
  auswahl: string[];
  /** The sentences: word groups with their right role; zeit (gleichzeitig or vorzeitig) where the time relation is asked; the German translation. */
  saetze: { gruppen: { text: string; rolle: string }[]; zeit?: string; deutsch: string }[];
  /** The task, with {satz} for the sentence. */
  aufgabe: string;
  /** The label of a group's radio group, with {w} for the group. */
  gruppe: string;
  /** The question for the time relation. */
  zeitFrage?: string;
  /** The name of the time relation "gleichzeitig". */
  gleichzeitig?: string;
  /** The name of the time relation "vorzeitig". */
  vorzeitig?: string;
  /** The app's messages for the typical mistakes, with {w} for the group concerned. */
  meldungen: {
    vertauscht: string;
    nominativ: string;
    akkObjekt: string;
    akkSubjekt: string;
    infinitivKern: string;
    kernInfinitiv: string;
    zeit: string;
    sonst: string;
  };
  /** The app's own messages for a group with role soll given role ist, checked first; {w} is the group. */
  eigeneMeldungen?: { soll: string; ist: string; text: string }[];
  /** The task number, which the explainer gives. */
  seed: number;
  /** Whether the explainer checked the answer shown now. */
  checked?: boolean;
}>();
const emit = defineEmits<{ answer: [{ rollen: string[]; zeit?: string } | undefined] }>();

const id = useId();
const task = computed(() => generate(props.seed, props));
const gewaehlt = ref<string[]>(task.value.gruppen.map(() => ""));
const zeit = ref("");
const angebot = computed(() =>
  props.auswahl.map((a) => props.rollen.find((r) => r.id === a)).filter((r) => r !== undefined),
);

function melden(): void {
  const komplett = gewaehlt.value.every((r) => r !== "") && (task.value.zeit === undefined || zeit.value !== "");
  if (!komplett) emit("answer", undefined);
  else
    emit(
      "answer",
      task.value.zeit === undefined
        ? { rollen: [...gewaehlt.value] }
        : { rollen: [...gewaehlt.value], zeit: zeit.value },
    );
}
function waehle(i: number, rolle: string): void {
  gewaehlt.value[i] = rolle;
  melden();
}
function waehleZeit(z: string): void {
  zeit.value = z;
  melden();
}
</script>

<template>
  <div class="sr" :class="{ 'sr-geprueft': checked }">
    <p class="sr-aufgabe">{{ fill(aufgabe, task) }}</p>
    <p class="sr-satz" lang="la">{{ task.gruppen.map((g) => g.text).join(" ") }}</p>
    <div class="sr-gruppen">
      <fieldset v-for="(g, i) in task.gruppen" :key="`${task.nummer}-${i}`" class="sr-gruppe">
        <legend>{{ fill(gruppe, task, g.text) }}</legend>
        <div class="sr-optionen">
          <label v-for="r in angebot" :key="r.id" class="sr-option" :class="{ 'sr-an': gewaehlt[i] === r.id }">
            <input
              type="radio"
              :name="`${id}-g${i}`"
              :value="r.id"
              :checked="gewaehlt[i] === r.id"
              @change="waehle(i, r.id)"
            />
            <span aria-hidden="true">●</span>
            <RollenWort :text="r.name" :farbe="r.farbe" :linie="r.linie" />
          </label>
        </div>
      </fieldset>
      <fieldset v-if="task.zeit !== undefined" class="sr-gruppe">
        <legend>{{ zeitFrage }}</legend>
        <div class="sr-optionen">
          <label class="sr-option" :class="{ 'sr-an': zeit === 'gleichzeitig' }">
            <input
              type="radio"
              :name="`${id}-zeit`"
              value="gleichzeitig"
              :checked="zeit === 'gleichzeitig'"
              @change="waehleZeit('gleichzeitig')"
            />
            <span aria-hidden="true">●</span> {{ gleichzeitig }}
          </label>
          <label class="sr-option" :class="{ 'sr-an': zeit === 'vorzeitig' }">
            <input
              type="radio"
              :name="`${id}-zeit`"
              value="vorzeitig"
              :checked="zeit === 'vorzeitig'"
              @change="waehleZeit('vorzeitig')"
            />
            <span aria-hidden="true">●</span> {{ vorzeitig }}
          </label>
        </div>
      </fieldset>
    </div>
  </div>
</template>

<style scoped>
.sr-satz {
  font-size: 1.3rem;
  font-weight: 600;
}
.sr-gruppen {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.sr-gruppe {
  border: 1px solid var(--page-border);
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  margin: 0;
  min-width: 0;
}
.sr-gruppe legend {
  padding: 0 0.25rem;
  font-weight: 600;
}
.sr-wort {
  font-size: 1.15rem;
  margin: 0 0 0.25rem;
}
.sr-optionen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.sr-option {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0 0.6rem;
  border: 1px solid var(--page-border);
  border-radius: 6px;
  background: var(--page-background);
  cursor: pointer;
}
.sr-option > span[aria-hidden="true"] {
  color: var(--page-border);
}
.sr-an {
  border: 2px solid var(--page-accent);
}
.sr-an > span[aria-hidden="true"] {
  color: var(--page-accent);
}
.sr-option input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.sr-option:focus-within {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}
</style>
