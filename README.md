<h1 align="center">animhelp</h1>

<p align="center">A reference library and timing toolkit for animators.</p>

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

animhelp keeps the video and image references an animator studies in one place and lets you examine them frame by frame. It is written in plain JavaScript, with no framework and no build step. The name shown in the app is ANIM REFERANCE.

## Features

- **Reference library:** filter videos by category, difficulty and animation principle.
- **Study player:** frame stepping, speed control, A-B loop, scene notes and drawing over the video.
- **Image board:** collect image references in the browser.
- **Workshop:** frame and second calculator (24, 30, 60 FPS), tap-tempo rhythm meter and practice challenges.
- **Channel stats:** compares the latest video of a YouTube channel with its average.
- **Backup:** export and restore everything as JSON.

## Installation

No packages to install. Any modern browser works.

```bash
git clone https://github.com/EOzelkara/animhelp.git
cd animhelp
```

## Usage

Start a small local server, then open `http://localhost:8000`. YouTube videos may not play if you open the file directly.

```bash
python -m http.server 8000
```

## Project structure

```text
index.html
styles.css
app.js
docs/
```

## Known limitations

- Data is stored only in your browser. Take a backup before clearing browser data.
- Some texts stay in Turkish when another language is selected.
- Channel stats are set to the author's channel (`YT_CHANNEL_ID` in `app.js`) and use third-party proxy services, so they can fail.
- There are no automated tests yet.

## Credits

Made by Efe. AI tools were used while preparing the project and its documentation.

## License

All rights reserved. You may read the code here, but you may not copy, change, distribute or sell it without written permission. See [LICENSE](LICENSE).
