# Organisationen und Serviceanbieter

Jeder Service hat genau einen Serviceanbieter: die Organisation, die ihn erbringt.

- **Intern oder extern:** Ohne übergeordnete Organisation ist eine Organisation automatisch extern. Hat sie eine, zählt das Ende der Kette: Führt sie zum eigenen Unternehmen, ist sie intern, sonst extern.
- **Sichtbarkeit:** Im Organisationskonto angelegt, sehen und wählen sie alle Support-Konten. In einem Support-Konto angelegt, nur dieses Konto.
- **Dieselbe Firma in zwei Konten:** Beim Anlegen und Umbenennen vergleicht SerMaTo die Namen ohne Rechtsform, Umlaute und Satzzeichen und erkennt Tippfehler. Bei einem Treffer fragt es, ob es dieselbe Firma ist. Bei Ja wandert sie samt übergeordneten Organisationen in das Organisationskonto.
- **Getrennte Angaben:** Ansprechpartner, Kundennummer und Notiz gehören dem jeweiligen Konto. Auch die Liste der erbrachten Services zeigt nur die des eigenen Kontos. Der Globale Admin sieht alles.
- Name und Zuordnung ändert das Konto, solange die Organisation nur ihm gehört, danach der Globale Admin.
- Die Rückfrage nennt den Namen der gefundenen Organisation, aber nicht, in welchem Konto sie steht.

## Personen

Jede Person gehört zu genau einer Organisation, siehe `stammdaten.md`. Eine Organisation mit zugeordneten Personen lässt sich nicht löschen.

## Webseite und Icon

- **Extern:** Ist die Webseite gefüllt, erscheint das Favicon dieser Seite als Icon, sonst das Standard-Icon.
- **Intern:** Das Icon wird von Hand gewählt, aus den Symbolen oder als eigenes Bild.
- Erlaubt sind nur öffentliche https-Adressen. Beim Zusammenführen bleibt die Webseite erhalten.
- Auf dem Server holt SerMaTo das Favicon einmal, prüft es und speichert es. So erfährt keine fremde Seite, wer SerMaTo nutzt. Der Prototyp fragt `/favicon.ico` direkt aus dem Browser. Wo das gesperrt ist, zum Beispiel im Artefakt, bleibt das Standard-Icon.
