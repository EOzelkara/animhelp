<h1 align="center">animhelp</h1>

<p align="center">مكتبة مراجع وأدوات توقيت لرسّامي الرسوم المتحركة.</p>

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

<div dir="rtl">

يجمع animhelp مراجع الفيديو والصور التي يدرسها رسّام الرسوم المتحركة في مكان واحد، ويتيح فحصها إطارًا بإطار. كُتب بلغة JavaScript الخالصة دون إطار عمل أو خطوة بناء. الاسم الظاهر داخل التطبيق هو ANIM REFERANCE.

## الميزات

- **مكتبة المراجع:** تصفية الفيديوهات حسب الفئة والصعوبة ومبدأ التحريك.
- **مشغّل للدراسة:** تنقل بالإطارات، وتحكم بالسرعة، وتكرار A-B، وملاحظات للمشاهد، ورسم فوق الفيديو.
- **لوحة الصور:** جمع مراجع الصور داخل المتصفح.
- **الورشة:** حاسبة الإطارات والثواني (24 و30 و60 FPS)، ومقياس إيقاع، وتحديات تدريب.
- **إحصاءات القناة:** تقارن أحدث فيديو في قناة YouTube بمتوسطها.
- **النسخ الاحتياطي:** تصدير كل البيانات بصيغة JSON واستعادتها.

## التثبيت

لا توجد حزم للتثبيت. يكفي متصفح حديث.

</div>

```bash
git clone https://github.com/EOzelkara/animhelp.git
cd animhelp
```

<div dir="rtl">

## الاستخدام

شغّل خادمًا محليًا صغيرًا ثم افتح <code dir="ltr">http://localhost:8000</code>. قد لا تعمل فيديوهات YouTube إذا فتحت الملف مباشرة.

</div>

```bash
python -m http.server 8000
```

<div dir="rtl">

## بنية المشروع

</div>

```text
index.html
styles.css
app.js
docs/
```

<div dir="rtl">

## القيود المعروفة

- تُحفظ البيانات في متصفحك فقط. خذ نسخة احتياطية قبل مسح بيانات المتصفح.
- تبقى بعض النصوص بالتركية عند اختيار لغة أخرى.
- إحصاءات القناة مضبوطة على قناة المؤلف (<code dir="ltr">YT_CHANNEL_ID</code> في <code dir="ltr">app.js</code>) وتستخدم خدمات وسيطة خارجية، لذلك قد تفشل.
- لا توجد اختبارات آلية بعد.

## المساهمات والمصادر

من إعداد Efe. استُخدمت أدوات الذكاء الاصطناعي في إعداد المشروع ووثائقه.

## الترخيص

جميع الحقوق محفوظة. يمكنك قراءة الشيفرة هنا، لكن لا يجوز نسخها أو تعديلها أو توزيعها أو بيعها دون إذن كتابي. راجع [LICENSE](LICENSE).

---

<sub>هذه الترجمة آلية.</sub>

</div>
