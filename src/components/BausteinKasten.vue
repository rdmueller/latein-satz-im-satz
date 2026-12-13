<script setup lang="ts">
// The box of a building block with a core of its own inside the sentence diagram (SatzBild.vue): its question, its
// name, an optional label (the word it hangs on), and, from its step on, its core and its other groups.
import RollenWort from "./RollenWort.vue";
import { randKlasse } from "./BausteinKasten.ts";

defineProps<{
  /** The question with which the block docks. */
  frage: string;
  /** The name of the block, e.g. "AcI – ein Satz im Satz". */
  name: string;
  /** A label, e.g. "hängt am Bezugswort: elephantum". */
  etikett?: string;
  /** The colour of the docking role. @verbatim */
  farbe: string;
  /** The words of the block as one text, shown before its inside opens. */
  woerter: string;
  /** Whether the inside (core and groups) shows. */
  offen: boolean;
  /** The label of the core, e.g. "Kern des AcI". */
  kernName: string;
  /** The core: its text, colour and line. */
  kern?: { text: string; farbe: string; linie: string };
  /** The other groups of the block: text, role name, question, colour and line. */
  rest: { text: string; name: string; frage: string; farbe: string; linie: string }[];
}>();
</script>

<template>
  <div class="bk" :class="randKlasse(farbe)">
    <span class="bk-frage">{{ frage }}</span>
    <span class="bk-name">{{ name }}</span>
    <span v-if="etikett" class="bk-etikett">▲ {{ etikett }}</span>
    <span v-if="!offen" lang="la" class="bk-woerter">{{ woerter }}</span>
    <template v-else>
      <div v-if="kern" class="bk-kern">
        <span class="bk-frage">{{ kernName }}:</span>
        <RollenWort lang="la" :text="kern.text" :farbe="kern.farbe" :linie="kern.linie" />
      </div>
      <ul v-if="rest.length" class="bk-liste">
        <li v-for="(a, j) in rest" :key="j" class="bk-teil" :class="randKlasse(a.farbe)">
          <span class="bk-frage">{{ a.name }} – {{ a.frage }}</span>
          <RollenWort lang="la" :text="a.text" :farbe="a.farbe" :linie="a.linie" />
        </li>
      </ul>
    </template>
  </div>
</template>

<style scoped>
.bk {
  --bk-rot: #b3132a;
  --bk-blau: #1d5bbf;
  --bk-gruen: #23803a;
  --bk-tuerkis: #0b7f86;
  --bk-orange: #b65a00;
  --bk-violett: #7a3fb0;
  --bk-magenta: #b0177a;
  --bk-grau: #6b6b6b;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  border: 2px dashed var(--bk-c, var(--bk-grau));
  border-radius: 8px;
  padding: 0.4rem 0.6rem;
  background: var(--page-background);
  font-size: 1.1rem;
}
@media (prefers-color-scheme: dark) {
  .bk {
    --bk-rot: #ff7b8a;
    --bk-blau: #8bb8ff;
    --bk-gruen: #7dd88f;
    --bk-tuerkis: #6fd6dc;
    --bk-orange: #ffb766;
    --bk-violett: #c9a2ff;
    --bk-magenta: #ff8ad0;
    --bk-grau: #b0b0b0;
  }
}
.bk-rand-rot {
  --bk-c: var(--bk-rot);
}
.bk-rand-blau {
  --bk-c: var(--bk-blau);
}
.bk-rand-gruen {
  --bk-c: var(--bk-gruen);
}
.bk-rand-tuerkis {
  --bk-c: var(--bk-tuerkis);
}
.bk-rand-orange {
  --bk-c: var(--bk-orange);
}
.bk-rand-violett {
  --bk-c: var(--bk-violett);
}
.bk-rand-magenta {
  --bk-c: var(--bk-magenta);
}
.bk-rand-grau {
  --bk-c: var(--bk-grau);
}
.bk-name {
  font-size: 0.95rem;
  font-weight: 700;
}
.bk-etikett {
  font-size: 0.9rem;
}
.bk-frage {
  font-size: 0.85rem;
  color: var(--page-muted);
}
.bk-kern {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  border: 3px double var(--page-text);
  border-radius: 8px;
  padding: 0.4rem 0.6rem;
  width: fit-content;
  margin-top: 0.25rem;
}
.bk-liste {
  list-style: none;
  margin: 0.5rem 0 0 0.25rem;
  padding: 0 0 0 0.75rem;
  border-left: 2px solid var(--page-text);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.bk-teil {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  border: 2px solid var(--bk-c, var(--bk-grau));
  border-radius: 8px;
  padding: 0.4rem 0.6rem;
}
.bk-teil.bk-rand-gruen {
  border-style: dashed;
}
.bk-teil.bk-rand-tuerkis {
  border-style: dotted;
}
</style>
