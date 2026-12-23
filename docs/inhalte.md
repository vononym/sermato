# Texte und Anhänge

## Offenes Textformat

Artikel, Learning Nuggets und Pulse nutzen denselben Editor. Gespeichert werden Bausteine, jeder entspricht genau einem Element von **GitHub Flavored Markdown**, einer Obermenge von CommonMark. Das lesen Teams, Confluence, SharePoint, GitHub und die meisten Werkzeuge. Export als Markdown, HTML und JSON, Import aus Markdown. Umwandlung in beide Richtungen: `inhalt-format.js`, abgesichert in `tests/format.test.js`.

## Anhänge

Jedes Objekt kann Dateien tragen: auf Objektseiten als Abschnitt, in Listen über die Büroklammer. In Tickets ist ein Anhang öffentlich oder intern, interne sehen nur Personen aus Teams, die am Ticket arbeiten dürfen. Hinzufügen und Löschen stehen im Audittrail. Neue Objektarten bekommen einen Eintrag in `O` in `anhang.js`.

Im Prototyp liegen Dateien nur im eigenen Browser. Noch offen: Virenprüfung, Größenregeln je Konto, Ablage in Deutschland.

## Richtext in allen Beschreibungen und Nachrichten

- Jedes mehrzeilige Feld hat eine Werkzeugleiste: fett, kursiv, unterstrichen, Überschrift 1 bis 4, Aufzählung, Nummerierung, Code, Codeblock und Bild. Bilder lassen sich auch einfügen und hineinziehen.
- **Format:** Der Wert bleibt eine Zeichenkette. Formatierter Text beginnt mit dem unsichtbaren Zeichen U+2063, danach folgt Markdown, unterstrichen als `<u>`. Bilder heißen `![Text](datei:ID)`. Text ohne Formatierung bleibt unverändert, alte Daten brauchen keine Umstellung.
- Angezeigt werden nur diese Elemente. Fremdes HTML und Bilder von fremden Adressen werden nie übernommen.
- In Listen, Titeln, CSV, PDF und Aufrufen steht der reine Text (`RichtextLogik.text()`).
- Ohne Werkzeugleiste bleiben Listen von Werten, Suchanfragen und technische Felder (`.mono`, `data-nort`). Knowledge-Artikel haben ihren eigenen Editor.
- Logik in `prototyp/richtext-logik.js`, Oberfläche in `prototyp/richtext.js`.

Anhänge gibt es auch an SLAs, Serviceangeboten, Kennzahlen, Umfragen, Service Journeys, Verbesserungen, Serviceüberprüfungen und Federations.
