# Arrangieren · Kursquiz

50 Fragen zu acht Themen aus dem Hochschulkurs Popular & Arrangement. Jede Frage hat vier Antwortmöglichkeiten, eine richtige Lösung und eine kurze Erklärung. Alle nötigen Beispiele stehen direkt in der Frage. Die Fundstellen in der Auswertung dienen zur Vertiefung.

## Lokal starten

Öffne `index.html` im Browser. Die App besteht aus HTML, CSS und JavaScript und läuft auch offline. Für das Quiz ist kein Konto erforderlich.

Im Modus **Üben** erscheint die Erklärung direkt nach jeder Antwort. Im **Selbsttest** erscheinen die Lösungen in der Auswertung. Dort kannst du deine Fehler gezielt wiederholen. Die Fragen erscheinen in der Reihenfolge des Fragenkatalogs. Nur die Antwortoptionen werden pro Durchgang gemischt. Der letzte Durchgang wird, sofern der Browser lokalen Speicher zulässt, auf dem jeweiligen Gerät gespeichert.

Wähle ein Thema aus, um den Durchgang darauf einzugrenzen. Danach kannst du weitere Themen hinzufügen. **Alle Themen** setzt den Filter zurück.

## Auf GitHub Pages veröffentlichen

1. Entpacke die ZIP-Datei und lade ihren Inhalt ins Hauptverzeichnis eines GitHub-Repositorys mit dem Branch `main`. Die Datei `index.html` soll direkt im Repository liegen.
2. Öffne im Repository **Settings → Pages**.
3. Wähle **Deploy from a branch**, dann **main** und **/(root)**. Speichere mit **Save**.
4. Sobald das Deployment fertig ist, findest du die Adresse unter **Settings → Pages**.

[GitHub Pages – Veröffentlichung aus einem Branch](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Fragen bearbeiten

Der Fragenkatalog steht in `questions.js`. Die Eigenschaft `answer` enthält den nullbasierten Index der richtigen Option. Für bestehende Fragen sollten die IDs eindeutig bleiben. Die Reihenfolge der Einträge in `questions.js` bestimmt die Reihenfolge im Quiz.

## Kursgrundlage

- 15.10. · Jazzakkorde, Funk in Five und Rhythm Changes
- 22.10. · Akkordsymbol, Voicing, Funktion und Partituranalyse
- 29.10. · Form, Textur, Steigerung, Flussaufwärts und harmonischer Rückblick
- 05.11. · Groove-Verantwortung in der Rhythmusgruppe
- 12.11. · Bläsersatz und Big-Band-Grundlagen
- 19.11. · Clave und Montuno, Flamenco
- 26.11. · Pocket Theory und Every Morning Fine
- 03.12. · Spätlicht, Hinterzimmer und Scaler 3 aus den MuseScore-Partituren
- Ergänzung zur Jazzharmonik · Pentatonik-Vortragsblatt und Modal Five
