---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { accessible: 1, checks-pass: 4 }
---

# Plan: latein-satz-im-satz, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-01. Explore, Plan, Code, Commit.*

## Goal

Lernende (Latein als 2. Fremdsprache, 1.–2. Lernjahr) erkennen den AcI als „Satz im Satz“: eine Klammer mit eigenem „Subjekt“ (Akkusativ) und eigenem „Prädikat“ (Infinitiv). Sie bestimmen das Zeitverhältnis (gleichzeitig, vorzeitig), übersetzen mit dass-Satz im richtigen deutschen Tempus und erklären, auf wen sē und suus im AcI zeigen.

## Key decisions

- Archetyp `explainer` (vom Orchestrator vor dem Start gesetzt): Lernende brauchen erst Erklärung und Satzbild, dann Übungen; kein Spiel, kein Modell, das sie frei bedienen.
- Einheiten-App `subject: latein` (Karte `explainerFocus: competency`), kein `strand`.
- Erste Version = nur Kapitel 1 „Der AcI“ (Richtstufe 5-6) mit `aci-gleichzeitig`, `aci-vorzeitig`, `reflexiv-im-aci`; Kapitel 2–4 später als `increment/7-8`, Kapitel 5–6 als `increment/9-10` (Auftrag des Creators).
- Kapitel 1 = 6 Seiten: Wiederholungsseite + 5 Lernseiten. `aci-gleichzeitig` und `aci-vorzeitig` bekommen je 2 Seiten (guess, Begründung unter Notes → Seitenplan).
- Drei Vue-Komponenten (SatzBild, ZeitLeiste, SatzRollen; SatzBild in HTML/CSS wie das Satzbild von #532: Satzzeile mit Linien je Rolle, darunter Kern und Bausteine mit Frage, AcI als eingerückter Kasten mit eigenem Kern = Prädikatsinfinitiv und Subjektsakkusativ, der ganze Kasten trägt die Rolle Akk.-Objekt; Rollen in `src/data/rollen.yaml` `{id,name,kurz,frage,farbe,linie}` wie #532, Auswahl „●“ + Farbe + Linie als Radiogruppe; Creator). Früher geplant: Zwei Vue-Komponenten, weil kein Block ein Satzbild mit Klammer zeichnen oder Satzglied-Rollen prüfen kann (`prefer-built-in-block`): `SatzBild` (Anzeige, Schritt für Schritt) und `SatzRollen` (Übung: jedem Wort seine Rolle geben). Beide so angelegt, dass Kapitel 2–6 neue Rollen (Partizip, Bezugswort, Ablativus absolutus, nd-Form) und Fächer-Plätze anbauen (guess).
- Bildsprache von #532 (latein-saetze) übernommen: Kern = Prädikat doppelt rot unterstrichen, Subjekt blau, Akkusativobjekt grün gestrichelt; der AcI ist ein eingerahmter Baustein, der wie der Nebensatz in #532 an den Kern andockt, aber ohne Subjunktion (guess).
- Geschichte: erfunden, Rom im 1. Jh. n. Chr.: Flavia (11) und ihr Cousin Aulus (12) verfolgen ein Gerücht – ein Elefant soll aus einem Gehege für die Spiele entlaufen sein (Ort ohne Beleg weggelassen, Creator). Alle Nachrichten kommen als „X sagt/glaubt/hört …“ – also als AcI (guess).
- Kein `scope`: die App hat keine `open-task` und folgt keinem Material des Creators (structure.md „scope“).
- Nur Deutsch (wie die Schwester-Apps, guess). Keine Audios: Für Latein gibt es keine Stimme; Aussprache als Texthinweis.

## Notes

### Fach und Kompetenzen (Karte `map/latein.yaml`, lernapps/apps, gelesen am 2026-12-01, unverändert)

- Fach `latein`, `explainerFocus: competency` → Einheiten-App `subject: latein`. Alle drei Kompetenzen im Strang `satzlehre`, Richtstufe 5-6.
- Kapitel 1 „Der AcI“ (diese Version):
  - `aci-gleichzeitig` – „Ich kann einen AcI nach Verben des Sagens, Denkens und Wahrnehmens erkennen und mit einem dass-Satz übersetzen.“ requires `infinitiv-praesens`, `objekte`.
  - `aci-vorzeitig` – „Ich kann einen AcI mit Infinitiv Perfekt erkennen und die Vorzeitigkeit richtig übersetzen.“ requires `aci-gleichzeitig`, `infinitiv-perfekt`.
  - `reflexiv-im-aci` – „Ich kann erklären, auf wen sich se oder suus in einem AcI bezieht (indirekt reflexiv).“ requires `reflexivpronomen`, `aci-gleichzeitig`.
- Später (nicht in dieser Version): Kap. 2 `ppp`, `participium-coniunctum`, `attributives-partizip`, `partizip-uebersetzen`; Kap. 3 `partizip-praesens`, `pc-gleichzeitig`; Kap. 4 `ablativus-absolutus`, `nominaler-ablativus-absolutus`; Kap. 5 `partizip-futur`, `pc-nachzeitig`, `aci-nachzeitig`; Kap. 6 `nd-formen`, `gerundium`, `gerundivum-attributiv`, `gerundivum-praedikativ`.
- Unpersönliche Ausdrücke (constat, necesse est …) verlangt die Karte für den AcI nicht → nicht drin.

### Voraussetzungen, die die App nicht übt (Wiederholungsseite „Das brauchst du hier“)

`recap: [latein/infinitiv-praesens, latein/infinitiv-perfekt, latein/objekte, latein/reflexivpronomen]` – alle vier stehen in den `requires` der drei Kompetenzen, keine übt die App selbst. Live geübt in #531 (latein-konjugation: `praesens/infinitiv`, `vergangenheit/infinitiv-perfekt`), #532 (latein-saetze: `praedikat/objekte`), #530 (latein-pronomen: `ich-du-er/reflexivpronomen`). Ohne Setting, Figuren und Bild (`recap-no-setting`); höchstens 1–2 Kontrollaufgaben.

### Seitenplan Kapitel 1 (Kapitel-Id `aci`)

| Nr. | Datei | Kompetenz | Schritt (eine neue Idee) |
|---|---|---|---|
| 0 | `aci/das-brauchst-du` | recap (4) | Infinitiv Präsens/Perfekt, Akkusativobjekt, sē/suus – eius/eum |
| 1 | `aci/satz-im-satz` | `aci-gleichzeitig` | Kern + Akkusativ + Infinitiv = Klammer; Akkusativ wird „Subjekt“, Infinitiv „Prädikat“; Übersetzung mit dass-Satz (alles im Präsens) |
| 2 | `aci/wer-tut-was` | `aci-gleichzeitig` | Zwei Akkusative im AcI: Subjekts- und Objektsakkusativ unterscheiden; Übersetzung ohne „dass“ als Variante (erster Platz im Übersetzungsfächer) |
| 3 | `aci/vorher-geschehen` | `aci-vorzeitig` | Infinitiv Perfekt = vorzeitig; Zeitleiste (gleichzeitig / vorzeitig; nachzeitig grau „kommt später“); Kern im Präsens |
| 4 | `aci/gestern-gemeldet` | `aci-vorzeitig` | Kern in der Vergangenheit: Die Zeitleiste rutscht; deutsches Tempus hängt vom Kern ab (kam/komme; gekommen war/sei) |
| 5 | `aci/sich-im-aci` | `reflexiv-im-aci` | sē/suus im AcI zeigen auf das Subjekt des Hauptsatzes, eum/eius auf einen anderen (Zeiger aus #530) |

Warum je zwei Seiten für `aci-gleichzeitig` und `aci-vorzeitig` (guess): (1) Erkennen + dass-Satz und (2) zwei Akkusative sind zwei getrennte Prüfaussagen; beides auf einer Seite sprengt `explainer-one-step` und die 350-Wörter-Grenze. Ebenso (3) Vorzeitigkeit selbst und (4) das Tempus der deutschen Übersetzung nach einem Kern in der Vergangenheit – der klassische Stolperstein, der eine eigene Zeitleisten-Seite braucht.

Was die Seiten außer der Wiederholungsseite voraussetzen: Formen aus #529 (Deklinationen bis Kap. 3), #530 Kap. 1 (Personal-, Possessiv-, Reflexivpronomen, is/ea/id), #531 bis Kap. 4 (Präsens, Imperfekt, Perfekt, Infinitive, Stammformen), #532 (Satzglieder, Hauptsatz/Nebensatz, Satzbild), #533 (Kasusfunktionen). Infinitiv Perfekt ohne Glosse nur mit v-/u-Perfekt (vocāvisse, monuisse) sowie fuisse und potuisse; alle anderen Perfektbildungen (Dehnungs-, s-, Reduplikationsperfekt, z. B. vēnisse, vīdisse, dīxit – #531 Stufe 7-8) nur mit Glosse (Creator).

### Wie Lernende hinkommen und welcher Fehler abgefangen wird

- `aci-gleichzeitig` (S. 1): Sie suchen im Satz erst das Kern, dann Akkusativ + Infinitiv, setzen die Klammer und bauen den dass-Satz Schritt für Schritt (SatzBild). Fehler: den Akkusativ als Objekt des Kerns übersetzen („Marcus sagt den Elefanten …“); den Infinitiv als Infinitiv stehen lassen („… dass der Elefant kommen“); Akkusativ im Deutschen behalten („dass den Elefanten kommt“).
- `aci-gleichzeitig` (S. 2): Sie prüfen beide Akkusative mit der Frage „Wer tut es?“ und dem Sinn; Wortstellung ist nur ein Hinweis. Fehler: den ersten Akkusativ blind zum Subjekt machen; das Objekt des AcI zum Objekt des Kerns machen.
- `aci-vorzeitig` (S. 3): Sie leiten das Zeitverhältnis aus dem Infinitiv ab (-isse → vorher) und tragen es auf der Zeitleiste ein. Fehler: Infinitiv Perfekt im Präsens übersetzen; „vorzeitig“ mit „Vergangenheit des Kerns“ verwechseln.
- `aci-vorzeitig` (S. 4): Sie verschieben den Jetzt-Punkt auf das Kern und lesen das deutsche Tempus an der Zeitleiste ab. Fehler: nach einem Kern in der Vergangenheit das Tempus nicht anpassen („Marcus meldete, dass der Freund kommt“ für gleichzeitig; „… gekommen ist“ für vorzeitig). Akzeptiert (Creator): gleichzeitig Präteritum oder Konjunktiv I (schlief / schlafe; wo Konj. I = Indikativ, Konj. II: „sie kämen“); vorzeitig Plusquamperfekt oder Konj. I Perfekt (geschlafen hatte / habe). Präsens bzw. Perfekt Indikativ gelten als Fehler, Meldung freundlich: „Im Alltag hört man das oft. In der Übersetzung soll das Tempus zeigen, dass …“. Kern im Präsens + vorzeitig: Perfekt und Präteritum richtig.
- `reflexiv-im-aci` (S. 5): Sie fragen „Wer spricht/denkt?“ und ziehen den Zeiger von sē/suus auf das Subjekt des Hauptsatzes, von eum/eius auf eine andere Person. Fehler: sē auf den Akkusativ/die nächste Person beziehen; „sich“ übersetzen („dass sich kommt“) statt „er/sie (selbst)“.

### Wie geübt wird (Muster aus `foreign-languages.md`)

Jede Seite: Einstiegsaufgabe → SatzBild Schritt für Schritt → „Wörter für die Übungen“ → mind. 4 Übungen leicht → schwer: erkennen (single/multiple choice, true-false mit hint), Rollen geben (`SatzRollen`), Form wählen (`language-task` choice: deutsches Wort/Tempus in der Lücke), zuordnen (matching Satz ↔ Übersetzung / Zeitverhältnis), ordnen (ordering: deutsche Übersetzung bauen), übersetzen (`language-task` write, Latein → Deutsch, alle gleichwertigen Fassungen). Mischung wechselt von Seite zu Seite.

### Umfang

- Drin (diese Version): AcI gleichzeitig und vorzeitig mit Infinitiv Präsens und Perfekt **Aktiv**, nach Verben des Sagens, Meinens, Wissens und Wahrnehmens (dīcere, putāre, scīre, audīre, vidēre, sentīre, nūntiāre, nārrāre); Kern im Präsens und in der Vergangenheit (Perfekt, Imperfekt); sē/suus vs. eum/eius im AcI.
- Nicht drin: AcI mit Infinitiv Passiv (#535), oratio obliqua (#536), Nebensätze im Indikativ (#532), Kasusfunktionen (#533), unpersönliche Ausdrücke, NcI, AcI nach iubēre/vetāre, Partizipien und nd-Formen (Kap. 2–6, spätere Inkremente), Infinitiv Futur/nachzeitig (Kap. 5).
- Datenumfang: alle Beispielsätze selbst gebildet, nur aus Formen der Schwester-Apps (s. o.); jede Vokabel mit Bedeutung auf der Seite. Sprache der Seiten: Deutsch, lateinische Beispiele mit Makrons; Schreibaufgaben ohne Makronpflicht (`accents: ok`).
- Was die App nicht kann: keine Stimme für Latein (Aussprache nur als Text); kein freies Schreiben, nur geprüfte Übungen.

### Quellen

- Lernlandkarte `map/latein.yaml` in lernapps/apps (Kompetenzen, requires, Quellenangaben HE/BY/NW/KC dort) – geöffnet.
- Schwester-Apps live geöffnet (Bildsprache, bekannte Wörter, Begriffe): https://rdmueller.github.io/latein-saetze/ (Satzbild, Seite `satz-im-satz/hauptsatz-und-nebensatz`, `praedikat/objekte`), https://rdmueller.github.io/latein-pronomen/ (`ich-du-er/reflexivpronomen`: „Zeiger aufs Subjekt“), https://rdmueller.github.io/latein-konjugation/ (`vergangenheit/infinitiv-perfekt`).
- Grundwortschatz Latein: gibt es auf lernapps.net nicht (https://lernapps.net/apps/map/latein/grundwortschatz/ → 404). Wörter daher aus den Schwester-Apps, jedes auf der Seite mit Bedeutung.
- Längen: jedes Lemma in Wiktionary (de/en) prüfen, beim Schreiben der Seiten, Liste im Content-Guide – noch offen (unchecked).
- Zweitquelle Grammatik: Wikipedia „Accusativus cum infinitivo“ (de) – beim Schreiben öffnen und eintragen.
- Regel suus (Creator): „sē/suus im AcI zeigt meist auf das Subjekt des Hauptsatzes“, nie „immer“; nur eindeutige Fälle.

### Gesamtprüfung (Code), was ich behoben habe

- Fachprüfung: zwei doppeldeutige Sätze (sē + belebter Akkusativ auf Seite 5; virum elephantum auf Seite 3) durch Sätze mit einer Sache als zweitem Akkusativ ersetzt; fehlende gleichwertige Übersetzungen ergänzt (ohne „dass“ jetzt in `source` mit `(dass |)`); „-re heißt gleichzeitig“ → „Infinitiv Präsens“ (esse, posse, adesse); Tabelle Konjunktiv II; Merke Seite 4 um vorzeitig ergänzt; „meist“ auch im Text Seite 5; Merke-Beispiel Seite 5 verrät die Übung nicht mehr; fehlende Ablenker-Meldungen; Meldungen ohne Lösungswort; narrāre in die Wörter; Wortliste mit Lemma statt Form.
- Lernenden-Check ganze App: Bedeutungen einheitlich (cibus, portāre, puer, intrāre); „Übersetzungsfächer“ als Titel im Satzbild eingeführt; Glossar um Subjektsakkusativ, Prädikatsinfinitiv, Zeitverhältnis ergänzt; Link zur Wiederholung, weil „Loslegen“ sie überspringt; doppelte Übergänge Seite 3/4 entfernt; Geschichte Seite 4/5 stimmig (Aulus kommt angerannt, „eben“ statt „gestern“); Iūlia aus der Merke entfernt; Ausblick auf Partizipien und nd-Formen in Intro und Schluss; Konjunktiv als „wie in einer Nachricht“ benannt; Varianten „gebracht“, „das Obst/die Früchte“ auf Seite 3.
- Bleibt (Runtime): Meldung „Achte auf die Satzzeichen“ listet bei kleingeschriebener, richtiger Antwort Wörter statt Satzzeichen; „Loslegen“ überspringt die Wiederholungsseite; das Intro steht noch einmal über Seite 1.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] (skipped: Archetyp vom Orchestrator vor dem Start gesetzt) Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Go für Recherche und Plan, mit Änderungen: Tempus nach Kern in der Vergangenheit gleichzeitig Präteritum oder Konj. I (Konj. II wo gleichlautend), vorzeitig Plusquamperfekt oder Konj. I Perfekt; Präsens/Perfekt Indikativ nicht, Meldung freundlich; Kern im Präsens vorzeitig Perfekt und Präteritum. Kein ‚Kopfverb‘: Kern, Baustein, andocken wie #532; Subjektsakkusativ, Prädikatsinfinitiv. vēnisse/vīdisse sind Dehnungsperfekt: nur v-/u-Perfekt, fuisse, potuisse ohne Glosse. Elefant ‚aus einem Gehege für die Spiele‘ ohne Ort. Stolperstein ‚Aulus dīcit Flāviam amīcam vidēre‘ mit beiden Lesarten. suus: ‚meist‘, nicht ‚immer‘.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: „Ich weiß, dass AcI, Partizipien und nd-Formen einen ganzen Satz in wenige Wörter packen, und kann sie abgrenzen, ihr Zeitverhältnis bestimmen und übersetzen.“ Erste Version: „nur Kapitel 1 (5-6)“: „Der AcI: aci-gleichzeitig, aci-vorzeitig, reflexiv-im-aci“.
- Learners: „Fach latein … Stufen 5-6, 7-8, 9-10 … Latein ist die 2. Fremdsprache; 5-6 = 1. und 2. Lernjahr. Reflexionssprache.“
- Model and focus: „Die ‚Satz im Satz‘-Klammer trägt den Explainer … Anschluss an das Satzbild von #532 … Eine Zeitleiste … und ein Übersetzungsfächer … wachsen mit.“ Vorbild: https://rdmueller.github.io/latein-saetze/.
- Hurdles: „Der Akkusativ ist ‚Subjekt‘ des AcI – Übersetzung mit dass-Satz (Akk. → Nominativ im Deutschen) … Tempus im Deutschen hängt vom übergeordneten Verb ab … Reflexiv im AcI: sē/suus … eum/eius auf eine andere Person … Zwei Akkusative im AcI … eindeutig machen … als Stolperstein zeigen.“
- Content: aus dem Issue #534 und der Karte, geschrieben von mir; kein eigenes Material des Creators.
- Amount: „Erste Version = nur Kapitel 1 (5-6). Kapitel 2–4 später als increment/7-8, 5–6 als increment/9-10“; „Die erste Version hat nur 3 Bausteine; mehrere Seiten je Baustein sind erlaubt, wenn die Didaktik es braucht (begründen).“
- Languages: nicht genannt → Deutsch wie die Schwester-Apps (guess).
- Look and feel: fixed by the archetype.
- Terms: „Satz im Satz“-Klammer, Zeitleiste (gleichzeitig / vorzeitig / nachzeitig), Übersetzungsfächer, „Subjekt“ und „Prädikat“ des AcI, „Doppelwesen“ (Partizip, später). Creator: kein „Kern“. Begriffe von #532: **Kern** (Prädikat des Hauptsatzes), der AcI ist ein **Baustein**, der als Akkusativobjekt an den Kern **andockt** (wie der Nebensatz-Baustein, ohne Subjunktion); „Verben des Sagens, Meinens, Wissens und Wahrnehmens“; **Subjektsakkusativ** und **Prädikatsinfinitiv**, beim ersten Auftreten erklärt.
- Finding the app: nicht genannt → „AcI Latein“, „Akkusativ mit Infinitiv“, „AcI übersetzen“, „Zeitverhältnis gleichzeitig vorzeitig“, „Reflexivpronomen im AcI“, „Latein 2. Lernjahr“ (guess).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Go für Recherche und Plan, mit folgenden Änderungen (siehe Antwort zur Recherche). Weiter mit der Musterseite satz-im-satz. Nächster Halt ist Checkpoint (b).

### Content method

**Aufbau jeder Lernseite** (Section-Ids fest): `einstieg` (Szene + Einstiegsaufgabe) → `erklaerung` (SatzBild/ZeitLeiste + kurzer Text + Merke) → `woerter` („Wörter für die Übungen“, `vocabulary`, Aussprache als Text davor) → `uebung` (mind. 4 Übungen, leicht → schwer) → Abschluss (wie es weitergeht). Titel je Seite passend, verraten keine Antwort.

**Muster** (in Code in den Content-Guide):
- *AcI erkennen* – single/multiple choice, Optionen = Sätze gleicher Bauart (mit/ohne Akkusativ, mit/ohne Infinitiv, Infinitiv bei posse). Bsp.: „In welchem Satz steckt ein AcI?“
- *Rollen geben* – Komponente `SatzRollen`: Satz in Wortgruppen, je Gruppe eine Rolle wählen (Subjekt, Kern, AcI: Subjekt, AcI: Prädikat, AcI: Objekt, Rest), auf S. 3–4 dazu das Zeitverhältnis. Aufgabennummern = verschiedene Sätze.
- *Form wählen* – `language-task` mode `choice`: deutscher Satz mit Lücke (Kasus des AcI-Subjekts, Verbform, Tempus, Pronomen), Ablenker im Deutschen falsch.
- *Zuordnen* – matching: lateinischer AcI ↔ deutsche Übersetzung, wobei sich die Paare nur durch Kasus/Infinitiv/Tempus des Kerns unterscheiden (nicht per Wortvergleich lösbar).
- *Ordnen* – ordering: Bausteine der deutschen Übersetzung in Reihenfolge (S. 2).
- *Übersetzen* – `language-task` write, Latein → Deutsch, `form: { punctuation: ok, case: hint }`, alle gleichwertigen Fassungen als Varianten (mit/ohne „dass“, Konjunktiv der indirekten Rede, bei hören/sehen „den Elefanten kommen hören“). Lateinisch schreiben: nur S. 5 (Pronomen wählen) – `accents: ok`, Aufgabentext sagt „Längenstriche musst du nicht schreiben“.
- *Wahr/falsch* – true-false mit `hint`, prüft eine Regel mit fremdem Beispiel.

**Figuren und Komponenten** (`explainer-representation-explained`):
- `SatzBild` (Anzeige, kein Übungsteil): Der lateinische Satz in großer Schrift; Schritte per Knopf „Nächster Schritt ▶“ / „Von vorn“: (1) Satz, (2) Kern finden (doppelt rot = Prädikat des Hauptsatzes), (3) Klammer um Akkusativ + Infinitiv ziehen – sie dockt als ein Baustein „Was sagt/hört …?“ an das Kern an, (4) in der Klammer: Akkusativ = „Subjekt“ (blau), Infinitiv = „Prädikat“ (rot), weitere Akkusative = Objekt (grün gestrichelt), (5) Übersetzung/Übersetzungsfächer (die Plätze des AcI: mit „dass“, ohne „dass“, bei hören/sehen wie im Deutschen), optional (6) Zeiger von sē/eum auf die Person. Legende nennt jede Markierung. Lernhandlung: Lernende sagen sich vor jedem Klick, was als Nächstes markiert wird, und vergleichen. Kann nicht: prüfen – das tut `SatzRollen`. `aria-live` meldet jeden Schritt als Satz; nojs-Text beschreibt alle Schritte.
- `ZeitLeiste` (Anzeige): ein Pfeil „früher → später“, Punkt „Kern“ (Sprechen/Hören), darauf oder davor die Handlung des AcI; Abschnitt „nachher“ leer und grau („dafür lernst du später eine eigene Form“). Auf S. 4 zwei Leisten untereinander (Kern heute / Kern gestern) mit dem deutschen Tempus an jeder Handlung. Kann nicht: Tempus prüfen.
- `SatzRollen` (Übungskomponente, `generate/check/solution/wrong/reason/describe/about` + Tutor-Tabelle): prüft, ob jede Gruppe die richtige Rolle (und ggf. das Zeitverhältnis) hat; `reason` erkennt: Subjekts- und Objektsakkusativ vertauscht, Nominativ als AcI-Subjekt, Infinitiv als Kern, Akkusativ als Objekt des Kerns, Zeitverhältnis falsch. Kann nicht: die deutsche Übersetzung prüfen.
- Erweiterbar für Kap. 2–6: Rollenliste und Fächer-Plätze sind Props, nicht fest im Code (Partizip, Bezugswort, Ablativ, nd-Form kommen als neue Rollen; ZeitLeiste bekommt „nachher“).
- Szenenbilder: keine Pflicht; je Seite höchstens eine kleine SVG-Szene (eigene Zeichnung), Figuren wie im Content-Guide festgelegt (guess).

**Seiten (Engagement: Einstieg · Wechsel · Belohnung · Geschichte)**:
- 0 `das-brauchst-du` – Wiederholung: Selbstcheck als Text, 1 Kontrollaufgabe (Infinitiv Perfekt erkennen) + 1 (sē oder eum?) · Tabelle Infinitive, Satzbild-Kurzform Akkusativobjekt · keine Geschichte, kein Bild.
- 1 `satz-im-satz` – Einstieg: „Mercātor dīcit elephantum venīre.“ Wer kommt? (Falle: der Nominativ) · SatzBild Schritt für Schritt → Kern-Tabelle (2 Spalten) → Merke → erkennen, Rollen, Lücke, zuordnen, übersetzen · Belohnung: „Du kannst jetzt jedes Gerücht am Brunnen weitersagen.“ · Flavia und Aulus hören am Brunnen vom Elefanten; nächste Frage: Was tut der Elefant gerade?
- 2 `wer-tut-was` – Einstieg: „Puella dīcit elephantum aquam bibere.“ Wer trinkt was? · SatzBild mit drei Bausteinen in der Klammer + Stolperstein-Kasten: „Aulus dīcit Flāviam amīcam vidēre“ mit beiden Lesarten ausgeschrieben, „der Zusammenhang entscheidet“; Übungen nur eindeutig (Creator) → Fächer mit/ohne „dass“ → wahr/falsch, Rollen, ordnen, single choice, übersetzen · Geschichte: Leute erzählen, was der Elefant tut (Obst suchen, Wasser trinken); nächste Frage: Ist er schon weitergezogen?
- 3 `vorher-geschehen` – Einstieg: zwei Sätze mit dormīre/dormīvisse – welcher sagt, dass es schon vorbei ist? · ZeitLeiste + SatzBild → zuordnen (Satz → vorher/gleichzeitig), Rollen + Zeit, Lücke (Tempus), multiple choice, übersetzen · Geschichte: Der Wächter meldet, wo der Elefant schon war; nächster Tag.
- 4 `gestern-gemeldet` – Einstieg: „Heri custōs nūntiāvit elephantum dormīvisse.“ Wann hat er geschlafen – vor, während oder nach der Meldung? · zwei ZeitLeisten (heute/gestern) → zuordnen (4 Kombinationen meldet/meldete × schläft/geschlafen), Lücke (Tempus), wahr/falsch, Rollen + Zeit, übersetzen mit Konjunktiv-Varianten · Geschichte: Flavia liest die Meldungen von gestern an der Tafel am Forum; nächste Frage: Wer hat ihn wirklich gesehen?
- 5 `sich-im-aci` – Einstieg: „Aulus dīcit sē elephantum vīdisse.“ Wer hat ihn gesehen? · SatzBild mit Zeiger (sē → Aulus; eum → ein anderer; suōs/eius) → Merke → single choice, Lücke (sē/eum/suōs/eius), zuordnen, wahr/falsch, übersetzen · Belohnung + Rückblick auf das Kapitel (Klammer, Zeitleiste, Fächer, Zeiger) · Geschichte: Der Elefant steht am Brunnen und trinkt – Ende.

**Wörter**: kein Grundwortschatz Latein auf lernapps.net → Wörter aus den Schwester-Apps #529–#533, jedes mit Bedeutung auf der Seite; Erklärwörter ≠ Übungswörter. Kernen: dīcere, putāre, scīre, audīre, vidēre, sentīre, nūntiāre, nārrāre. Längen in Code per Wiktionary prüfen und im Content-Guide auflisten.

**Voraussetzungen je Seite**: S. 1–2 brauchen `infinitiv-praesens`, `objekte` (Wiederholungsseite); S. 3–4 `infinitiv-perfekt` (Wiederholungsseite); S. 5 `reflexivpronomen` (Wiederholungsseite). Kein Link nötig, weil alle auf der Wiederholungsseite stehen.

**Ein späteres Inkrement** (Kap. 2–6): neues Kapitel-Verzeichnis, neue Rollen in `SatzRollen`/`SatzBild`, ZeitLeiste „nachher“ aktivieren (Kap. 5), Übersetzungsfächer um Relativsatz, Adverbialsatz, Beiordnung, Präpositionalausdruck erweitern; Figuren und Ort bleiben.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Komponenten SatzBild, ZeitLeiste und SatzRollen mit Tests und rollen.yaml bauen; Musterseite aci/satz-im-satz (Einstieg, SatzBild Schritt für Schritt, Wörter, mind. 5 Übungen) schreiben; zeigt die Klammer am Kern
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Musterseite freigegeben. Die Seiten 2–5 dürfen diesem Muster folgen. Textlast auf der Einführungsseite in Ordnung; auf den Seiten 2–5 knapper: eine Meldung = ein Satz zur Regel + eine Frage, fremdes Beispiel nur wo nötig, Ziel: explainer-text-load schlägt nicht an.
- [x] Wiederholungsseite aci/das-brauchst-du (recap, ohne Setting, 1–2 Kontrollaufgaben); zeigt Infinitive, Akkusativobjekt, sē/eum
- [x] Seite aci/wer-tut-was: zwei Akkusative, Stolperstein-Kasten, Übersetzungsfächer mit/ohne dass
- [x] Seite aci/vorher-geschehen: Infinitiv Perfekt = vorzeitig, ZeitLeiste, SatzRollen mit Zeitverhältnis
- [x] Seite aci/gestern-gemeldet: Kern in der Vergangenheit, zwei ZeitLeisten, Tempus der Übersetzung
- [x] Seite aci/sich-im-aci: sē/suus und eum/eius im AcI mit Zeiger im SatzBild, Rückblick auf das Kapitel
<!-- tasks: pages (5 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Ja, darf online. Titel geprüft. Fund 3 bleibt offen (lernapps/app-templates#262). PR #1 geht an den Menschen zum Squash-Merge. Danach: Live-Prüfung, Plan-PR auf main-Basis, main-SHA an mich für den Eintrag.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [x] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Eintrag im Fork bereit, Listing-Prüfung bestanden; Listing-PR öffnet der Mensch.
- [x] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
# yaml-language-server: $schema=https://lernapps.net/apps/schemas/entry.v1.schema.json
title: "Satz im Satz: der AcI"
subject: latein
grades: [6, 7, 8]
summary: >-
  Du erkennst den AcI als Satz im Satz: Im Satzbild dockt er als ein Baustein mit eigenem Kern an das Prädikat an.
  Mit einer Zeitleiste bestimmst du, ob etwas gleichzeitig oder vorher geschieht, und übersetzt mit dass-Satz im
  passenden Tempus. Zum Schluss klärst du, auf wen sē im AcI zeigt.
url: https://rdmueller.github.io/latein-satz-im-satz/
keywords:
  - AcI
  - Akkusativ mit Infinitiv
  - AcI übersetzen
  - Zeitverhältnis
  - gleichzeitig vorzeitig
  - Reflexivpronomen im AcI
  - Latein 2. Lernjahr
creator: { name: "Ralf D. Müller", url: "https://github.com/rdmueller" }
source: https://github.com/rdmueller/latein-satz-im-satz
fitness: { account: false, install: false, storage: device, thirdParty: none, checked: false }
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit; Checkpoints Recherche + Plan (gemeinsam), Musterseite und Veröffentlichen bestätigt; PR #1 gemergt (Merge-Commit 0375f31, nicht Squash), Pages-Lauf grün, App live unter https://rdmueller.github.io/latein-satz-im-satz/ (bei 360 px ohne seitliches Scrollen geprüft). Katalogeintrag im Fork bereit (commit 0375f31), Listing-Prüfung bestanden; den Listing-PR öffnet der Mensch.

### Creator turns after the plan

4: (1) Musterseite freigegeben, Meldungen auf den Seiten 2–5 knapper; (2) Veröffentlichen fast frei, Titel auf „Satz im Satz: der AcI“ ändern; (3) Veröffentlichen freigegeben; (4) nach dem Merge: Live-Prüfung, Plan-PR, Checkpoint „list“.

### Where I had to guess

- Seitenzuschnitt: je zwei Seiten für aci-gleichzeitig und aci-vorzeitig (im Plan begründet, bestätigt).
- Geschichte (Flavia, Aulus, Elefant aus einem Gehege für die Spiele), Sprache nur Deutsch, Suchbegriffe.
- Drei Komponenten statt Blöcken (kein Block zeichnet ein Satzbild oder prüft Rollen); Farben und Linien von #532 übernommen, Rollen-Daten nach dem Content-Guide von #532 (Quellcode von #532 nicht lesbar, add_repo verweigert).
- Konjunktiv der indirekten Rede für Kl. 6 als „wie in einer Nachricht“ benannt.
- Lücken: `accepted` expandiert keine Varianten (erst im Lernenden-Check gefunden); Ablenker für Tempus über den lateinischen Infinitiv statt über deutsche Formen, weil deutsche Tempusformen grammatisch bleiben.
- Hook-Konflikt: Der Stop-Hook verlangte Pushes nach dem Veröffentlichen-Checkpoint; ich habe nicht gepusht, um den übergebenen PR-Kopf nicht zu verschieben.
- Versehentlich eingecheckte Wiktionary-Auszüge (Hilfsskript im Repo-Ordner ausgeführt); vor dem Merge entfernt, durch den Merge-Commit aber in der Historie von main.
