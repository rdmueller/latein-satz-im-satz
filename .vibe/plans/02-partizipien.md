---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: partizipien

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Lernende erkennen Partizipien als „Doppelwesen“ (Verbseite und Adjektivseite) und als weiteren Satz im Satz: Sie bilden PPP und PPA, finden beim Participium coniunctum das Bezugswort (KNG), bestimmen das Zeitverhältnis (PPP vorzeitig, PPA gleichzeitig), erkennen den Ablativus absolutus (auch nominal) und wählen aus dem Übersetzungsfächer eine passende Übersetzung.

## Key decisions

- Inkrement 7-8 = Kapitel 2–4 aus #534 (Auftrag des Creators); Branch `increment/7-8` (vom Creator vorgegeben statt `increment/<NN>-…`).
- Zuerst `lernapps update` (Creator): tooling 0.21.1 → 0.26.2, app-templates 0.36.0 → 0.41.1; `lernapps check` danach ohne neue Befunde. Neu im README: Tabellen scrollen seitlich, Bildquellen mit `author` – für dieses Inkrement ohne Folgen.
- Je Kapitel eine eigene Wiederholungsseite „Das brauchst du hier“ (die Voraussetzungen unterscheiden sich je Kapitel) (guess).
- Komponenten erweitern statt neu bauen: `SatzBild` bekommt einen allgemeinen Baustein (Name, Frage, Kern-Rolle, Andockstelle Kern oder Bezugswort), `SatzRollen` eigene Meldungen je Fehlpaar (soll/ist). Alte Seiten bleiben unverändert (guess).
- Geschichte (Creator): Aulus (13), Flavia (12), ein Jahr später, Briefe auf Wachstafeln, Ort neutral; nichts gegen Kap. 1 (Elefanten bei Laurentum gehalten), keine erfundenen Details zu Spielen oder Städten.
- Rolle `partizip`: Farbe magenta, Linie dick (nicht Grün – für #536 reserviert –, keine Farbe von #532); `ablativsubjekt` blau einfach, im Text „Nomen im Ablativ“ (Creator).
- Übersetzungsfächer: beim Abl. abs. kein Relativsatz (kein Bezugswort im Hauptsatz), der Fächer zeigt das; beim PPA zusätzlich modal („indem, wobei“) (Creator).
- PPA-Formen: laudāns, -antis; monēns; regēns; capiēns; audiēns, -ientis; Abl. Sg. -e als Partizip, -ī als Adjektiv; Gen. Pl. -ium; Nom./Akk. Pl. n. -ia – beides nennen (Creator).
- Regel 96: Selbsteinschätzungs-Aufgaben ohne Wortblock, Glossen und Übersetzung der Seite lösbar. Neue Regel `exercise-needs-the-page` (keine absurden Ablenker, keine Lösung aus dem Alltag) – auch die AcI-Seiten darauf prüfen (guess: absurde Optionen wie „Das Wasser trinkt den Elefanten“ ersetzen).
- Nach dem Merge der Kapitel: ein Prüfer über alle Seiten auf gleiche Begriffe, Rollenfarben und Fächer (Creator).
- grades im Katalogeintrag danach [6, 7, 8, 9] (Creator). Titel „Satz im Satz: AcI und Partizipien“ (Creator: einverstanden).

## Notes

### Kompetenzen (Karte `map/latein.yaml`, gelesen 2026-12-13, unverändert)

- Kap. 2 „Das Partizip Perfekt Passiv“ (`ppp-pc`):
  - `ppp` (formenlehre) – „Ich kann das Partizip Perfekt Passiv (PPP) bilden und als Adjektiv der a- und o-Deklination erkennen, zum Beispiel vocatus, -a, -um.“ req stammformen, adjektive-a-o-deklination.
  - `participium-coniunctum` – „… ein Participium coniunctum mit PPP erkennen, sein Bezugswort finden und es als vorzeitig übersetzen.“ req ppp, kng-kongruenz.
  - `attributives-partizip` – „… ein Partizip als Attribut erkennen und mit einem Relativsatz übersetzen.“ req ppp, attribut.
  - `partizip-uebersetzen` – „… ein Partizip auf verschiedene Weisen übersetzen: wörtlich, als Relativsatz, als Adverbialsatz, mit Präposition oder beigeordnet.“ req participium-coniunctum, adverbialsaetze-indikativ.
- Kap. 3 „Das Partizip Präsens Aktiv“ (`ppa`):
  - `partizip-praesens` (formenlehre) – „… das PPA wie vocans, vocantis bilden und erkennen.“ req adjektive-dritte-deklination, praesens-konsonantische-und-i-konjugation.
  - `pc-gleichzeitig` – „… ein Participium coniunctum mit PPA erkennen und als gleichzeitig übersetzen.“ req participium-coniunctum, partizip-praesens.
- Kap. 4 „Der Ablativus absolutus“ (`abl-abs`):
  - `ablativus-absolutus` – „… erkennen, das Zeitverhältnis bestimmen und ihn mit einem Nebensatz oder einer Präposition übersetzen.“ req partizip-uebersetzen, pc-gleichzeitig, ablativ-funktionen.
  - `nominaler-ablativus-absolutus` – „… wie Cicerone consule erkennen und übersetzen.“ req ablativus-absolutus.

### Seitenplan (11 neue Seiten)

| Kap. | Datei | Kompetenz |
|---|---|---|
| 2 | `ppp-pc/das-brauchst-du` | recap: latein/stammformen, latein/adjektive-a-o-deklination, latein/kng-kongruenz, latein/attribut, latein/adverbialsaetze-indikativ |
| 2 | `ppp-pc/ppp` | `ppp` |
| 2 | `ppp-pc/participium-coniunctum` | `participium-coniunctum` |
| 2 | `ppp-pc/attributives-partizip` | `attributives-partizip` |
| 2 | `ppp-pc/partizip-uebersetzen` | `partizip-uebersetzen` |
| 3 | `ppa/das-brauchst-du` | recap: latein/adjektive-dritte-deklination, latein/praesens-konsonantische-und-i-konjugation |
| 3 | `ppa/partizip-praesens` | `partizip-praesens` |
| 3 | `ppa/pc-gleichzeitig` | `pc-gleichzeitig` |
| 4 | `abl-abs/das-brauchst-du` | recap: latein/ablativ-funktionen |
| 4 | `abl-abs/ablativus-absolutus` | `ablativus-absolutus` |
| 4 | `abl-abs/nominaler-ablativus-absolutus` | `nominaler-ablativus-absolutus` |

Voraussetzungen live geübt in: #531 latein-konjugation (`stammformen/stammformen`, Präsens), #529 latein-deklination (`stamm-und-endung/adjektive-a-o-deklination`, `adjektive-und-adverbien/adjektive-dritte-deklination`), #532 latein-saetze (`zusammen/attribut`, `zusammen/kng-kongruenz`, `satz-im-satz/adverbialsaetze-indikativ`), #533 latein-faelle (`kasus/ablativ-funktionen`).

### Didaktik

- „Doppelwesen“: Das Partizip hat eine Verbseite (Stamm, Zeit, Aktiv/Passiv, eigene Objekte) und eine Adjektivseite (Endung nach KNG wie bonus bzw. wie ingens). Bild: eine Karte mit zwei Hälften.
- Satz im Satz: Das PC ist ein Baustein mit eigenem Kern (dem Partizip), der als adverbiale Bestimmung an den Kern andockt, aber über KNG an seinem Bezugswort hängt (im SatzBild: Pfeil/Etikett „hängt an …“). Das attributive Partizip dockt am Nomen an (Attribut). Der Abl. abs. ist ein Baustein mit eigenem „Subjekt“ (Nomen im Ablativ) und eigenem „Prädikat“ (Partizip), ohne Bezugswort im Hauptsatz.
- Zeitleiste wächst: PPP vorzeitig, PPA gleichzeitig (wie Inf. Perfekt/Präsens im AcI); „nachher“ bleibt grau bis Kap. 5.
- Übersetzungsfächer wächst: wörtlich, Relativsatz, Adverbialsatz (nachdem/weil/obwohl bzw. während/als), Präpositionalausdruck (nach, wegen, trotz, bei), Beiordnung (und dann/und deshalb).
- Fehler, die die Rückmeldungen abfangen: PPP aktiv übersetzen („der gerufen habende“ statt „gerufen worden“); Partizip auf das nächste Nomen statt aufs KNG-Bezugswort beziehen; PPP gleichzeitig übersetzen; Abl. abs. als Mittel/Grund-Ablativ eines Einzelworts lesen; im Abl. abs. ein Bezugswort im Hauptsatz suchen; Sinnrichtung (temporal/kausal/konzessiv) gegen den Zusammenhang wählen.

### Umfang

- Drin: PPP und PPA (alle Konjugationen, PPA-Deklination wie ingens, Abl. Sg. -e beim Partizip im Abl. abs.), PC, attributives Partizip, Übersetzungsfächer, Abl. abs. mit PPP und PPA, nominaler Abl. abs. (Cicerōne cōnsule; mit Substantiv oder Adjektiv).
- Nicht drin: Perfekt Passiv (PPP + esse, #531 Passiv), PFA und Nachzeitigkeit (Kap. 5, 9-10), nd-Formen (Kap. 6), Deponentien, substantiviertes Partizip (nur als Hinweis, guess).
- Formen nur aus #529 (bis Kap. 3), #530 Kap. 1, #531 (bis Kap. 4), #532, #533; neue Vokabeln mit Bedeutung; Makrons; Längen in Wiktionary prüfen.

### Quellen

- Karte `map/latein.yaml` (lernapps/apps), gelesen.
- Schwester-Apps live: latein-deklination, latein-konjugation, latein-saetze, latein-faelle (Seitenliste geprüft).
- Zweitquellen beim Schreiben: Wikipedia „Participium coniunctum“, „Ablativus absolutus“ (de) – unchecked.
- Längen: Wiktionary je Lemma – beim Schreiben, unchecked.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Go für Recherche und Plan: Geschichte einverstanden (Aulus 13, Flavia 12, ein Jahr später, Briefe auf Wachstafeln, Ort neutral, nichts gegen Kap. 1, keine erfundenen Details zu Spielen oder Städten). Zuschnitt 11 Seiten, drei Wiederholungsseiten, Sub-Agents für Kap. 3 und 4, alles in diesem Inkrement; danach ein Prüfer über alle Seiten auf gleiche Begriffe, Rollenfarben und Fächer. PPA-Formen und Abl./Gen./Nom.-Akk.-Endungen beide nennen; beim Abl. abs. kein Relativsatz im Fächer; beim PPA modal; im Text ‚Nomen im Ablativ‘; Partizip-Farbe nicht Grün und keine #532-Farbe; Titel einverstanden; Regel 96 und exercise-needs-the-page einhalten.

### Answers

- „Go für das Inkrement 7-8 … Inhalt: die 7-8-Kompetenzen der Lernlandkarte, die #534 zugeordnet sind (Partizipien u. a.) … schlage mir den Zuschnitt am Checkpoint Recherche/Plan vor.“
- „Gemeinsame Regeln gelten weiter (inkl. Regel 96: Selbsteinschätzung ohne Wortblock lösbar; Schulregel ‚v wie w‘). grades danach [6,7,8,9].“
- „Checkpoints wie gehabt: Plan, Musterseite, Veröffentlichen. Merge macht der Mensch.“
- Aus #534: „Partizipien sind ‚Doppelwesen‘ (Verbseite und Adjektivseite)“; „Zeitleiste … und Übersetzungsfächer (dass-Satz, Relativsatz, Adverbialsatz, Beiordnung, Präpositionalausdruck) wachsen mit“; Kap. 2–4 mit den Bausteinen wie oben.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Go für Recherche und Plan, mit diesen Hinweisen (siehe Antwort zur Recherche).

### Content method

- Seitenaufbau, Muster und Meldungsstil wie im Content-Guide (einstieg → erklaerung → woerter → uebung → weiter; Meldung = Regel + Frage; `(dass |)`-Technik entsprechend für Varianten in `source`; Schreibaufgaben `accents: ok`).
- `SatzBild` (erweitert): Prop `baustein` { name, frage, kernRolle, dockt: kern | bezug, bezug (Index des Bezugsworts), bezugText }. PC: Kasten „Partizip – ein Satz im Satz“ dockt als adverbiale Bestimmung (orange) an den Kern; über dem Kasten „hängt am Bezugswort: Aulus (Nom. Sg. m.)“; Kern des Kastens = Partizip (rot doppelt). Attributives Partizip: Kasten dockt am Nomen an (Attribut, violett gewellt). Abl. abs.: Kasten mit eigenem „Subjekt“ (Nomen im Ablativ, blau) und Kern (Partizip), dockt als Adverbiale an, kein Bezugswort. Lernhandlung: Schritt für Schritt – Kern, Bausteine, Partizip und Bezugswort (KNG prüfen), Übersetzung mit Fächer.
- `ZeitLeiste`: unverändert; PPP vorzeitig, PPA gleichzeitig; im Abl. abs. beides.
- `SatzRollen` (erweitert): neue Rollen `partizip`, `attribut`, `ablativsubjekt`; eigene Meldungen je Fehlpaar (soll/ist), z. B. Partizip als Kern, Bezugswort falsch. Zeitfrage wie im AcI.
- Neu als Muster (mit Beispiel in den Guide): „Doppelwesen-Karte“ als Tabelle (Verbseite | Adjektivseite) statt Komponente; „Bezugswort finden“ als single-choice mit Begründung über KNG; „Sinnrichtung wählen“ (temporal/kausal/konzessiv) als matching oder language-task choice auf der deutschen Seite (Subjunktion nachdem/weil/obwohl – Ablenker nur wo im Deutschen falsch, sonst über Lateinisches).
- Voraussetzungen ohne eigene Seite: je Kapitel eine Wiederholungsseite (siehe Notes), ohne Setting.
- Geschichte (guess): Ein Jahr später; Aulus (jetzt 13) begleitet den Wärter, der den Elefanten zu Spielen in eine andere Stadt bringt, und schreibt Flavia (12) Briefe auf Wachstafeln. Jede Seite: ein Brief; Ort neutral („eine Stadt im Süden“).
- Kap. 3 und 4 schreiben Sub-Agents nach der freigegebenen Musterseite, je in eigenem Worktree und Kapitelordner, mit dem Slice-Brief, Guide und Musterseite als Vorlage; ich merge, ergänze die gemeinsamen Dateien und lasse beide Prüfer laufen.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Komponenten erweitern (selbst): SatzBild mit allgemeinem Baustein (Name, Frage, Kern-Rolle, Andockstelle Kern/Bezugswort, Bezugswort-Etikett), SatzRollen mit eigenen Meldungen je Fehlpaar, neue Rollen (partizip, attribut, ablativ-subjekt) in rollen.yaml; Tests; alte Seiten unverändert
- [x] Kap. 2 Wiederholungsseite ppp-pc/das-brauchst-du (selbst)
- [x] Slice participium-coniunctum: Musterseite ppp-pc/participium-coniunctum (selbst; vorher ppp-pc/ppp, weil die Musterseite das PPP braucht)
- [x] Slice ppp: Seite ppp-pc/ppp (selbst, vor der Musterseite)
- [x] Slice attributives-partizip: Seite ppp-pc/attributives-partizip (selbst)
- [x] Slice partizip-uebersetzen: Seite ppp-pc/partizip-uebersetzen mit Übersetzungsfächer (selbst)
- [x] Kap. 3 (Wiederholung, partizip-praesens, pc-gleichzeitig): Sub-Agent A in eigenem Worktree, Kapitelordner src/ppa/ allein; ich ergänze app.yaml und rollen.yaml
- [x] Kap. 4 (Wiederholung, ablativus-absolutus, nominaler-ablativus-absolutus): Sub-Agent B in eigenem Worktree, Kapitelordner src/abl-abs/ allein; nach Kap. 3 gemergt
<!-- tasks: slices (8 added): one per competency, as written in Plan -->
- [x] **Checkpoint:** the pattern page, after the first slice. A slice in a pattern the app already has: show it to
      the creator and go on. A new pattern: load skill `lernapps-learner-check`, do its learner check, fix what it
      finds, then ask the creator whether the others may follow it, and wait.
      Creator: Ja, die übrigen Seiten und Kap. 3–4 dürfen diesem Muster folgen. Zwei Korrekturen überall: PPP-Merke ‚Ein PPP mit passiver Bedeutung bilden in der Regel Verben, die ein Akkusativobjekt haben können.‘ und alle ‚nur/immer/alle‘ prüfen; Sinnrichtung im PC-Kasten offen halten. Abgeschnittenen Dropdown in Funde an Tooling. Ein Prüfer über alle Seiten am Ende.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Übungs-Ids unverändert; geänderte Übungen (aa-rollen, naa-rollen, pcg-zuordnen) bleiben ohne Seite verständlich, Build prüft die Selbsteinschätzung) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
