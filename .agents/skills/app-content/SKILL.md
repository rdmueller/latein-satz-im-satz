---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

„Satz im Satz: AcI und Partizipien“ (lernapps/apps#534; Titel ab Inkrement 7-8, wächst mit 9-10 zu „Satz im Satz: AcI, Partizipien und nd-Formen“). Einheiten-App `subject: latein`
(Karte `explainerFocus: competency`), kein `strand`. Erste Version: nur Kapitel 1 „Der AcI“ (Richtstufe 5-6).
Kapitel 2–4 (7-8) und 5–6 (9-10) folgen als Inkremente `increment/7-8` und `increment/9-10`.

## Curriculum

- Latein als 2. Fremdsprache, Gymnasium Sek. I; Richtstufe 5-6 = 1. und 2. Lernjahr, 7-8 = 3. Lernjahr usw.
- Orientierung allein an der Lernlandkarte `map/latein.yaml` (lernapps/apps), dort mit Fundstellen HE/BY/NW/KC je
  Kompetenz. Kein eigenes Material des Creators; die App folgt der Karte. Die Karte wird nicht verändert.
- Voraussetzungen aus den Schwester-Apps (nur deren Formen und Wörter verwenden): #529 Deklinationen bis Kap. 3,
  #530 latein-pronomen Kap. 1, #531 latein-konjugation bis Kap. 4, #532 latein-saetze, #533 latein-faelle.
- Infinitiv Perfekt ohne Glosse nur mit v-/u-Perfekt (vocāvisse, monuisse) sowie fuisse und potuisse. Alle anderen
  Perfektbildungen (Dehnungs-, s-, Reduplikationsperfekt: vēnisse, vīdisse, dīxit, cucurrisse …, #531 Stufe 7-8) nur mit
  Glosse in „Wörter für die Übungen“.

## Competencies

Kapitel `aci` „Der AcI“ (`src/aci/`):

| Datei | Kompetenz (Karte) | „Ich kann …“ |
|---|---|---|
| `aci/das-brauchst-du.yaml` | recap: `latein/infinitiv-praesens`, `latein/infinitiv-perfekt`, `latein/objekte`, `latein/reflexivpronomen` | – |
| `aci/satz-im-satz.yaml` | `aci-gleichzeitig` | Ich kann einen AcI nach Verben des Sagens, Denkens und Wahrnehmens erkennen und mit einem dass-Satz übersetzen. |
| `aci/wer-tut-was.yaml` | `aci-gleichzeitig` | (wie oben; Schwerpunkt zwei Akkusative, Übersetzungsfächer) |
| `aci/vorher-geschehen.yaml` | `aci-vorzeitig` | Ich kann einen AcI mit Infinitiv Perfekt erkennen und die Vorzeitigkeit richtig übersetzen. |
| `aci/gestern-gemeldet.yaml` | `aci-vorzeitig` | (wie oben; Schwerpunkt Kern in der Vergangenheit) |
| `aci/sich-im-aci.yaml` | `reflexiv-im-aci` | Ich kann erklären, auf wen sich sē oder suus in einem AcI bezieht (indirekt reflexiv). |

Kapitel `ppp-pc` „Das Partizip Perfekt Passiv“ (`src/ppp-pc/`, Richtstufe 7-8, Inkrement 7-8):

| Datei | Kompetenz | Übungen |
|---|---|---|
| `ppp-pc/das-brauchst-du.yaml` | recap: stammformen, adjektive-a-o-deklination, kng-kongruenz, attribut, adverbialsaetze-indikativ | `rec2-kng`, `rec2-stammform` |
| `ppp-pc/ppp.yaml` | `ppp` | `ppp-einstieg`, `ppp-erkennen`, `ppp-zuordnen`, `ppp-kng` (choice), `ppp-wahr`, `ppp-bilden` (write) |
| `ppp-pc/participium-coniunctum.yaml` | `participium-coniunctum` | `pc-einstieg`, `pc-bezug`, `pc-rollen` (SatzRollen mit `partizip`), `pc-kng` (choice, lateinische Form), `pc-zuordnen`, `pc-uebersetzen` |
| `ppp-pc/attributives-partizip.yaml` | `attributives-partizip` | `attr-einstieg`, `attr-erkennen`, `attr-zuordnen`, `attr-wahr`, `attr-luecke` (choice, lateinische Form), `attr-uebersetzen` |
| `ppp-pc/partizip-uebersetzen.yaml` | `partizip-uebersetzen` | `pu-einstieg`, `pu-faecher` (matching), `pu-sinn`, `pu-wahr`, `pu-bester`, `pu-uebersetzen` |

Geschichte ab Kap. 2 (Creator): ein Jahr später; Aulus (13) begleitet den Wächter, der den Elefanten auf eine Reise
bringt, und schreibt Flavia (12) Briefe auf Wachstafeln, ein Brief je Seite. Ort und Ziel bleiben neutral; nichts
gegen Kap. 1, keine erfundenen Details zu Spielen oder Städten. custōs heißt weiter „Wächter“.

Partizip-Regeln: Das PPP kommt von der vierten Stammform, Endungen wie bonus; passiv und vorzeitig (nie „immer“:
Deponentien und zeitlose PPP kommen später). Ein PPP mit passiver Bedeutung bilden in der Regel Verben, die ein Akkusativobjekt haben können (kein PPP aus currere; Deponentien und unpersönliche Formen kommen später). Die Frage des PC-Bausteins hängt vom Sinn ab (Wann? Warum? Trotz was?).
Kern Präsens + PPP → „nachdem … worden ist“ oder „… wurde“; Kern Vergangenheit → „nachdem … worden war“. Akzeptiert:
wörtlich, Relativsatz, nachdem/weil/da, Beiordnung. Partizip und Bezugswort in Übungen auch getrennt stellen, damit
KNG und nicht die Stellung entscheidet. In SatzRollen heißt die Rolle „Partizip (Kern eines Bausteins)“; die
Aufgabe sagt das.

Kapitel `ppa` „Das Partizip Präsens Aktiv“ (`src/ppa/`, Richtstufe 7-8, Inkrement 7-8):

| Datei | Kompetenz | Übungen |
|---|---|---|
| `ppa/das-brauchst-du.yaml` | recap: adjektive-dritte-deklination, praesens-konsonantische-und-i-konjugation | `rec3-adjektiv`, `rec3-praesens` |
| `ppa/partizip-praesens.yaml` | `partizip-praesens` | `ppa-einstieg`, `ppa-erkennen`, `ppa-zuordnen`, `ppa-kng` (choice, lateinische Form), `ppa-wahr`, `ppa-bilden` (write lateinisch) |
| `ppa/pc-gleichzeitig.yaml` | `pc-gleichzeitig` | `pcg-einstieg`, `pcg-bezug`, `pcg-rollen` (SatzRollen, PPP und PPA gemischt), `pcg-form` (choice), `pcg-zuordnen`, `pcg-uebersetzen` |

PPA-Regeln: Präsensstamm + -ns bzw. -nt- (laudāns, laudantis; regēns; capiēns, audiēns mit -ie-); Vokal vor -ns lang,
vor -nt- kurz; Deklination wie ingēns (Gen. Pl. -ium, Nom./Akk. Pl. n. -ia). Abl. Sg. in der App -e (laudante);
getrennt davon als zweite Konvention -ī, wenn das PPA wie ein reines Adjektiv gebraucht wird. Aktiv und gleichzeitig,
kann ein eigenes Akkusativobjekt haben. Kern Präsens → „während er führt“, Kern Vergangenheit → „während er führte“.
Fächer: wörtlich, Relativsatz, während/als, weil/da, obwohl, indem/wobei (modal), Beiordnung.

Kapitel `abl-abs` „Der Ablativus absolutus“ (`src/abl-abs/`, Richtstufe 7-8, Inkrement 7-8):

| Datei | Kompetenz | Übungen |
|---|---|---|
| `abl-abs/das-brauchst-du.yaml` | recap: ablativ-funktionen | `rec4-funktion`, `rec4-grund` |
| `abl-abs/ablativus-absolutus.yaml` | `ablativus-absolutus` | `aa-einstieg`, `aa-erkennen` (multiple), `aa-rollen` (SatzRollen mit `ablativsubjekt`, `partizip`, Zeit), `aa-endung` (choice), `aa-sinn` (single), `aa-uebersetzen` |
| `abl-abs/nominaler-ablativus-absolutus.yaml` | `nominaler-ablativus-absolutus` | `naa-einstieg`, `naa-erkennen`, `naa-rollen` (SatzRollen mit `ablativsubjekt`, `praedikatsnomen`), `naa-endung` (choice), `naa-uebersetzen` |

Losgelöster Ablativ (Ablativus absolutus): Baustein aus Nomen im Ablativ (`ablativsubjekt`) und Partizip (`partizip`),
beim nominalen Abl. abs. Prädikatsnomen (`praedikatsnomen`); SatzBild `baustein { kernRolle, dockRolle: adverbiale,
dock: kern }` ohne bezugText. PPP passiv und vorzeitig, PPA gleichzeitig (Abl. Sg. -e). Fächer: Adverbialsatz,
Präposition (nach, bei, wegen, trotz), Beiordnung; kein Relativsatz. Nominal: „sein“ im Tempus des Kerns ergänzen.

Regeln 97–99 (Creator, ab Inkrement 7-8, gelten für alle Seiten): Fachbegriff in Regeln, Meldungen und Aufgaben zuerst
deutsch, der Fachbegriff in Klammern („verbundenes Partizip (Participium coniunctum)“, „Akkusativ mit Infinitiv
(AcI)“); zeigt das einzige Beispiel einen Sonderfall, kommt ein allgemeines dazu; zwei gültige Konventionen optisch
getrennt, zuerst die der App, keine Tabelle mischt beide. Regel 96: Aufgaben der Selbsteinschätzung ohne Wortblock,
Glossen und Übersetzung der Seite lösbar.

Feste Begriffe (Konsistenzprüfung 7-8):
- KNG: einmal je Seite „Fall, Zahl und Geschlecht (KNG)“, danach „KNG“; Legende „▲ zeigt das Bezugswort (gleicher
  Fall, gleiche Zahl, gleiches Geschlecht: KNG)“. „Kasus“ allein in Meldungen ist erlaubt.
- Plätze im Übersetzungsfächer (`faecher[].name`): „wörtlich:“, „Relativsatz:“, „Adverbialsatz …:“,
  „Präpositionalausdruck:“, „Beiordnung:“; `texte.deutsch` immer „Deutsch:“. Beim losgelösten Ablativ kein
  Relativsatz-Platz; das steht im Schritt-Text.
- Sinnrichtungen: „zeitlich (temporal)“, „Grund (kausal)“, „Gegengrund (konzessiv)“, „Art und Weise (modal)“.
- Konjunktiv der indirekten Rede nie im Fächer, nur als eigene Notiz „Auch richtig“ (satz-im-satz, gestern-gemeldet).
- Wortbedeutungen gleich auf allen Seiten: monēre „mahnen, ermahnen“, portāre „tragen, bringen“, spectāre
  „anschauen, zuschauen“, ambulāre „spazieren gehen“, puer „der Junge, der Knabe“, per viam „die Straße entlang“;
  dormīre ohne vierte Stammform (kein PPP).
- Beispielsätze mit Ablativ: Ablativ ≠ Dativ wählen (puellā, epistulā, clāmōre), damit nur eine Lesart bleibt.

Je zwei Seiten für `aci-gleichzeitig` und `aci-vorzeitig`: Erkennen/dass-Satz und zwei Akkusative sind getrennte
Prüfaussagen, ebenso Vorzeitigkeit und das deutsche Tempus nach einem Kern in der Vergangenheit.
Übungs-Ids tragen ein Seitenkürzel: `sis-` (satz-im-satz), `wtw-`, `vg-`, `gg-`, `refl-`, `rec-`.

So gebaut (Übungen je Seite, leicht → schwer):

| Seite | Erklärung | Übungen |
|---|---|---|
| `das-brauchst-du` | Tabellen Infinitive, Akkusativendungen; Text sē/eum | `rec-infinitiv`, `rec-reflexiv` (single) |
| `satz-im-satz` | SatzBild „Mercātor dīcit elephantum venīre“, Definition AcI, Verbtabelle, Merke | `sis-einstieg`, `sis-erkennen` (single), `sis-rollen` (SatzRollen), `sis-luecke` (choice), `sis-zuordnen` (matching), `sis-uebersetzen` (write) |
| `wer-tut-was` | SatzBild „Puella dīcit elephantum aquam bibere“, Stolperstein „Aulus dīcit Flāviam amīcam vidēre“ mit beiden Lesarten, Merke | `wtw-einstieg`, `wtw-wahr` (true-false), `wtw-rollen`, `wtw-wer` (single), `wtw-ordnen` (ordering), `wtw-uebersetzen` |
| `vorher-geschehen` | ZeitLeiste (dormīre/dormīvisse), Definitionen gleichzeitig/vorzeitig, SatzBild „Custōs nūntiat elephantum per forum ambulāvisse“ | `vg-einstieg`, `vg-zuordnen` (matching), `vg-rollen` (mit Zeit), `vg-luecke` (choice, lateinischer Infinitiv), `vg-vorzeitig` (multiple), `vg-uebersetzen` |
| `gestern-gemeldet` | zwei ZeitLeisten (heute/gestern), Tabelle Tempus nach Kern in der Vergangenheit, Merke | `gg-einstieg`, `gg-zuordnen`, `gg-luecke`, `gg-tempus` (single), `gg-rollen` (mit Zeit), `gg-uebersetzen` |
| `sich-im-aci` | SatzBild mit Zeiger „Aulus dīcit sē elephantō cibum portāvisse“, Tabelle sē/suus/eum/eius, Merke | `refl-einstieg`, `refl-wahr`, `refl-zuordnen`, `refl-luecke` (choice, lateinisches Pronomen), `refl-zeiger` (single), `refl-uebersetzen` |

Später: Kap. 2 `ppp`, `participium-coniunctum`, `attributives-partizip`, `partizip-uebersetzen`; Kap. 3
`partizip-praesens`, `pc-gleichzeitig`; Kap. 4 `ablativus-absolutus`, `nominaler-ablativus-absolutus`; Kap. 5
`partizip-futur`, `pc-nachzeitig`, `aci-nachzeitig`; Kap. 6 `nd-formen`, `gerundium`, `gerundivum-attributiv`,
`gerundivum-praedikativ`.

## Content structure

- Wiederholungsseite: nur Text + Tabellen, 1–2 Kontrollaufgaben, **ohne Setting, Figuren und Bild**
  (`recap-no-setting`). Nennt jede Kompetenz mit ihrem Namen.
- Lernseite, Sections in dieser Reihenfolge (Ids fest, Titel je Seite passend, Titel verraten keine Antwort):
  1. `einstieg` – Szene in 2–3 Sätzen, Seitenziel („Nach dieser Seite kannst du …“, Bezug zur Seite davor),
     Einstiegsaufgabe (nicht per Augenschein lösbar; der Szenentext übersetzt nicht, was gefragt wird).
  2. `erklaerung` – `SatzBild` (bzw. `ZeitLeiste`), kurzer Text, ggf. Tabelle (≤ 2 Spalten), `note` „Merke“.
  3. `woerter` – „Wörter für die Übungen“: Aussprachehinweis als `text` davor, dann `vocabulary`. Keine Notiz
     verrät eine Übung. Übungswörter ≠ Erklärwörter.
  4. `uebung` – mind. 4 Übungen (eine davon `SatzRollen`, außer auf Seiten, die nur Formen bilden oder nur den
     Fächer üben: ppp, attributives-partizip, partizip-uebersetzen, partizip-praesens), leicht → schwer, Mischung wechselt von Seite zu Seite.
  5. `weiter` – 1–2 Sätze: was jetzt kannst, wie die Geschichte weitergeht (endet dort, wo die nächste Seite beginnt).
- Höchstens 350 Wörter Erklärtext, 350 in Aufgaben und Rückmeldungen.
- Geschichte (erfunden, im `intro` von `src/app.yaml` als erfunden gekennzeichnet): Rom, 1. Jh. n. Chr. Flavia (11)
  und ihr Cousin Aulus (12) verfolgen ein Gerücht: Ein Elefant soll aus einem Gehege für die Spiele entlaufen sein
  (kein Ort genannt – nicht belegt). Alle Nachrichten kommen als „jemand sagt / glaubt / hört …“, also als AcI.
  Weitere Personen ohne Namen: ein Händler (mercātor), ein Wächter (custōs), Leute am Brunnen. Seite 1: am Brunnen
  hören sie das Gerücht; 2: Leute erzählen, was der Elefant tut; 3: der Wächter meldet, wo er schon war; 4: am
  nächsten Tag lesen sie die Meldungen von gestern; 5: Wer hat ihn gefüttert? – Schluss: der Elefant steht
  am Brunnen und trinkt. Flavia und Aulus werden nur auf Seite 1 mit Alter eingeführt.

## Terminology

- Begriffe von #532 (latein-saetze): **Kern** = Prädikat des Hauptsatzes; **Baustein**; ein Baustein **dockt** an
  den Kern **an**; der Nebensatz-Baustein (#532) hat eine Subjunktion, der AcI-Baustein nicht.
- **AcI** = Akkusativ mit Infinitiv (lateinisch accūsātīvus cum īnfīnītīvō), beim ersten Gebrauch erklärt. Der
  AcI-Baustein dockt als **Akkusativobjekt** an (Frage „Wen oder was sagt/hört …?“), ist ein „Satz im Satz“.
- **Subjektsakkusativ** (der Akkusativ, der im AcI handelt: „Wer tut es?“) und **Prädikatsinfinitiv** (der Infinitiv,
  der Kern des AcI) – beim ersten Auftreten mit deutscher Erklärung. Ein weiterer Akkusativ im AcI ist das
  **Akkusativobjekt im AcI**.
- **Verben des Sagens, Meinens, Wissens und Wahrnehmens** (nie „Kopfverb“ – nicht belegt).
- **Zeitverhältnis**: **gleichzeitig** (Infinitiv Präsens), **vorzeitig** (Infinitiv Perfekt); „nachzeitig“ erst
  in Kap. 5, auf der Zeitleiste nur als graue Fläche „nachher“.
- **Übersetzungsfächer**: die Wege, eine Konstruktion zu übersetzen. Für den AcI: mit „dass“, ohne „dass“
  (Variante), nach hören/sehen auch wie im Deutschen („Ich sehe den Elefanten kommen“).
- Reflexiv: „sē/suus im AcI zeigt **meist** auf das Subjekt des Hauptsatzes“ (nie „immer“), eum/eius auf eine andere
  Person; „Zeiger“ wie in #530. Übungen nur mit eindeutigen Fällen (sē als Subjektsakkusativ, suus als Teil des
  Subjektsakkusativs).
- Anrede: „du“. Namen im deutschen Text deutsch ohne Makron (Flavia, Aulus), im lateinischen Satz mit Makron
  (Flāvia, Aulus).
- Makrons auf allen lateinischen Wörtern. Aussprache restituiert: c = k, v = w, ae = „ai“.
- Übersetzungsregeln (Prüfung):
  - Kern im Präsens: gleichzeitig → Präsens („dass der Elefant kommt“); vorzeitig → Perfekt **oder** Präteritum
    („dass er geschlafen hat / schlief“); Konjunktiv der indirekten Rede („komme“, „geschlafen habe“) als Variante.
  - Kern in der Vergangenheit: gleichzeitig → Präteritum oder Konjunktiv I („schlief / schlafe“), wo Konj. I = Indikativ
    Konj. II („sie kämen“); vorzeitig → Plusquamperfekt oder Konj. I Perfekt („geschlafen hatte / habe“). Präsens
    bzw. Perfekt Indikativ gelten als Fehler; Meldung freundlich: „Im Alltag hört man das oft. In der Übersetzung soll
    das Tempus zeigen, dass beides damals gleichzeitig war / dass es vorher geschah.“ Nie „falsches Deutsch“.
  - Übersetzung ohne „dass“ immer als Variante akzeptiert.

## Exercise patterns

- **AcI erkennen** – `single-choice`/`multiple-choice`; Optionen sind Sätze gleicher Bauart (mit/ohne Akkusativ,
  Infinitiv bei posse, Akkusativ ohne Infinitiv). Bsp. `aci/satz-im-satz.yaml` `sis-erkennen`.
- **Rollen geben** – Komponente `SatzRollen`, Props `rollen: { data: rollen }`, `auswahl` (Rollen-Ids), `saetze`
  (Wortgruppen mit Lösungsrolle, optional `zeit`), Texte und Meldungen mit `{w}`. Eine Aufgabennummer = ein Satz.
  Bsp. `sis-rollen`.
- **Form wählen** – `language-task` mode `choice` (`languages: { source: la, target: de }`): deutscher Satz mit Lücke,
  Ablenker im Deutschen falsch; `mistakes.answer` = das Lückenwort. Bsp. `sis-luecke`.
- **Zuordnen** – `matching`: lateinischer AcI ↔ deutsche Übersetzung; die Paare unterscheiden sich nur in Kasus,
  Infinitiv oder Tempus des Kerns (nicht per Wortvergleich lösbar). Bsp. `sis-zuordnen`.
- **Ordnen** – `ordering`: Bausteine der deutschen Übersetzung (Seite `wer-tut-was`).
- **Übersetzen** – `language-task` mode `write` Latein → Deutsch (`languages: { source: la, target: de }`), `form: { punctuation: ok, case: hint }`, alle gleichwertigen Fassungen als Varianten (mit/ohne
  „dass“, Konjunktiv, Artikel bestimmt/unbestimmt). Bsp. `sis-uebersetzen`.
- **Lateinisch wählen/schreiben** – nur Seite `sich-im-aci`: Pronomen; `form: { accents: ok }`, der Aufgabentext sagt
  „Längenstriche musst du nicht schreiben“; `mistakes` dort ohne Makron.
- **Wahr/falsch** – `true-false` mit `hint`, prüft eine Regel mit einem Beispiel, das nicht aus der Erklärung stammt.
- Jede falsche Antwort nennt die Regel mit einem fremden Beispiel und endet mit einer Frage, nicht mit der Lösung.
  Position der richtigen Option über die App variieren. Auswahl in Optionen mit „●“ nur in Komponenten.

## Figures

- `SatzBild` (`src/components/SatzBild.vue`, Anzeige, HTML/CSS wie das Satzbild von #532): oben die Satzzeile mit
  Linie je Rolle, darunter der Kern und die Bausteine mit ihrer Frage; der AcI ist ein eingerückter Kasten (Rolle
  Akk.-Objekt, grauer Rahmen in der Satzzeile) mit eigenem Kern (Prädikatsinfinitiv) und Subjektsakkusativ; unten
  Übersetzung, ggf. Übersetzungsfächer und Zeiger, Legende. Schritte per „Nächster Schritt“ / „Von vorn“ (Tastatur,
  `aria-live`); nojs-Text bleibt als gefaltete Beschreibung.
- `SatzBild`-Prop `baustein` (ab Kap. 2): `{ kernRolle, dockRolle, dock: kern | bezug, bezug, bezugText }`. Ohne Prop gilt der AcI (kernRolle praedikatsinfinitiv, dockRolle akkobjekt, dock kern). PC: kernRolle partizip, dockRolle adverbiale, dock kern, bezugText „hängt am Bezugswort: …“. Attributives Partizip: dockRolle attribut, dock bezug, bezug = Index des Nomens. Abl. abs.: dockRolle adverbiale, Gruppen ablativsubjekt + partizip. Der Kasten ist `BausteinKasten.vue`.
- `SatzRollen`-Prop `eigeneMeldungen` (ab Kap. 2): `[{ soll, ist, text }]`, vor den eingebauten Meldungen geprüft.
- `ZeitLeiste` (`src/components/ZeitLeiste.vue`, Anzeige): Pfeil früher → später, rote Marke = Zeit des Kerns, die
  Handlung des AcI davor (vorzeitig) oder darauf (gleichzeitig), „nachher“ grau leer. Mehrere Leisten untereinander
  (Kern heute / gestern), mit dem deutschen Tempus an jeder Handlung.
- `SatzRollen` (Übung): Radiogruppe je Wortgruppe, Optionen „●“ + Rollenfarbe + Linie.
- Rollen in `src/data/rollen.yaml` `{ id, name, kurz, frage, farbe, linie }` (wie #532, kein Feld `de`):

  | Rolle (id) | Farbe | Linie |
  |---|---|---|
  | Prädikat/Kern (`praedikat`) | rot | doppelt |
  | Subjekt (`subjekt`) | blau | einfach |
  | Akkusativobjekt (`akkobjekt`) | grün | gestrichelt |
  | Dativobjekt (`datobjekt`) | türkis | gepunktet |
  | adverbiale Bestimmung (`adverbiale`) | orange | strichpunktiert |
  | Subjektsakkusativ (`subjektsakkusativ`) | blau | einfach |
  | Prädikatsinfinitiv (`praedikatsinfinitiv`) | rot | doppelt |
  | AcI-Baustein (`aci`) | grau | Rahmen |
  | anderes (`anderes`) | grau | keine |
  | Attribut (`attribut`) | violett | gewellt |
  | Partizip (`partizip`) | magenta | dick (nicht Grün: für #536 reserviert) |
  | Nomen im Ablativ (`ablativsubjekt`, Abl. abs.) | blau | einfach |
  | Prädikatsnomen (`praedikatsnomen`, nominaler Abl. abs.) | rot | gestrichelt |

  Immer Farbe **und** Linie; jede Markierung in der Legende. Farben im Dunkelmodus heller.
- Bei 360 px alles untereinander, Schrift groß; unten ≥ 50 px frei. Keine Szenenbilder (guess).

## Sources

- Lernlandkarte `map/latein.yaml` in lernapps/apps (Kompetenzen, requires) – gelesen.
- Schwester-Apps live: https://rdmueller.github.io/latein-saetze/ (Satzbild, Begriffe Kern/Baustein/andocken),
  https://rdmueller.github.io/latein-pronomen/ (Zeiger), https://rdmueller.github.io/latein-konjugation/ (Infinitive).
- Zweitquelle Grammatik: Wikipedia „Accusativus cum infinitivo“ (de) – Regeln zur Kontrolle, keine Sätze übernommen.
- Längen: jedes Lemma in en.wiktionary geprüft (Liste unten). Kein Latein-Grundwortschatz auf lernapps.net.
- Geprüfte Lemmata (Wiktionary, 2026-12-01): mercātor, -ōris; dīcere, dīcō, dīxī; elephantus, -ī; venīre, veniō, vēnī;
  custōs, -ōdis; audīre, audiō, audīvī; puer, puerī; clāmāre, clāmō; puella; putāre, putō; dormīre, dormiō; vidēre,
  videō, vīdī; scīre, sciō, scīvī; nūntiāre, nūntiō; sentīre, sentiō, sēnsī; narrāre, narrō (kurzes a!); Flāvia; Aulus;
  fōns, fontis (m); aqua; bibere, bibō, bibī; posse; portāre; pōmum; quaerere, quaerō, quaesīvī; terrēre, terreō,
  terruī; timēre, timeō, timuī; ambulāre; intrāre; via; forum; vir, virī; amīcus; amīca; herī; stabulum; nunc; iam;
  cibus; parāre; fugere, fugiō, fūgī; currere, currō, cucurrī; saepe; ibi; subitō; tuba; canere; lavāre, lavō, lāvī;
  magnus; fessus; laetus; timidus; accūsātīvus; īnfīnītīvus; adesse, adsum; Iūlia; epistula; laudāre; nauta; tum; vocāre,
  vocō, vocāvī; suus; is (eum, eam, eius); herī (Wiktionary: herī̆, hier herī); Kap. 2: vinciō, vīnxī, vīnctum; moneō,
  monuī, monitum; capiō, cēpī, captum; mittō, mīsī, missum; dūcō; līberō; currō, cucurrī, cursum; custōdiō; servō;
  spectō; dominus; servus; agricola; bonus; legō, lēgī, lēctum; colligō, collēgī, collēctum; emō, ēmī, ēmptum; scrībō,
  scrīpsī, scrīptum; inveniō, invēnī, inventum; dōnum; edō, ēdī, ēsum; quiētus; maneō, mānsī; tamen; labōrō; fugiō,
  fūgī; trīstis. Kap. 3: ingēns, ingentis; regō, rēxī, rēctum; rīdeō, rīsī; homō, hominis; animal, animālis; bibō; PPA
  laudāns, monēns, regēns, capiēns, audiēns, vocāns, spectāns, dūcēns, bibēns, legēns, dormiēns, currēns, clāmāns,
  rīdēns, terrēns, mittēns, līberāns. Kap. 4: Cicerō, -ōnis; cōnsul, -is; dux, ducis; Caesar, -aris; comes, comitis;
  vīvus; invītus; īrātus; timor, -ōris; cūra; locus; tūtus; nox, noctis.

## Adding a chapter or round

1. Karte lesen (`map/latein.yaml`), Kompetenzen des Kapitels mit ihren `requires`; fehlt eine Voraussetzung, eine
   Wiederholungsseite am Kapitelanfang (`recap: [...]`).
2. Ordner `src/<kapitel>/` mit `chapter.yaml` (Titel, summary, pages), in `src/app.yaml` unter `chapters` eintragen.
   Vorschlag: `ppp-pc` (Kap. 2), `ppa` (3), `abl-abs` (4), `futur` (5), `nd-formen` (6).
3. Seiten nach „Content structure“, Übungen nach „Exercise patterns“; neue Rollen (z. B. `partizip`, `bezugswort`,
   `nd-form`) in `src/data/rollen.yaml` anlegen und in `SatzBild`/`SatzRollen` über `auswahl` nutzen. Der
   AcI-Kasten von `SatzBild` dient auch für PC und Abl. abs. (Rolle des Kastens über Prop). ZeitLeiste: „nachher“
   ab Kap. 5 füllen. Übersetzungsfächer um Relativsatz, Adverbialsatz, Beiordnung, Präpositionalausdruck erweitern.
4. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt
   (Kapitel 1: je Lernseite zwei Übungen, vier Schritte, darunter alle SatzRollen-Übungen).
5. Lemmata in Wiktionary prüfen und unter „Sources“ ergänzen.
6. `npx --no -- lernapps check`, Lernenden-Check und Fachprüfung, Commit auf dem Inkrement-Branch.

## Rules learned from mistakes

- `accepted` eines `language-task` kennt keine `(a|b)`-Varianten: jede weitere ganze Antwort ausschreiben und mit
  `examples.accepted` absichern (Lernenden-Check: richtige Übersetzungen wurden abgelehnt).
- Schreibaufgaben immer mit `accents: ok`: Lernende kopieren Namen mit Makron (Flāvia) aus dem Satz.
- sē als Subjektsakkusativ plus ein zweiter Akkusativ ist doppeldeutig (sē könnte Objekt sein): nur Sätze, in denen
  der zweite Akkusativ eine Sache ist, die nicht handeln kann (cibum, pōma), oder nur ein Akkusativ.
- Auch zwei belebte Akkusative (virum elephantum) sind doppeldeutig; ein Satz mit Subjektsakkusativ und zweitem
  Akkusativ braucht als zweiten Akkusativ eine Sache (Fachprüfung, vg-uebersetzen, sich-im-aci).
- Varianten mit und ohne „dass“ möglichst in `source` mit `(dass |)` fassen (Verb am Ende in beiden Fassungen);
  nur Fassungen mit anderer Wortstellung in `accepted` ausschreiben (höchstens 64 Fassungen je Item).
- „-re heißt gleichzeitig“ stimmt nicht für esse, posse, adesse: immer „Infinitiv Präsens“ sagen.
- Ablenker in deutschen Lücken (choice) müssen ungrammatisch sein; Tempus darum über den lateinischen Infinitiv
  wählen lassen (`vg-luecke`, `gg-luecke`), nicht über deutsche Tempusformen.
- Meldungen ab Seite 2: ein Satz zur Regel + eine Frage (Creator), sonst schlägt `explainer-text-load` an.

- vēnisse, vīdisse sind Dehnungsperfekt, nicht v-/u-Perfekt (Creator-Korrektur im Plan) → ohne Glosse nur v-/u-Perfekt,
  fuisse, potuisse.
- Kein „Kopfverb“: nicht belegt, neues Wort neben dem Bildwort von #532 → Kern/Baustein/andocken.
- Keine unbelegten Ortsangaben in der Geschichte (Elefantengehege am Circus Maximus) → neutral formulieren.
