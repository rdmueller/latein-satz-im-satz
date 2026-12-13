<script setup lang="ts">
// A word or word group with the mark of its role: colour and line together (see RollenWort.ts).
import { computed } from "vue";
import { klassen } from "./RollenWort.ts";

const props = defineProps<{
  /** The word or word group. */
  text: string;
  /** The colour of the role, an id of RollenWort.ts. @verbatim */
  farbe: string;
  /** The line of the role, an id of RollenWort.ts. @verbatim */
  linie: string;
  /** Whether the word shows without its mark (true: the plain word). */
  blank?: boolean;
}>();
const cls = computed(() => (props.blank ? [] : klassen(props.farbe, props.linie)));
</script>

<template>
  <span class="rw" :class="cls">{{ text }}</span>
</template>

<style scoped>
.rw {
  --rw-rot: #b3132a;
  --rw-blau: #1d5bbf;
  --rw-gruen: #23803a;
  --rw-tuerkis: #0b7f86;
  --rw-orange: #b65a00;
  --rw-violett: #7a3fb0;
  --rw-magenta: #b0177a;
  --rw-grau: #6b6b6b;
  text-underline-offset: 0.3em;
  text-decoration-thickness: 2px;
  text-decoration-skip-ink: none;
  padding: 0 0.05em;
}
@media (prefers-color-scheme: dark) {
  .rw {
    --rw-rot: #ff7b8a;
    --rw-blau: #8bb8ff;
    --rw-gruen: #7dd88f;
    --rw-tuerkis: #6fd6dc;
    --rw-orange: #ffb766;
    --rw-violett: #c9a2ff;
    --rw-magenta: #ff8ad0;
    --rw-grau: #b0b0b0;
  }
}
.rw-farbe-rot {
  --rw-c: var(--rw-rot);
}
.rw-farbe-blau {
  --rw-c: var(--rw-blau);
}
.rw-farbe-gruen {
  --rw-c: var(--rw-gruen);
}
.rw-farbe-tuerkis {
  --rw-c: var(--rw-tuerkis);
}
.rw-farbe-orange {
  --rw-c: var(--rw-orange);
}
.rw-farbe-violett {
  --rw-c: var(--rw-violett);
}
.rw-farbe-magenta {
  --rw-c: var(--rw-magenta);
}
.rw-farbe-grau {
  --rw-c: var(--rw-grau);
}
.rw-linie-doppelt {
  text-decoration: underline double var(--rw-c);
  font-weight: 700;
}
.rw-linie-einfach {
  text-decoration: underline solid var(--rw-c);
}
.rw-linie-gestrichelt {
  text-decoration: underline dashed var(--rw-c);
}
.rw-linie-gepunktet {
  text-decoration: underline dotted var(--rw-c);
  text-decoration-thickness: 3px;
}
.rw-linie-gewellt {
  text-decoration: underline wavy var(--rw-c);
}
.rw-linie-strichpunktiert {
  padding-bottom: 0.2em;
  background-image: repeating-linear-gradient(
    90deg,
    var(--rw-c) 0 8px,
    transparent 8px 11px,
    var(--rw-c) 11px 13px,
    transparent 13px 16px
  );
  background-size: 100% 2px;
  background-position: 0 100%;
  background-repeat: no-repeat;
}
.rw-linie-dick {
  text-decoration: underline solid var(--rw-c);
  text-decoration-thickness: 5px;
  font-weight: 700;
}
.rw-linie-rahmen {
  border: 2px solid var(--rw-c);
  border-radius: 4px;
  padding: 0 0.25em;
  font-weight: 700;
}
.rw-linie-keine {
  color: inherit;
}
</style>
