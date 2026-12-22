<h1 align="center">animhelp</h1>

<p align="center">Animatörler için referans kütüphanesi ve zamanlama araçları.</p>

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

animhelp, bir animatörün çalıştığı video ve görsel referansları tek yerde toplar ve kare kare incelemeni sağlar. Saf JavaScript ile yazıldı; çatı veya derleme adımı yok. Uygulamada görünen ad ANIM REFERANCE.

## Özellikler

- **Referans kütüphanesi:** videoları kategori, zorluk ve animasyon prensibine göre süz.
- **İnceleme oynatıcısı:** kare kare ilerleme, hız ayarı, A-B döngüsü, sahne notları ve video üstüne çizim.
- **Görsel panosu:** görsel referansları tarayıcıda topla.
- **Atölye:** kare ve saniye hesaplayıcı (24, 30, 60 FPS), ritim ölçer ve pratik görevleri.
- **Kanal istatistikleri:** bir YouTube kanalının son videosunu ortalamasıyla karşılaştırır.
- **Yedekleme:** tüm veriyi JSON olarak dışa aktar ve geri yükle.

## Kurulum

Kurulacak paket yok. Güncel bir tarayıcı yeterli.

```bash
git clone https://github.com/EOzelkara/animhelp.git
cd animhelp
```

## Kullanım

Küçük bir yerel sunucu başlat, sonra `http://localhost:8000` adresini aç. Dosyayı doğrudan açarsan YouTube videoları oynamayabilir.

```bash
python -m http.server 8000
```

## Proje yapısı

```text
index.html
styles.css
app.js
docs/
```

## Bilinen sınırlar

- Veriler yalnızca tarayıcında saklanır. Tarayıcı verilerini silmeden önce yedek al.
- Başka bir dil seçildiğinde bazı metinler Türkçe kalır.
- Kanal istatistikleri yazarın kanalına ayarlıdır (`app.js` içindeki `YT_CHANNEL_ID`) ve üçüncü taraf aracı servisler kullanır, bu yüzden çalışmayabilir.
- Henüz otomatik test yok.

## Katkılar ve kaynaklar

Efe tarafından yapıldı. Projenin ve belgelerin hazırlanmasında yapay zekâ araçlarından yararlanıldı.

## Lisans

Tüm hakları saklıdır. Kodu burada okuyabilirsin, ancak yazılı izin olmadan kopyalayamaz, değiştiremez, dağıtamaz veya satamazsın. Ayrıntılar: [LICENSE](LICENSE).
