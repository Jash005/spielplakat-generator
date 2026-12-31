[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/J8B82D5UEF)

# Spielplakat-Generator

Ein kleines Webprojekt zum schnellen Erstellen von Sport- und Veranstaltungsplakaten direkt im Browser. Dieses Projekt benötigt Konfigurationsaufwand für die erste Inbetriebnahme. Dannach kann es aber als PHP-Projekt über einen entsprechenden Server einfach und sekundenschnelle bedient werden. Ich stehe für die erste Inbetriebnahme gerne als Unterstützung zur Verfügung.

Über eine einfache Oberfläche lassen sich Spiel- und Veranstaltungsdaten wie Datum, Uhrzeit, Gegner, Mannschaft und Liga auswählen. Anschließend wird automatisch ein fertig gestaltetes Plakat erzeugt, das direkt als Bild heruntergeladen werden kann.

Die gesamte Erstellung erfolgt clientseitig im Browser mit HTML, CSS, PHP, JavaScript und HTML Canvas. Es werden keine Bilder/Informationen auf dem Server gespeichert.

>> ByTheWay - das Projekt ist noch zu Zeiten ohne KI und Vibe-Coding entstanden

## Ziel

Das Projekt dient als Vorlage für den schnellen Aufbau individueller Spielplakate, insbesondere im Sportbereich. Es ist bewusst einfach gehalten und leicht anpassbar.

## Funktionen

- Eingabe von Spiel- und Veranstaltungsdaten
- Auswahl von Gegnern und Mannschaften
- Automatische Plakatgenerierung im Browser
- Herunterladen des fertigen Bildes als Datei
- Einfache Anpassung von Logos, Texten und Layout
- Erweiterbar durch neue Ligen, Teams und Gegner

## Projektstruktur

```text
spielplakat-generator/
├── index.php
├── help.php
├── styleGesamt.css
├── gegnerAuswahl.js
├── gegnerInformationen.json
├── script/
│   └── spielplakatAuswertungSkript.js
├── liga/
│   ├── h_landesliga_1.php
│   └── ...
├── img/
│   └── Vereinslogos/
├── template/
│   ├── Spielplakat_Heim.png
│   └── Spielplakat_Auswaerts.png
└── README.md
```

## Wichtige Dateien

- `index.php` – Startseite mit Formular zur Eingabe der Daten
- `help.php` – Hilfeseite für die Nutzung der Anwendung
- `styleGesamt.css` – Styling der Website
- `gegnerAuswahl.js` – Dynamische Auswahl der verfügbaren Gegner
- `gegnerInformationen.json` – Zentrale Datei mit allen Gegnern, Vereinsdaten und Pfaden zu Logos
- `script/spielplakatAuswertungSkript.js` – Logik zur Positionierung und Darstellung der variablen Inhalte auf dem Plakat
- `liga/` – Definition von Ligen und Zuordnung zu Gegnern
- `img/` – Speicherort für Vereinslogos
- `template/` – Designvorlagen für die Plakatbasis

## Technologien

- HTML – Struktur der Webseite
- CSS – Layout und Design
- PHP – Verarbeitung der Formulardaten
- JavaScript – Logik und Dynamik
- HTML Canvas – Zeichnen des fertigen Plakats
- JSON – Speicherung der Gegnerdaten
- AJAX – Dynamische Auswahl von Gegnern und Ligen

## Funktionsweise

1. Auf der Startseite (`index.php`) werden die Spielinformationen eingetragen.
2. Beim Klick auf „Bild generieren“ werden die Daten an die Auswertungsseite übergeben.
3. Die Auswertungsseite lädt das JavaScript-Skript `script/spielplakatAuswertungSkript.js`.
4. Das Skript verarbeitet die Daten, lädt die benötigten Grafiken und zeichnet das fertige Plakat auf einer Canvas-Oberfläche.
5. Das Plakat wird direkt im Browser angezeigt und kann als Bilddatei heruntergeladen werden.

## Hinweise

- Die Plakate werden ausschließlich im Browser erzeugt.
- Es findet keine dauerhafte Speicherung der generierten Bilder statt.
- Neues Material wie Gegner, Ligen oder Mannschaften wird über die jeweiligen PHP-, JSON- und JavaScript-Dateien ergänzt.
- Das Design kann durch Austausch der PNG-Vorlagen leicht angepasst werden.

## How to ...

Das Projekt ist als Vorlage gedacht und kann individuell erweitert werden. Die wichtigsten Anpassungsschritte sind:

### 1. Gegnerinformationen ergänzen oder ändern

Alle Gegner sind in `gegnerInformationen.json` hinterlegt. Neue Einträge werden am Ende der Datei mit gültiger JSON-Syntax ergänzt.

Wichtige Punkte:

- `id` fortlaufend vergeben
- bestehende JSON-Struktur beibehalten
- Name, Adresse, Abkürzung und Logo-Pfad ergänzen
- Logo im Ordner `img/` speichern

### 2. Gegnerauswahl erweitern

In den jeweiligen Dateien im Ordner `liga/` müssen neue `radio-container`-Einträge ergänzt werden.

Wichtige Punkte:

- `value` muss exakt zum `abk`-Attribut im JSON passen
- Pfad zum Vereinslogo muss korrekt sein
- optional: Inline-Styles für Größe oder Darstellung verwenden

### 3. Weitere Ligen und Mannschaften hinzufügen

Um eine neue Liga oder Mannschaft einzubauen, müssen mehrere Stellen angepasst werden:

1. Neue Datei im Ordner `liga/` anlegen
2. Mannschaften und Gegner in der Datei ergänzen
3. `switch`-Abfrage in `script/spielplakatAuswertungSkript.js` erweitern
4. AJAX-Anfragen in `gegnerAuswahl.js` anpassen

### 4. Plakatvorlage anpassen

Die Plakatvorlage befindet sich im Ordner `template/`.

- `Spielplakat_Heim.png`
- `Spielplakat_Auswaerts.png`

Die Vorlage sollte nur die statischen grafischen Elemente enthalten. Variable Inhalte wie Datum, Uhrzeit, Liga, Gegner und Mannschaft werden später per JavaScript hinzugefügt.

Nach dem Austausch der Vorlage müssen die Textpositionen in `script/spielplakatAuswertungSkript.js` entsprechend angepasst werden.

Wichtige Parameter:

- `x` – horizontale Textposition
- `y` – vertikale Textposition
- `.font` – Schriftart und Größe in px

## Inbetriebnahme

Für den Betrieb wird ein PHP-Server benötigt.

So kann das Projekt lokal gestartet werden:

```bash
php -S localhost:8000
```

Danach im Browser die Seite aufrufen:

```text
http://localhost:8000/
```

Nach dem pullen des Projekts ist es notwendig die Teams und Ligen zu erstellen (das Projekt bringt nur ein Grundgerüst mit). Hierbei unterstütze ich gerne, dafür einfach melden.

## Feature-Work

- Anbindung an eine API, um Gegnerinformationen automatisch zu laden (zuerst Machbarkeit und Erlaubnis prüfen)
- mehrere Plakate für ggf verschiedene Teams einpflegen

## Lizenz

Das Projekt dient als Vorlage und kann frei angepasst und erweitert werden. Das aktuelle Demo Plakat unterliegt meinen Bildrechten.

