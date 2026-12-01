<script setup lang="ts">
// The time line ("Zeitleiste") of this app: per sentence a line from earlier to later. The red mark is the time of
// the core (Kern), the predicate of the main clause; the action of the AcI stands before it (vorzeitig) or on it
// (gleichzeitig). The zone "nachher" is grey and empty. Several lines one below the other compare a core today with
// a core in the past.
import { zonen } from "./ZeitLeiste.ts";

defineOptions({ nojs: "caption" });

defineProps<{
  /** The lines, one below the other. heute: the core lies in the past, so "today" is marked at the right. */
  leisten: { titel: string; kern: string; heute?: boolean; handlungen: { text: string; zeit: string }[] }[];
  /** The labels. */
  texte: { vorher: string; kern: string; nachher: string; nachherLeer: string; heute: string; legende: string };
}>();
</script>

<template>
  <div class="zl">
    <div v-for="(l, i) in leisten" :key="i" class="zl-leiste">
      <p class="zl-titel">{{ l.titel }}</p>
      <div class="zl-zonen" :class="{ 'zl-mit-heute': l.heute }">
        <div class="zl-zone">
          <span class="zl-zonenname">{{ texte.vorher }}</span>
          <span v-for="(h, j) in zonen(l.handlungen)[0]" :key="j" class="zl-handlung">● {{ h.text }}</span>
        </div>
        <div class="zl-zone zl-kernzone">
          <span class="zl-zonenname">{{ texte.kern }}</span>
          <span class="zl-kern">▮ {{ l.kern }}</span>
          <span v-for="(h, j) in zonen(l.handlungen)[1]" :key="j" class="zl-handlung">● {{ h.text }}</span>
        </div>
        <div class="zl-zone zl-nachher">
          <span class="zl-zonenname">{{ texte.nachher }}</span>
          <span class="zl-leer">{{ texte.nachherLeer }}</span>
        </div>
        <div v-if="l.heute" class="zl-zone zl-heute">
          <span class="zl-zonenname">{{ texte.heute }}</span>
        </div>
      </div>
      <div class="zl-pfeil" aria-hidden="true"></div>
    </div>
    <p class="zl-legende">{{ texte.legende }}</p>
  </div>
</template>

<style scoped>
.zl {
  --zl-rot: #b3132a;
  --zl-blau: #1d5bbf;
  border: 1px solid var(--page-border);
  border-radius: 8px;
  padding: 0.75rem;
  background: var(--page-surface);
  color: var(--page-text);
}
@media (prefers-color-scheme: dark) {
  .zl {
    --zl-rot: #ff7b8a;
    --zl-blau: #8bb8ff;
  }
}
.zl-leiste + .zl-leiste {
  margin-top: 1rem;
}
.zl-titel {
  font-weight: 700;
  margin: 0 0 0.4rem;
}
.zl-zonen {
  display: grid;
  grid-template-columns: 1fr 1fr 0.8fr;
  gap: 0.25rem;
}
.zl-mit-heute {
  grid-template-columns: 1fr 1fr 0.7fr 0.5fr;
}
.zl-zone {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.4rem;
  border-radius: 6px;
  background: var(--page-background);
  min-width: 0;
  overflow-wrap: break-word;
  hyphens: auto;
}
.zl-kernzone {
  border: 2px solid var(--zl-rot);
}
.zl-nachher {
  border: 1px dashed var(--page-muted);
  background: var(--page-surface);
}
.zl-heute {
  border-left: 3px solid var(--page-text);
}
.zl-zonenname {
  font-size: 0.8rem;
  color: var(--page-muted);
}
.zl-kern {
  color: var(--zl-rot);
  font-weight: 700;
}
.zl-handlung {
  color: var(--zl-blau);
  font-weight: 600;
}
.zl-leer {
  font-size: 0.8rem;
  color: var(--page-muted);
}
.zl-pfeil {
  height: 0;
  margin: 0.4rem 0.6rem 0 0;
  border-top: 2px solid var(--page-text);
  position: relative;
}
.zl-pfeil::after {
  content: "";
  position: absolute;
  right: -0.6rem;
  top: -0.45rem;
  border: 0.4rem solid transparent;
  border-left: 0.6rem solid var(--page-text);
}
@media (max-width: 30rem) {
  .zl-zonen,
  .zl-mit-heute {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .zl-zone {
    position: relative;
    margin-bottom: 1.1rem;
  }
  .zl-zone:not(:last-child)::after {
    content: "▼";
    position: absolute;
    left: 50%;
    bottom: -1.15rem;
    transform: translateX(-50%);
    font-size: 0.8rem;
    color: var(--page-text);
  }
  .zl-zone:last-child {
    margin-bottom: 0;
  }
  .zl-pfeil {
    display: none;
  }
}
.zl-legende {
  font-size: 0.85rem;
  color: var(--page-muted);
  margin: 0.6rem 0 0;
}
</style>
