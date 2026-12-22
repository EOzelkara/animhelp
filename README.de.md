<h1 align="center">animhelp</h1>

<p align="center">Referenzbibliothek und Timing-Werkzeuge für Animatoren.</p>

<p align="center">
  <a href="README.md">🇺🇸 English</a> |
  <a href="README.tr.md">🇹🇷 Türkçe</a> |
  <a href="README.de.md">🇩🇪 Deutsch</a> |
  <a href="README.es.md">🇪🇸 Español</a> |
  <a href="README.ja.md">🇯🇵 日本語</a> |
  <a href="README.ar.md">🇸🇦 العربية</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white" alt="Vanilla JavaScript">
  <img src="https://img.shields.io/badge/HTML%20%2F%20CSS-no%20build-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML and CSS, no build step">
  <img src="https://img.shields.io/badge/data-stays%20in%20browser-purple?style=for-the-badge" alt="Data stays in the browser">
  <img src="https://img.shields.io/badge/interface-TR%20EN%20JA%20AR-blue?style=for-the-badge" alt="Interface languages: Turkish, English, Japanese, Arabic">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-all%20rights%20reserved-red?style=for-the-badge" alt="All rights reserved"></a>
</p>

<p align="center">
  <img src="docs/workshop.png" alt="animhelp workshop: frame calculator and rhythm meter" width="800">
  <img src="docs/library.png" alt="animhelp library with sample references" width="800">
</p>

animhelp sammelt Video- und Bildreferenzen an einem Ort und erlaubt das Studium Bild für Bild. Es ist in reinem JavaScript geschrieben, ohne Framework und ohne Build-Schritt. In der App erscheint der Name ANIM REFERANCE.

## Funktionen

- **Referenzbibliothek:** Videos nach Kategorie, Schwierigkeit und Animationsprinzip filtern.
- **Analyse-Player:** Einzelbildschritte, Tempo, A-B-Schleife, Szenennotizen und Zeichnen über dem Video.
- **Bildtafel:** Bildreferenzen im Browser sammeln.
- **Werkstatt:** Rechner für Bilder und Sekunden (24, 30, 60 FPS), Rhythmusmesser und Übungsaufgaben.
- **Kanalstatistik:** vergleicht das neueste Video eines YouTube-Kanals mit dem Durchschnitt.
- **Sicherung:** alle Daten als JSON exportieren und wiederherstellen.

## Installation

Keine Pakete nötig. Ein aktueller Browser genügt.

```bash
git clone https://github.com/EOzelkara/animhelp.git
cd animhelp
```

## Verwendung

Einen kleinen lokalen Server starten und `http://localhost:8000` öffnen. Wird die Datei direkt geöffnet, spielen YouTube-Videos eventuell nicht ab.

```bash
python -m http.server 8000
```

## Projektstruktur

```text
index.html
styles.css
app.js
docs/
```

## Bekannte Einschränkungen

- Die Daten liegen nur im Browser. Vor dem Löschen der Browserdaten eine Sicherung erstellen.
- Einige Texte bleiben auch bei anderer Sprachwahl auf Türkisch.
- Die Kanalstatistik ist auf den Kanal des Autors eingestellt (`YT_CHANNEL_ID` in `app.js`) und nutzt Proxy-Dienste Dritter, sie kann daher ausfallen.
- Es gibt noch keine automatischen Tests.

## Mitwirkung und Quellen

Erstellt von Efe. Bei der Vorbereitung des Projekts und der Dokumentation wurden KI-Werkzeuge verwendet.

## Lizenz

Alle Rechte vorbehalten. Der Code darf hier gelesen, aber ohne schriftliche Erlaubnis nicht kopiert, verändert, verbreitet oder verkauft werden. Siehe [LICENSE](LICENSE).

---

<sub>Diese Übersetzung wurde maschinell erstellt.</sub>
