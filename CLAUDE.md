# Regeln für SerMaTo

## Design: Google Material 3 mit M3 Expressive, je Konto wahlweise Microsoft Fluent 2 oder Apple Liquid Glass

- Jedes Konto wählt zwischen Material 3 (Standard), Fluent 2 und Liquid Glass, Regeln stehen in `docs/designsysteme.md`. Komponenten entstehen für Material 3, Abweichungen stehen nur in `FLUENT` und `GLAS` in `prototyp/designsystem.js`. Neue Icons bekommen gleich einen Eintrag in `prototyp/fluent-icons.js`. Neue Ansichten in allen drei prüfen. Glas nur für Navigation und Bedienung, nie für Inhalte.
- Die folgenden Punkte beschreiben Material 3. Maßgeblich ist https://m3.material.io. Keine weiteren Designsysteme oder UI-Bibliotheken mit eigenem Stil (z. B. Bootstrap, Tailwind-Themes, shadcn).
- Nur Komponenten, die Material 3 kennt. Fehlt etwas, wird es aus Material-3-Komponenten zusammengesetzt.
- Farben nur über Farbrollen (`--md-sys-color-*`), erzeugt mit Googles `material-color-utilities` aus drei Ausgangsfarben (Primär, Sekundär, Tertiär) des Konto-Designs, siehe `docs/konten.md`. Keine freien Farbwerte in Komponenten.
- Standard ist die SerMaTo-Marke: Tomatenrot `#FF3B30`, Blattgrün `#7CC242`, Navy `#0B0F1A`, Hellgrau `#F5F7FA`, Weiß. Nur für sie sind die Rollenwerte fest hinterlegt (`MARKE`), jedes Paar aus Fläche und Text hat mindestens 4,5:1 Kontrast. Tomatenrot ist Akzent, nie Fehlerfarbe.
- Logo: `prototyp/logo.png`, nicht verändern. Auf dunklem Grund steht es auf einer hellgrauen Fläche.
- Icons, die einem Objekt zugewiesen sind, erscheinen immer in der Icon-Farbe des Kontos (`--i-<konto>`), Flächen und Text dazu in `--c-<konto>` und `--o-<konto>`.
- Zeiten immer in der Zeitzone, Beträge in der Währung des Konto-Designs anzeigen.
- Schrift Roboto in der Material-3-Typskala, Icons nur Material Symbols Outlined.
- Formen, State Layer, Abstände und Breakpoints nach Material 3. Helles und dunkles Schema gehören immer dazu.
- **M3 Expressive ist Standard:** Bewegung über Federkurven des Schemas „Expressive“ (Tokens `--spring-*` und `--fx-*`), betonte Typografie, größere Eckenradien, Formwandel bei Druck und Auswahl, Material Shapes, verbundene Button-Gruppen, segmentierte Listen, gewellter Fortschrittsbalken.
- Google liefert die Expressive-API als `MaterialExpressiveTheme` in Jetpack Compose (Android). Für das Web gibt es davon keine offizielle Fassung; im Web werden die Vorgaben als CSS-Tokens und eigene Komponenten umgesetzt. Referenz für Größen und Verhalten ist Compose Material3.
- Bei `prefers-reduced-motion` entfallen Bewegungen.

## Service im Mittelpunkt

- **Bei jeder Funktion zuerst klären, wie sie mit Services zusammenhängt.** Jedes neue Objekt gehört zu mindestens einem Service, direkt oder nachvollziehbar abgeleitet, und erscheint auf der Serviceseite.
- Listen bekommen eine filterbare Spalte „Service“, Detailseiten zeigen die Services mit dem Weg der Ableitung. Speichern ohne Bezug ist nicht möglich.
- Gilt etwas wirklich für alle Services, wird das ausdrücklich gewählt (`*`), nie stillschweigend angenommen.
- Abhängigkeiten stehen nur in einem Graphen: `REM.kanten()`.

## Servicekatalog

- Der Servicekatalog ist der Kern des Datenmodells, siehe `docs/servicekatalog.md`. Jedes Ticket gehört zu Service, Serviceumgebung und SLA.
- Begriffe einheitlich verwenden: Service, Serviceumgebung (englisch Service Environment, nicht „Instanz“ oder „Bereitstellung“), Serviceangebot, SLA. Musterbeispiel: Netzwerkdruck, Netzwerkdruck Hamburg, Premium Netzwerkdruck, Premium Netzwerkdruck in Hamburg für VIPs.
- Jeder Service gehört zu höchstens einer Servicekategorie, höchstens zwei Stufen. „Kategorie“ meint immer die Servicekategorie, Serviceanfrage und Störung sind Ticketarten.
- Konsumenten sehen nur Serviceumgebungen mit aktivem SLA.

## Rollenmodell

- Zugriffsrollen (was jemand darf) stehen in `docs/rollenmodell.md`: Mitarbeiter, Experte, Admin mit Kontoadmin und Globalem Admin. Servicerollen (wer für einen Service zuständig ist) stehen in `docs/servicekatalog.md`. Beides nie vermischen.
- Jede neue Funktion legt fest, welche Zugriffsrolle sie nutzen darf. Rechte werden auf dem Server geprüft, nicht nur in der Oberfläche.

## Self-Service-Portal

- Mitarbeitende arbeiten nur im Portal, nie in der Oberfläche der Experten. Regeln stehen in `docs/portal.md`.
- KI-Antworten nie ungeprüft übernehmen: `pruefen()` lässt nur Services zu, für die die Person ein gültiges SLA hat. Die KI bekommt auch nur diese genannt.
- Das Portal muss ohne KI funktionieren. Vor dem Absenden bestätigt immer ein Mensch.
- Im Portal gilt: erst Kategorie, dann Service, dann Serviceumgebung (`docs/portal.md`). Formen der Icons über `sq(a, ic, form)` mit `svc` oder `umg`, Kategorien über `PKM.katIc(k)`, dazu immer die Art als Wort.
- Keine internen Begriffe (SLA, Umlage) in Texten für Mitarbeitende, Namen von SLAs ausgenommen. „Serviceumgebung“ steht nur als Art eines Eintrags.

## Kanäle

- Regeln stehen in `docs/kanaele.md`, die Logik nur in `prototyp/kanal-logik.js`. Tickets aus jedem Kanal entstehen über `sende()` in `portal.js`.
- Neue Ereignisse, die Mitarbeitende betreffen, bekommen einen Eintrag in `ANLASS`. Interne Nachrichten, vertrauliche Felder und Inhalte geschützter Konten nie in einen Chat geben.

## Konten

- Zwei Ebenen: Organisationskonto (`S.co`, in Texten „Organisation“, nicht „Unternehmen“) und Support-Konten, siehe `docs/konten.md`.
- Jede neue Einstellung klärt: nur Organisation, geerbt oder je Konto. Leerer Wert heißt geerbt, geerbte Werte nie kopieren.
- Im Portal gilt das Portal-Design (`PO`), im Arbeitsbereich die Farben des Kontos (`cols3`).

## Fokus und Vertretung

- Regeln stehen in `docs/fokus.md`, die Logik nur in `prototyp/fokus-logik.js`.
- Die Arbeitsliste heißt **Fokus**, nie Inbox oder Tickets. Neue Arten von Arbeit liefern ihre Einträge an `liste()` in `prototyp/fokus.js`.
- Servicerollen nie direkt vergleichen: `hat(s, rolle)` prüft Rolle und Vertretung, `inhaber()` liefert Personen, `rolle(s, bst, k)` das Team samt Überschreibung der Serviceumgebung.
- `admE()` ist der echte Kontoadmin, `adm()` auch die Vertretung. Rechte vergeben darf nur `admE()`.

## Barrierefreiheit

- Maßstab ist WCAG 2.2 AA mit EN 301 549 V4.1.1, Regeln stehen in `docs/barrierefreiheit.md`. Jede neue Ansicht wird hell, dunkel und bei 320 Pixel Breite geprüft.

## Sprachen

- Regeln stehen in `docs/sprachen.md`. Neue Texte entstehen auf Deutsch und bekommen sofort einen Eintrag in `prototyp/sprache-texte.js`.
- Neue Inhaltsfelder in `inhalte()` in `prototyp/sprache.js` aufnehmen, vertrauliche mit `ki: 0`.

## Nachrichten, Organisationen, Ansichten

- Regeln stehen in `docs/nachrichten.md`, `docs/organisationen.md` und `docs/ansichten.md`, die Logik nur in den Dateien `*-logik.js`.
- Den Status ändern nur zuständige Teams: `darfSchritt`, `darfTicket`. Interne Nachrichten nie im Portal, im Audittrail oder in der Verwaltung zeigen.
- Neue Objektlisten nutzen immer `av(typ)`.

## Navigation

- Links die Leiste mit Menü, Hinzufügen-Knopf und Bereichen. Der Hinzufügen-Knopf ist `button.fab` in der Ansicht und wandert von selbst in die Leiste.
- Einstellungen stehen im Menü der Person: Profil, Konto, Organisation.
- Das Band oben rechts zeigt die Systemumgebung (DEV, QA, PROD) aus `prototyp/umgebung.js`. Sie ist nicht die Serviceumgebung.

## Flows

- Regeln stehen in `docs/flows.md`, die Logik nur in `prototyp/workflow-logik.js`.
- Neue Objekte bekommen einen Eintrag in `O` und ihre Auslöser in `AUS` in `prototyp/workflow.js`.
- Tickets und Vorgänge speichern ihre Schritte fest. Niemand genehmigt seinen eigenen Vorgang.

## Wissen

- Regeln stehen in `docs/wissen.md`, die Logik nur in `prototyp/wissen-logik.js`.
- Nur ein Knowledge Manager des Service schaltet produktiv, es kann mehrere geben.

## Formulare

- Regeln stehen in `docs/formulare.md`, die Logik nur in `prototyp/formular-logik.js`.
- Tickets speichern einen festen Stand des Formulars. Änderungen am Formular ändern nie alte Tickets.
- Werte vertraulicher Felder nie in den Audittrail und nie an die KI geben.

## Zeiten, Projekte, Abwesenheit

- Regeln stehen in `docs/zeiten.md`, `docs/projekte.md` und `docs/abwesenheit.md`, gerechnet wird nur in `prototyp/zeit-logik.js`. Die Schnittstelle steht in `docs/api/abrechnung.yaml` und muss zu `nutzlast()` passen.
- Neue Objektseiten bekommen „Zeiten“ über `haenge()` in `zeit.js`, neue Objektarten einen Eintrag in `O` in `anhang.js`.
- Beträge sind ganze Cent, Dauern ganze Minuten. Niemand gibt eigene Zeiten oder eigenen Urlaub frei. Abgerechnetes nie ändern, nur korrigieren.
- Krankheit sehen nur die Person, ihre Vorgesetzten und die Personalstelle. Überall sonst, auch im Audittrail, steht nur „abwesend“. Nie nach der Diagnose fragen, nie an KI oder Schnittstelle geben.

## Servicekosten

- Regeln, Rechte und Datenmodell stehen in `docs/servicekosten.md`. Gerechnet wird nur in `prototyp/kosten-rechnen.js`, Texte stehen in `prototyp/kosten-texte.js`.
- Nach jeder Änderung an der Rechenlogik: `node --test tests/*.test.js`.
- Unbekannte Kosten nie als 0 behandeln.

## Changes und Change-Kalender

- Regeln stehen in `docs/aenderungen.md` und `docs/change-kalender.md`, die Logik nur in `prototyp/kalender-logik.js`. Kein Standard Change.
- Kalendereinträge nie speichern, sie entstehen aus `r.fen`, `r.auf` und `S.kz`. Mögliche Auswirkungen nie als geplant zeigen.
- Konflikte nie löschen, nur ihren Status ändern. Genehmigungen nie still entwerten.
- Ereignisfarben nur aus `KFARB`, immer mit Symbol, Muster und Text.

## Resilience

- Regeln stehen in `docs/resilience.md`, Schwellen und Fristen nur in `prototyp/resilienz-recht.js` mit Fundstelle, Logik in `prototyp/resilienz-logik.js`.
- Nie Konformität behaupten, nie Schwellen erfinden, Unbekanntes nie als „nein“ oder 0 behandeln.
- Vorhandene Objekte ergänzen statt verdoppeln. Inhalte nur mit Resilience-Rolle zeigen.

## Lernen, Pulse, Stammdaten, Anhänge

- Regeln stehen in `docs/lernen.md`, `docs/pulse.md`, `docs/stammdaten.md`, `docs/kontaktkarte.md` und `docs/inhalte.md`.
- Richtige Antworten kennt nur der Dienst in `lern-logik.js`. Meldungen aus Modulen laufen über `PUM.setze()`.
- Bestellbare Produkte laufen immer über Service, SLA und Anfragevorlage und erscheinen erst nach Auswahl des Services, Regeln in `docs/stammdaten.md`, Logik in `prototyp/produkte-logik.js`.
- Jede Person gehört zu genau einer Organisation (`ORM.orgVon`), daraus folgen keine Rechte.
- Neue Objektarten bekommen Anhänge über `O` in `anhang.js`. Attribute `data-…` je Modul eindeutig benennen, alle Module hören auf dieselben Eingaben.

## Servicequalität

- Regeln stehen in `docs/servicequalitaet.md`, gerechnet wird nur in `prototyp/qualitaet-logik.js`. Keine XLAs, Serviceumgebung statt Serviceinstanz.
- Zielwerte stehen nur in der Angebotsversion, nie am SLA. Aktive Versionen nie ändern.
- Fehlende Messwerte nie als 0 oder negativ behandeln. Zusammenhänge nie als Ursache zeigen.
- Jedes SLA hat einen Typ: `out`, `in` oder `sup`.

## Sicherheit und Federation

- Regeln stehen in `docs/sicherheit.md`. Jede Liste mit Tickets fragt `app.sieht(r)`, Ereignisse `app.siehtEv(e)`.
- Aufgaben an andere Konten nur, wenn `SIM.aufgOk()` es erlaubt.

## Richtext, Vorschau, Bilder

- Mehrzeilige Felder bekommen die Werkzeugleiste von selbst, technische Felder tragen `data-nort` oder `.mono`. Wo reiner Text nötig ist: `RichtextLogik.text()`.
- Neue Objektarten bekommen einen Eintrag in `prototyp/vorschau.js`, siehe `docs/vorschau.md`.
- Icons von Organisationen kommen aus `BIM.org(o)`, Bilder von Personen aus `avt(u)`.

## Automatisierung

- Regeln stehen in `docs/flows.md`, die Logik nur in `prototyp/automat-logik.js`. Zugangsdaten nur als `{{geheim.NAME}}`, Inhalte von Aufrufen nie in den Audittrail.
- Testantworten immer als Test kennzeichnen, in PROD gibt es sie nicht.

## Auswirkung

- Jede Störung hat eine Auswirkung (`r.ausw`), Standard `niedrig`. Hochgestuft wird nur in `prototyp/auswirkung-logik.js`, immer mit Ereignis im Audittrail.

## Audittrail

- Jede neue Funktion, die etwas ändert, schreibt ein Ereignis in den Audittrail. Felder und Regeln stehen in `docs/audittrail.md`.
- Ereignisse werden nur angehängt, nie geändert.
- Auswertungen in FlowIQ werden nur aus dem Audittrail berechnet und zeigen Bereiche, keine einzelnen Personen.

## Begriffe

- Prozesse, Workflows und Abläufe heißen in Oberfläche und Dokumentation immer **Flow** (der Flow, die Flows), auch Redaktions-Flow und Standard-Flow. Ein laufender Flow an einem Objekt heißt Vorgang.
- Das Process-Mining-Modul heißt **FlowIQ**.
- Dateinamen und Bezeichner im Code (`workflow.js`, `prozessFehler`) bleiben, sie sind nirgends sichtbar.

## Sprache

Oberfläche und Dokumentation auf Deutsch, Anrede „du“.
