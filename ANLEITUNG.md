# Gym-Tracker installieren

Der Ordner `docs` enthält die App und wird über GitHub Pages veröffentlicht. Der Ordner heißt so, weil Pages nur das Hauptverzeichnis oder `docs` als Quelle zulässt. Trainingsdaten gehören nicht ins Repository, auch nicht `startdaten.json` oder Sicherungen.

## 1. Mit GitHub Pages veröffentlichen

Pages braucht ein öffentliches Repository oder ein kostenpflichtiges GitHub-Konto (Pro). Die App-Seite selbst ist in beiden Fällen öffentlich erreichbar. Sie enthält nur Programmcode, deine Trainings bleiben auf dem Gerät.

1. Im Repository Settings → Pages öffnen.
2. Unter „Build and deployment“ bei „Source“ den Eintrag „Deploy from a branch“ wählen.
3. Als Branch `main` und als Ordner `/docs` wählen, dann „Save“.
4. Warten, bis oben auf der Seite die Adresse und „Visit site“ erscheinen. Das kann einige Minuten dauern.

Die Adresse hat die Form `https://<benutzername>.github.io/gym-tracker/`.

## 2. Auf dem iPhone installieren

1. Die Adresse in Safari öffnen.
2. Teilen → Zum Home-Bildschirm. Falls die Option „Als Web-App öffnen“ erscheint, eingeschaltet lassen.
3. Die App ab jetzt nur über das neue Symbol öffnen. Safari und App haben getrennte Daten.

## 3. Deine Trainings einlesen

1. `startdaten.json` auf das iPhone bringen, zum Beispiel per AirDrop oder iCloud Drive.
2. In der App: Daten → Sicherung einlesen.
3. Danach einmal im Flugmodus öffnen, um die Offline-Nutzung zu prüfen.

## Sicherung auf einem anderen Gerät einspielen

1. Auf dem alten Gerät: Daten → Sicherung speichern.
2. Auf dem anderen Gerät: Daten → Sicherung einlesen.

Du kannst dieselbe oder eine überlappende Sicherung beliebig oft einlesen. Jeder Eintrag hat eine feste Kennung und wird nur einmal angelegt. Wurde ein Eintrag geändert oder gelöscht, gilt der neuere Stand. Eine ältere Sicherung holt Gelöschtes deshalb nicht zurück.

## Wichtig

- Sichere nach jedem Training mit „Jetzt sichern“ nach iCloud Drive. Der Knopf erscheint, sobald du das Training beendest. Unter „Daten“ geht es jederzeit. Wird die App gelöscht, sind die Daten auf dem iPhone weg.
- Ändere die Webadresse nicht ohne vorherige Sicherung, benenne also auch das Repository nicht um. Eine neue Adresse startet mit leeren Daten.
- Für eine neue Version die Dateien in `docs` auf `main` ersetzen und in `sw.js` die Nummer bei `V` erhöhen. Wurde das Skript in `index.html` geändert, muss auch die Prüfsumme `sha256-…` oben in der Datei neu berechnet sein, sonst bleibt die App leer. Die Trainings bleiben erhalten. Auf dem iPhone die App mit Internetverbindung öffnen, kurz warten, ganz schließen und erneut öffnen.
