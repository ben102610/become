# BECOME. PWA – Update 0.4

Enthält alle Funktionen aus Update 0.3. Zusätzlich wurde der Service-Worker-Cache auf v4 aktualisiert, damit Browser die neue Version leichter übernehmen.

Enthaltene Funktionen:
- Unter „Bereiche“ gibt es für jeden Lebensbereich „Aufgaben ansehen“.
- Die Detailansicht zeigt die zugeordneten Routinen, Punkte und Wiederholungen.
- Routinen können direkt aus der Bereichs-Detailansicht bearbeitet werden.
- Bereiche können gelöscht werden. Zur Sicherheit fragt die App nach einer Bestätigung; die zugeordneten Routinen werden dann ebenfalls aus der aktiven Planung entfernt.
- Bereiche können weiterhin über das Formular neu hinzugefügt werden.
- Routinen bearbeiten/löschen und gleich gewichteter Haupt-Score aus Update 0.2 bleiben enthalten.

## GitHub Pages aktualisieren
1. Vor dem Update in BECOME. unter „Mehr“ ein JSON-Backup exportieren.
2. ZIP entpacken.
3. Im GitHub-Repository `become` → Add file → Upload files.
4. Die sieben Dateien aus diesem Ordner direkt ins Repository-Hauptverzeichnis ziehen.
5. Commit changes bestätigen. GitHub Pages veröffentlicht automatisch.

Hinweis: Daten bleiben lokal im Browser. Historische Punktstände sind noch nicht vollständig unveränderlich gespeichert.
