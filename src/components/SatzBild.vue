<script setup lang="ts">
// The sentence diagram ("Satzbild") of this app, in the form of latein-saetze (#532): on top the Latin sentence with a
// line per role, below the core (Kern) and the building blocks that dock onto it with their question. The AcI is one
// building block, an indented box with a core of its own (the predicate infinitive) and its subject accusative. The
// learner goes through it step by step: sentence, core, building blocks, inside the AcI, translation.
import { computed, ref } from "vue";
import RollenWort from "./RollenWort.vue";
import { rolle as findeRolle } from "./RollenWort.ts";
import { aciGruppen, aciKern, aciPosition, bausteine, fuellen, kern, LETZTER, markiert, sichtbar } from "./SatzBild.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  /** The roles, from src/data/rollen.yaml. */
  rollen: { id: string; name: string; kurz: string; frage: string; farbe: string; linie: string }[];
  /** The Latin sentence as word groups in order, each with its role id; imAci marks the groups of the AcI. */
  satz: { text: string; rolle: string; imAci?: boolean }[];
  /** The question with which the AcI docks onto the core, e.g. "Wen oder was sagt der Händler?". */
  aciFrage: string;
  /** The German translation. */
  deutsch: string;
  /** Further ways to translate (the translation fan), shown with the translation. */
  faecher?: { name: string; text: string }[];
  /** A pointer shown with the translation, e.g. "sē zeigt auf Aulus". */
  zeiger?: string;
  /** What each of the five steps shows, one sentence each: sentence, core, building blocks, inside the AcI, translation. */
  schritte: string[];
  /** The texts of the controls and labels. */
  texte: {
    weiter: string;
    vorn: string;
    schritt: string;
    kern: string;
    aci: string;
    aciKern: string;
    deutsch: string;
    faecher: string;
    legende: string;
  };
}>();

const n = ref(0);
const m = LETZTER + 1;
const s = computed(() => sichtbar(n.value));
const k = computed(() => kern(props.satz));
const ak = computed(() => aciKern(props.satz));
const aciRest = computed(() => aciGruppen(props.satz).filter((g) => g !== ak.value));
const pos = computed(() => aciPosition(props.satz));
// the building blocks of the main clause, with the AcI block where its first word stands
const eintraege = computed(() => {
  const list: { aci: boolean; g?: (typeof props.satz)[number] }[] = bausteine(props.satz).map((g) => ({
    aci: false,
    g,
  }));
  if (pos.value >= 0) list.splice(pos.value, 0, { aci: true });
  return list;
});
const aciText = computed(() =>
  aciGruppen(props.satz)
    .map((g) => g.text)
    .join(" "),
);
const r = (id: string) => findeRolle(props.rollen, id);
const f = (id: string) => r(id)?.farbe ?? "grau";
const l = (id: string) => r(id)?.linie ?? "keine";
// the sentence line in segments: runs of groups inside or outside the AcI
const segmente = computed(() => {
  const out: { aci: boolean; gruppen: typeof props.satz }[] = [];
  for (const g of props.satz) {
    const last = out[out.length - 1];
    if (last && last.aci === Boolean(g.imAci)) last.gruppen.push(g);
    else out.push({ aci: Boolean(g.imAci), gruppen: [g] });
  }
  return out;
});
const legende = computed(() => {
  const ids = new Set<string>();
  for (const g of props.satz) if (markiert(g, props.satz, n.value)) ids.add(g.rolle);
  if (s.value.bausteine && pos.value >= 0) {
    ids.add("aci");
    ids.add("akkobjekt");
  }
  return props.rollen.filter((x) => ids.has(x.id));
});
const status = computed(() => `${fuellen(props.texte.schritt, n.value + 1, m)}: ${props.schritte[n.value] ?? ""}`);

function weiter(): void {
  if (n.value < LETZTER) n.value += 1;
}
function vorn(): void {
  n.value = 0;
}
</script>

<template>
  <div class="sb">
    <p class="sb-zeile" lang="la">
      <template v-for="(seg, i) in segmente" :key="i">
        <span v-if="seg.aci" class="sb-klammer" :class="{ 'sb-klammer-an': s.bausteine }">
          <template v-for="(g, j) in seg.gruppen" :key="j">
            <RollenWort :text="g.text" :farbe="f(g.rolle)" :linie="l(g.rolle)" :blank="!markiert(g, satz, n)" />{{
              j < seg.gruppen.length - 1 ? " " : ""
            }}
          </template>
        </span>
        <template v-else>
          <template v-for="(g, j) in seg.gruppen" :key="j">
            <RollenWort :text="g.text" :farbe="f(g.rolle)" :linie="l(g.rolle)" :blank="!markiert(g, satz, n)" />{{
              j < seg.gruppen.length - 1 ? " " : ""
            }}
          </template> </template
        >{{ i < segmente.length - 1 ? " " : "" }}
      </template>
    </p>

    <div v-if="s.kern && k" class="sb-baum">
      <div class="sb-kasten sb-kern">
        <span class="sb-etikett">{{ texte.kern }}:</span>
        <RollenWort lang="la" :text="k.text" :farbe="f(k.rolle)" :linie="l(k.rolle)" />
      </div>
      <ul v-if="s.bausteine" class="sb-liste">
        <template v-for="(e, i) in eintraege" :key="i">
          <li v-if="e.aci" class="sb-kasten sb-aci">
            <span class="sb-frage">{{ aciFrage }}</span>
            <span class="sb-aci-name">{{ texte.aci }}</span>
            <span v-if="!s.aci" lang="la" class="sb-aci-woerter">{{ aciText }}</span>
            <template v-else>
              <div v-if="ak" class="sb-kasten sb-kern sb-innen">
                <span class="sb-etikett">{{ texte.aciKern }}:</span>
                <RollenWort lang="la" :text="ak.text" :farbe="f(ak.rolle)" :linie="l(ak.rolle)" />
              </div>
              <ul v-if="aciRest.length" class="sb-liste sb-innen-liste">
                <li
                  v-for="(a, j) in aciRest"
                  :key="j"
                  class="sb-kasten"
                  :class="`sb-rand-${r(a.rolle)?.farbe ?? 'grau'}`"
                >
                  <span class="sb-frage">{{ r(a.rolle)?.name }} – {{ r(a.rolle)?.frage }}</span>
                  <RollenWort lang="la" :text="a.text" :farbe="f(a.rolle)" :linie="l(a.rolle)" />
                </li>
              </ul>
            </template>
          </li>
          <li v-else-if="e.g" class="sb-kasten" :class="`sb-rand-${r(e.g.rolle)?.farbe ?? 'grau'}`">
            <span class="sb-frage">{{ r(e.g.rolle)?.frage }}</span>
            <RollenWort lang="la" :text="e.g.text" :farbe="f(e.g.rolle)" :linie="l(e.g.rolle)" />
          </li>
        </template>
      </ul>
    </div>

    <div v-if="s.deutsch" class="sb-deutsch">
      <p>
        <strong>{{ texte.deutsch }}</strong> {{ deutsch }}
      </p>
      <template v-if="faecher && faecher.length">
        <p class="sb-faecher-titel">{{ texte.faecher }}</p>
        <ul class="sb-faecher">
          <li v-for="(f, i) in faecher" :key="i">
            <span class="sb-fach">{{ f.name }}</span> {{ f.text }}
          </li>
        </ul>
      </template>
      <p v-if="zeiger" class="sb-zeiger">➜ {{ zeiger }}</p>
    </div>

    <p v-if="legende.length" class="sb-legende">
      <span>{{ texte.legende }}</span>
      <span v-for="x in legende" :key="x.id" class="sb-legende-eintrag">
        <RollenWort text="Abc" :farbe="x.farbe" :linie="x.linie" /> {{ x.name }}
      </span>
    </p>

    <div class="sb-steuerung">
      <button type="button" :disabled="n >= m - 1" @click="weiter">{{ texte.weiter }}</button>
      <button type="button" :disabled="n === 0" @click="vorn">{{ texte.vorn }}</button>
    </div>
    <p class="sb-status" aria-live="polite">{{ status }}</p>
  </div>
</template>

<style scoped>
.sb {
  --sb-rot: #b3132a;
  --sb-blau: #1d5bbf;
  --sb-gruen: #23803a;
  --sb-tuerkis: #0b7f86;
  --sb-orange: #b65a00;
  --sb-violett: #7a3fb0;
  --sb-grau: #6b6b6b;
  border: 1px solid var(--page-border);
  border-radius: 8px;
  padding: 0.75rem;
  background: var(--page-surface);
  color: var(--page-text);
}
@media (prefers-color-scheme: dark) {
  .sb {
    --sb-rot: #ff7b8a;
    --sb-blau: #8bb8ff;
    --sb-gruen: #7dd88f;
    --sb-tuerkis: #6fd6dc;
    --sb-orange: #ffb766;
    --sb-violett: #c9a2ff;
    --sb-grau: #b0b0b0;
  }
}
.sb-zeile {
  font-size: 1.35rem;
  line-height: 2.4;
  margin: 0 0 0.5rem;
}
.sb-klammer {
  display: inline-block;
  line-height: 1.6;
  border: 2px solid transparent;
  border-radius: 6px;
  padding: 0.1em 0.3em;
}
.sb-klammer-an {
  border-color: var(--sb-grau);
}
.sb-baum {
  margin: 0.5rem 0;
}
.sb-liste {
  list-style: none;
  margin: 0.5rem 0 0 0.75rem;
  padding: 0 0 0 0.75rem;
  border-left: 2px solid var(--page-text);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.sb-kasten {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  border: 2px solid var(--sb-grau);
  border-radius: 8px;
  padding: 0.4rem 0.6rem;
  background: var(--page-background);
  font-size: 1.1rem;
}
.sb-kern {
  flex-direction: row;
  align-items: baseline;
  gap: 0.5rem;
  border: 3px double var(--page-text);
  width: fit-content;
}
.sb-innen {
  margin-top: 0.25rem;
}
.sb-aci {
  border-color: var(--sb-gruen);
  border-style: dashed;
}
.sb-aci-name {
  font-size: 0.95rem;
  font-weight: 700;
}
.sb-innen-liste {
  margin-left: 0.25rem;
}
.sb-frage,
.sb-etikett {
  font-size: 0.85rem;
  color: var(--page-muted);
}
.sb-rand-rot {
  border-color: var(--sb-rot);
}
.sb-rand-blau {
  border-color: var(--sb-blau);
}
.sb-rand-gruen {
  border-color: var(--sb-gruen);
  border-style: dashed;
}
.sb-rand-tuerkis {
  border-color: var(--sb-tuerkis);
  border-style: dotted;
}
.sb-rand-orange {
  border-color: var(--sb-orange);
}
.sb-rand-violett {
  border-color: var(--sb-violett);
}
.sb-rand-grau {
  border-color: var(--sb-grau);
}
.sb-deutsch p {
  margin: 0.4rem 0;
}
.sb-faecher-titel {
  font-weight: 700;
}
.sb-faecher {
  margin: 0;
  padding-left: 1.2rem;
}
.sb-fach {
  font-weight: 700;
}
.sb-legende {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.9rem;
  font-size: 0.9rem;
  color: var(--page-muted);
}
.sb-legende-eintrag {
  color: var(--page-text);
}
.sb-steuerung {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
.sb-steuerung button {
  min-height: 44px;
  padding: 0 1rem;
  border: 2px solid var(--page-accent);
  border-radius: 6px;
  background: var(--page-background);
  color: var(--page-accent);
  font: inherit;
}
.sb-steuerung button:disabled {
  opacity: 0.5;
}
.sb-status {
  font-size: 0.95rem;
  margin: 0.5rem 0 0;
}
</style>
