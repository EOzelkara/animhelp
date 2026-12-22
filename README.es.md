<h1 align="center">animhelp</h1>

<p align="center">Biblioteca de referencias y herramientas de tiempo para animadores.</p>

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

animhelp reúne las referencias de vídeo e imagen que estudia un animador y permite analizarlas fotograma a fotograma. Está escrito en JavaScript puro, sin framework ni compilación. El nombre que aparece en la aplicación es ANIM REFERANCE.

## Funciones

- **Biblioteca:** filtra vídeos por categoría, dificultad y principio de animación.
- **Reproductor de estudio:** avance por fotogramas, velocidad, bucle A-B, notas de escena y dibujo sobre el vídeo.
- **Tablero de imágenes:** reúne referencias visuales en el navegador.
- **Taller:** calculadora de fotogramas y segundos (24, 30, 60 FPS), medidor de ritmo y retos de práctica.
- **Estadísticas del canal:** compara el último vídeo de un canal de YouTube con su media.
- **Copia de seguridad:** exporta y restaura todo en JSON.

## Instalación

No hay paquetes que instalar. Basta un navegador actual.

```bash
git clone https://github.com/EOzelkara/animhelp.git
cd animhelp
```

## Uso

Inicia un pequeño servidor local y abre `http://localhost:8000`. Si abres el archivo directamente, es posible que los vídeos de YouTube no se reproduzcan.

```bash
python -m http.server 8000
```

## Estructura del proyecto

```text
index.html
styles.css
app.js
docs/
```

## Limitaciones conocidas

- Los datos se guardan solo en tu navegador. Haz una copia antes de borrar los datos del navegador.
- Algunos textos siguen en turco al elegir otro idioma.
- Las estadísticas usan el canal del autor (`YT_CHANNEL_ID` en `app.js`) y servicios proxy de terceros, por lo que pueden fallar.
- Todavía no hay pruebas automáticas.

## Créditos

Creado por Efe. Se usaron herramientas de IA al preparar el proyecto y su documentación.

## Licencia

Todos los derechos reservados. Puedes leer el código aquí, pero no copiarlo, modificarlo, distribuirlo ni venderlo sin permiso por escrito. Consulta [LICENSE](LICENSE).

---

<sub>Esta traducción se hizo de forma automática.</sub>
