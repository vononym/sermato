# Learning Nuggets

Kurze Lerneinheiten in der Wissensdatenbank: Artikel der Art „Learning Nugget“ mit Inhalt und drei Fragen. Jedes Nugget gehört zu einem Service.

## Regeln

- Abschluss nur mit drei richtigen Antworten. Fragen und Antworten werden gemischt, Fehlversuche nennen nicht, welche Antwort richtig war.
- Zuweisen an Person, Team, Konto, Gruppe, Organisation, Standort, Gebäude, Zugriffsrolle, Servicerolle oder alle Nutzer eines Service, einer Serviceumgebung oder eines Angebots. Dynamische Zuweisungen erfassen auch Menschen, die später dazukommen.
- Zuweisen dürfen Globaler Admin, Kontoadmin im eigenen Konto und Knowledge Manager für ihren Service.
- Frist, Wiederholung und Mindestversion sind je Zuweisung einstellbar. Bei einer neuen Version entscheidet der Knowledge Manager, ob Abschlüsse gültig bleiben.
- Abschlüsse werden nur angehängt. Prüfungsversuche speichern keine Antworten.

## Aufbau

`lern-logik.js` hat zwei Teile: Regeln und einen Dienst, der den Server nachbildet. Nur er kennt die richtigen Antworten und schließt ab. Speicher: `lr` Regeln, `lz` Zuweisungen, `la` Abschlüsse, `lv` Versuche, `wk` Einstellungen.
