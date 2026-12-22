(() => {
  'use strict';

  const STORAGE_KEY = 'animhelp_references_v1';
  const IMAGES_STORAGE_KEY = 'animreferance_images_v1';
  const CHANNEL_STATS_KEY = 'animhelp_channel_stats_v1';
  const CHALLENGES_DONE_KEY = 'animhelp_challenges_done_v1';
  const LANG_STORAGE_KEY = 'animreferance_lang_v1';

  const YT_CHANNEL_ID = 'UC6dpICgFYJwG5Hz8Ns7RvWw';
  const CORS_PROXIES = [
    'https://api.allorigins.win/raw?url=',
    'https://api.codetabs.com/v1/proxy?quest=',
    'https://corsproxy.io/?url=',
  ];

  const CATEGORIES = ['Dövüş', 'Efekt', 'Sıradan', 'Diğer'];
  const DIFFICULTIES = ['Başlangıç', 'Orta', 'İleri'];
  const TECHNIQUES = [
    'Anticipation',
    'Impact Frame',
    'Smear Frame',
    'Squash & Stretch',
    'Follow Through',
    'Arcs',
    'Zamanlama',
  ];

  const CATEGORY_CLASS_MAP = {
    Dövüş: 'cat-dovus',
    Efekt: 'cat-efekt',
    Sıradan: 'cat-siradan',
    Diğer: 'cat-diger',
  };

  const DIFFICULTY_CLASS_MAP = {
    Başlangıç: 'diff-baslangic',
    Orta: 'diff-orta',
    İleri: 'diff-ileri',
  };

  // 4 Dil Desteği (Türkçe, İngilizce, Japonca, Arapça)
  const I18N = {
    tr: {
      btnCreate: 'Yeni Bir Yardım Oluştur',
      btnRandom: 'Rastgele İlham / Pratik Seç',
      brandSubtitle: 'Kare kare ilham, sahne analizi ve gelişim arşivin',
      tabLibrary: 'Animasyon Kütüphanem',
      tabImages: 'Görsel Referanslar',
      tabStats: 'Kanal İstatistiklerim',
      tabWorkshop: 'Animatör Atölyesi',
      catAll: 'Tümü',
      catFight: 'Dövüş',
      catEffect: 'Efekt',
      catCasual: 'Sıradan',
      catOther: 'Diğer',
      labelPrinciples: 'Prensip & Teknik:',
      labelDifficulty: 'Zorluk:',
      diffBeginner: 'Başlangıç',
      diffMedium: 'Orta',
      diffHard: 'İleri',
      btnResetFilters: 'Filtreleri Temizle',
      searchPlaceholder: 'Referans ismine göre ara...',
      btnEmptyAdd: 'İlk Referansını Ekle',
      imgDropTitle: 'Referans Görsellerini Buraya Aktar',
      imgDropDesc: 'Bilgisayarından görsel sürükleyip bırak veya dosya seçerek poz / karakter / sahne panona ekle.',
      btnSelectImages: 'Görsel Seç & Aktar',
      btnAddImageUrl: 'Görsel Ekle',
      imgEmptyTitle: 'Henüz referans görsel aktarılmadı',
      imgEmptyDesc: 'Yukarıdaki alandan bilgisayarındaki görselleri veya web bağlantılarını buraya aktarabilirsin.',
      btnRefreshStats: 'Verileri Yenile',
      btnManualEdit: 'Manuel Düzenle',
      kpiSubs: 'Güncel Abone',
      kpiViews15: 'Son 15 Video Toplam İzlenme',
      kpiAvgVideo: 'Ort. Video Başı İzlenme',
      kpiTotalVideos: 'Toplam Video',
      latestPerfTitle: 'Son Video Performansı',
      metricViews: 'İzlenme',
      metricLikes: 'Beğeni',
      metricEngagement: 'Etkileşim Oranı',
      btnWatchYt: "YouTube'da Görüntüle",
      recentVideosTitle: 'Son Videolar Performans Listesi',
      avgComparisonTitle: 'Ortalama Kıyaslama & Başarı Analizi',
      viewsPerfTitle: 'İzlenme Performansı',
      likesPerfTitle: 'Beğeni Performansı',
      latestVideoShort: 'Son Video:',
      last10AvgShort: 'Son 10 Ort.:',
      fpsCalcTitle: 'FPS & Kare Zamanlama Hesaplayıcı',
      fpsCalcDesc: 'Kare sayısını saniyeye veya saniyeyi kareye anında çevir',
      labelFrames: 'Kare Sayısı (Frame)',
      labelSeconds: 'Süre (Saniye)',
      tapTempoTitle: 'Kombo Ritim Ölçer (Tap-Tempo)',
      tapTempoDesc: 'Aklındaki vuruş ritmini ölç ve kaç kare sürdüğünü gör',
      tapLast: 'Son Aralık',
      tapAvg: 'Ortalama',
      tapCount: 'Vuruş Sayısı',
      btnTap: 'Ritim Vuruşu Yap',
      btnTapHint: 'veya Boşluk (Space) tuşuna bas',
      btnReset: 'Sıfırla',
      challengeTitle: 'Günlük Animasyon Meydan Okuması',
      challengeDesc: 'Kısa ve odaklı pratik görevleriyle kas hafızanı güçlendir',
      btnNewChallenge: 'Yeni Meydan Okuma Üret',
      btnDoneChallenge: '✓ Tamamladım',
      designedBy: 'AnimatorEfe tarafından tasarlanmıştır',
      btnCancel: 'Vazgeç',
      btnCancel: 'Vazgeç',
      btnDrawMode: 'Çizim Modu (Line of Action)',
      btnBackup: 'Yedekle',
      btnRestore: 'Geri Yükle',
      btnFlip: 'Yatay Çevir',
      btnZoom: 'Yakınlaştır',
      btnGrid: 'Izgara',
      ariaImportBackup: 'Yedek dosyası seç',
      ariaImageFile: 'Görsel dosyası seç',
      ariaImageUrl: 'Görsel bağlantısı',
      ariaImageName: 'Görsel adı',
      ariaNoteText: 'Sahne notu',
      msgStorageFull: 'Kaydedilemedi: tarayıcı depolaması dolu veya kapalı. Yedek al ve büyük görselleri sil.',
      msgSkipped: 'Geçersiz veya güvenli olmayan {n} kayıt atlandı.',
      msgBadBackup: 'Geçersiz yedek dosyası: bu uygulamadan alınmış bir JSON yedeği seç. Mevcut veriler değişmedi.',
    },
    en: {
      btnCreate: 'Create New Reference',
      btnRandom: 'Random Inspiration / Practice',
      brandSubtitle: 'Frame-by-frame inspiration, scene study & archive',
      tabLibrary: 'Animation Library',
      tabImages: 'Image References',
      tabStats: 'Channel Stats',
      tabWorkshop: 'Animator Workshop',
      catAll: 'All',
      catFight: 'Fight',
      catEffect: 'FX / Effects',
      catCasual: 'Casual',
      catOther: 'Other',
      labelPrinciples: 'Principles & Tech:',
      labelDifficulty: 'Difficulty:',
      diffBeginner: 'Beginner',
      diffMedium: 'Medium',
      diffHard: 'Advanced',
      btnResetFilters: 'Clear Filters',
      searchPlaceholder: 'Search by reference name...',
      btnEmptyAdd: 'Add Your First Reference',
      imgDropTitle: 'Import Reference Images Here',
      imgDropDesc: 'Drag and drop images from your computer or select files for your pose / character board.',
      btnSelectImages: 'Select & Import Images',
      btnAddImageUrl: 'Add Image',
      imgEmptyTitle: 'No reference images imported yet',
      imgEmptyDesc: 'Drop local images above or paste an image URL to build your reference board.',
      btnRefreshStats: 'Refresh Data',
      btnManualEdit: 'Edit Manually',
      kpiSubs: 'Subscribers',
      kpiViews15: 'Last 15 Videos Views',
      kpiAvgVideo: 'Avg. Views / Video',
      kpiTotalVideos: 'Total Videos',
      latestPerfTitle: 'Latest Video Performance',
      metricViews: 'Views',
      metricLikes: 'Likes',
      metricEngagement: 'Engagement',
      btnWatchYt: 'Watch on YouTube',
      recentVideosTitle: 'Recent Videos Performance',
      avgComparisonTitle: 'Average Comparison & Insights',
      viewsPerfTitle: 'Views Performance',
      likesPerfTitle: 'Likes Performance',
      latestVideoShort: 'Latest:',
      last10AvgShort: 'Last 10 Avg:',
      fpsCalcTitle: 'FPS & Frame Timing Calculator',
      fpsCalcDesc: 'Instantly convert frames to seconds or seconds to frames',
      labelFrames: 'Frame Count',
      labelSeconds: 'Duration (Seconds)',
      tapTempoTitle: 'Combo Rhythm Meter (Tap-Tempo)',
      tapTempoDesc: 'Tap your beat rhythm and measure exact frame intervals',
      tapLast: 'Last Beat',
      tapAvg: 'Average',
      tapCount: 'Taps',
      btnTap: 'Tap Rhythm',
      btnTapHint: 'or press Spacebar',
      btnReset: 'Reset',
      challengeTitle: 'Daily Animation Challenge',
      challengeDesc: 'Sharpen your muscle memory with focused mini drills',
      btnNewChallenge: 'Generate New Challenge',
      btnDoneChallenge: '✓ Completed',
      designedBy: 'Designed by AnimatorEfe',
      btnCancel: 'Cancel',
      btnDrawMode: 'Draw Mode (Line of Action)',
      btnBackup: 'Backup',
      btnRestore: 'Restore',
      btnFlip: 'Flip',
      btnZoom: 'Zoom',
      btnGrid: 'Grid',
      ariaImportBackup: 'Choose backup file',
      ariaImageFile: 'Choose image files',
      ariaImageUrl: 'Image link',
      ariaImageName: 'Image name',
      ariaNoteText: 'Scene note',
      msgStorageFull: 'Could not save: browser storage is full or disabled. Export a backup and delete large images.',
      msgSkipped: 'Skipped {n} invalid or unsafe record(s).',
      msgBadBackup: 'Invalid backup file: choose a JSON backup exported by this app. Your data was not changed.',
    },
    ja: {
      btnCreate: '新しいリファレンスを追加',
      btnRandom: 'ランダム練習を選択',
      brandSubtitle: 'コマ単位のインスピレーション＆アニメーション分析',
      tabLibrary: 'アニメーションライブラリ',
      tabImages: '画像リファレンス',
      tabStats: 'チャンネル統計',
      tabWorkshop: 'アニメーター工房',
      catAll: 'すべて',
      catFight: 'アクション',
      catEffect: 'エフェクト',
      catCasual: '日常',
      catOther: 'その他',
      labelPrinciples: '原則・テクニック:',
      labelDifficulty: '難易度:',
      diffBeginner: '初級',
      diffMedium: '中級',
      diffHard: '上級',
      btnResetFilters: 'フィルターをクリア',
      searchPlaceholder: 'リファレンス名で検索...',
      btnEmptyAdd: '最初のリファレンスを追加',
      imgDropTitle: '画像リファレンスをここにドロップ',
      imgDropDesc: 'PCから画像をドラッグ＆ドロップ、またはファイルを選択してボードに追加します。',
      btnSelectImages: '画像を選択して追加',
      btnAddImageUrl: '画像を追加',
      imgEmptyTitle: '画像リファレンスがまだありません',
      imgEmptyDesc: '上のエリアから画像ファイルやURLを追加できます。',
      btnRefreshStats: 'データを更新',
      btnManualEdit: '手動で編集',
      kpiSubs: '登録者数',
      kpiViews15: '直近15本の合計再生数',
      kpiAvgVideo: '平均再生数 / 本',
      kpiTotalVideos: '総動画数',
      latestPerfTitle: '最新動画のパフォーマンス',
      metricViews: '再生数',
      metricLikes: '高評価',
      metricEngagement: 'エンゲージメント率',
      btnWatchYt: 'YouTubeで見る',
      recentVideosTitle: '最近の動画リスト',
      avgComparisonTitle: '平均比較＆分析',
      viewsPerfTitle: '再生数パフォーマンス',
      likesPerfTitle: '高評価パフォーマンス',
      latestVideoShort: '最新:',
      last10AvgShort: '直近10本平均:',
      fpsCalcTitle: 'FPS・フレームタイミング計算機',
      fpsCalcDesc: 'フレーム数と秒数を瞬時に相互変換します',
      labelFrames: 'フレーム数',
      labelSeconds: '時間（秒）',
      tapTempoTitle: 'コンボリズム計測 (タップテンポ)',
      tapTempoDesc: 'タップ間隔をフレーム単位で計測します',
      tapLast: '直前の間隔',
      tapAvg: '平均',
      tapCount: 'タップ数',
      btnTap: 'リズムをタップ',
      btnTapHint: 'またはスペースキーを押す',
      btnReset: 'リセット',
      challengeTitle: 'デイリー・アニメーション課題',
      challengeDesc: '短い集中ドリルでタイミング感覚を鍛えよう',
      btnNewChallenge: '新しい課題を生成',
      btnDoneChallenge: '✓ 完了',
      designedBy: 'AnimatorEfe によってデザインされました',
      btnCancel: 'キャンセル',
      btnDrawMode: '描画モード (Line of Action)',
      btnBackup: 'バックアップ',
      btnRestore: '復元',
      btnFlip: '左右反転',
      btnZoom: 'ズーム',
      btnGrid: 'グリッド',
      ariaImportBackup: 'バックアップファイルを選択',
      ariaImageFile: '画像ファイルを選択',
      ariaImageUrl: '画像のリンク',
      ariaImageName: '画像の名前',
      ariaNoteText: 'シーンメモ',
      msgStorageFull: '保存できません。ブラウザの保存領域が一杯か無効です。バックアップを書き出し、大きな画像を削除してください。',
      msgSkipped: '無効または安全でない記録を{n}件スキップしました。',
      msgBadBackup: 'バックアップファイルが無効です。このアプリで書き出したJSONを選んでください。データは変更されていません。',
    },
    ar: {
      btnCreate: 'إنشاء مرجع جديد',
      btnRandom: 'اختر تدريبًا عشوائيًا',
      brandSubtitle: 'إلهام إطار بإطار، تحليل المشاهد وأرشيف التطور',
      tabLibrary: 'مكتبة الأنيميشن',
      tabImages: 'مراجع الصور',
      tabStats: 'إحصائيات القناة',
      tabWorkshop: 'ورشة المحرك',
      catAll: 'الكل',
      catFight: 'قتال',
      catEffect: 'مؤثرات',
      catCasual: 'عادي',
      catOther: 'أخرى',
      labelPrinciples: 'المبادئ والتقنيات:',
      labelDifficulty: 'المستوى:',
      diffBeginner: 'مبتدئ',
      diffMedium: 'متوسط',
      diffHard: 'متقدم',
      btnResetFilters: 'مسح الفلاتر',
      searchPlaceholder: 'ابحث باسم المرجع...',
      btnEmptyAdd: 'أضف أول مرجع لك',
      imgDropTitle: 'انقل صور المراجع إلى هنا',
      imgDropDesc: 'اسحب الصور وأفلتها من جهازك أو اختر ملفات لإضافتها إلى لوحة الوضعيات.',
      btnSelectImages: 'اختيار ونقل الصور',
      btnAddImageUrl: 'إضافة صورة',
      imgEmptyTitle: 'لم يتم نقل أي صور مرجعية بعد',
      imgEmptyDesc: 'يمكنك سحب الصور أو لصق رابط صورة في الأعلى.',
      btnRefreshStats: 'تحديث البيانات',
      btnManualEdit: 'تعديل يدوي',
      kpiSubs: 'المشتركون',
      kpiViews15: 'مشاهدات آخر 15 فيديو',
      kpiAvgVideo: 'متوسط المشاهدات / فيديو',
      kpiTotalVideos: 'إجمالي الفيديوهات',
      latestPerfTitle: 'أداء أحدث فيديو',
      metricViews: 'المشاهدات',
      metricLikes: 'الإعجابات',
      metricEngagement: 'نسبة التفاعل',
      btnWatchYt: 'مشاهدة على يوتيوب',
      recentVideosTitle: 'قائمة أحدث الفيديوهات',
      avgComparisonTitle: 'تحليل الأداء والمقارنة',
      viewsPerfTitle: 'أداء المشاهدات',
      likesPerfTitle: 'أداء الإعجابات',
      latestVideoShort: 'الأحدث:',
      last10AvgShort: 'متوسط آخر 10:',
      fpsCalcTitle: 'حاسبة الإطارات والزمن (FPS)',
      fpsCalcDesc: 'حوّل عدد الإطارات إلى ثوانٍ أو العكس فورًا',
      labelFrames: 'عدد الإطارات',
      labelSeconds: 'المدة (ثانية)',
      tapTempoTitle: 'مقياس إيقاع الضربات (Tap-Tempo)',
      tapTempoDesc: 'قِس إيقاع الحركة واعرف عدد الإطارات بين الضربات',
      tapLast: 'آخر فاصل',
      tapAvg: 'المتوسط',
      tapCount: 'الضربات',
      btnTap: 'اضغط للإيقاع',
      btnTapHint: 'أو اضغط مفتاح المسافة (Space)',
      btnReset: 'إعادة ضبط',
      challengeTitle: 'تحدي الأنيميشن اليومي',
      challengeDesc: 'طوّر مهارتك بتمارين سريعة ومركّزة',
      btnNewChallenge: 'تحدي جديد',
      btnDoneChallenge: '✓ تم الإنجاز',
      designedBy: 'تم التصميم بواسطة AnimatorEfe',
      btnCancel: 'إلغاء',
      btnDrawMode: 'وضع الرسم (Line of Action)',
      btnBackup: 'نسخ احتياطي',
      btnRestore: 'استعادة',
      btnFlip: 'قلب أفقي',
      btnZoom: 'تكبير',
      btnGrid: 'شبكة',
      ariaImportBackup: 'اختر ملف النسخة الاحتياطية',
      ariaImageFile: 'اختر ملفات الصور',
      ariaImageUrl: 'رابط الصورة',
      ariaImageName: 'اسم الصورة',
      ariaNoteText: 'ملاحظة المشهد',
      msgStorageFull: 'تعذّر الحفظ: مساحة تخزين المتصفح ممتلئة أو معطّلة. خذ نسخة احتياطية واحذف الصور الكبيرة.',
      msgSkipped: 'تم تخطي {n} من السجلات غير الصالحة أو غير الآمنة.',
      msgBadBackup: 'ملف النسخة الاحتياطية غير صالح: اختر ملف JSON صدّره هذا التطبيق. لم تتغير بياناتك.',
    },
  };

  const DAILY_CHALLENGES = [
    { tag: 'Zamanlama & Ağırlık', text: 'Sadece 16 karede ağır bir kılıç savuruşu ve geri tepme (recoil) çiz.' },
    { tag: 'Anticipation', text: 'Güçlü bir gerilme (anticipation) pozu kullanarak ani bir ileri atılma hareketi canlandır.' },
    { tag: 'Impact Frame', text: 'Bir yumruk veya patlama anına 2 karelik yüksek kontrastlı Impact Frame ekle.' },
    { tag: 'Smear Frame', text: 'Hızlı bir el veya silah sallanmasını sadece 3 karelik Smear Frame ile bağla.' },
    { tag: 'Squash & Stretch', text: 'Zıplayıp yere çarpan esnek bir karakterin sıkışma ve uzama oranlarını abartarak çalış.' },
    { tag: 'Follow Through', text: 'Karakter aniden durduğunda pelerini veya saçının 10 kare daha savrulmasını çiz.' },
    { tag: 'Arcs (Yaylar)', text: 'Omuzdan bileğe uzanan bir tekme hareketini kusursuz bir yay (arc) üzerinde planla.' },
  ];

  // DOM Elemanları
  const tabLibraryBtn = document.getElementById('tabLibraryBtn');
  const tabImagesBtn = document.getElementById('tabImagesBtn');
  const tabStatsBtn = document.getElementById('tabStatsBtn');
  const tabWorkshopBtn = document.getElementById('tabWorkshopBtn');
  const librarySection = document.getElementById('librarySection');
  const imagesSection = document.getElementById('imagesSection');
  const statsSection = document.getElementById('statsSection');
  const workshopSection = document.getElementById('workshopSection');

  const languageSelect = document.getElementById('languageSelect');
  const btnExportBackup = document.getElementById('btnExportBackup');
  const btnImportBackup = document.getElementById('btnImportBackup');
  const importBackupInput = document.getElementById('importBackupInput');

  const btnRandomPractice = document.getElementById('btnRandomPractice');
  const animatorLevelBadge = document.getElementById('animatorLevelBadge');
  const practiceCountLabel = document.getElementById('practiceCountLabel');
  const levelProgressFill = document.getElementById('levelProgressFill');
  const totalCountLabel = document.getElementById('totalCountLabel');

  const videoGrid = document.getElementById('videoGrid');
  const emptyState = document.getElementById('emptyState');
  const emptyTitle = document.getElementById('emptyTitle');
  const emptyDescription = document.getElementById('emptyDescription');
  const btnEmptyAdd = document.getElementById('btnEmptyAdd');

  const filterButtons = document.querySelectorAll('.filter-btn');
  const techniqueFilterBtns = document.querySelectorAll('#techniqueFilterGroup .chip-filter-btn');
  const difficultyFilterBtns = document.querySelectorAll('#difficultyFilterGroup .chip-filter-btn');
  const btnResetFilters = document.getElementById('btnResetFilters');
  const searchInput = document.getElementById('searchInput');
  const btnClearSearch = document.getElementById('btnClearSearch');

  // Görsel Referanslar DOM
  const imageDropZone = document.getElementById('imageDropZone');
  const imageFileInput = document.getElementById('imageFileInput');
  const btnSelectImageFiles = document.getElementById('btnSelectImageFiles');
  const imageUrlForm = document.getElementById('imageUrlForm');
  const imageUrlInput = document.getElementById('imageUrlInput');
  const imageNameInput = document.getElementById('imageNameInput');
  const imageCategorySelect = document.getElementById('imageCategorySelect');
  const imageFilterBtns = document.querySelectorAll('#imageFilterGroup .chip-filter-btn');
  const imagesCountLabel = document.getElementById('imagesCountLabel');
  const imagesGrid = document.getElementById('imagesGrid');
  const imagesEmptyState = document.getElementById('imagesEmptyState');
  const imageLightboxModal = document.getElementById('imageLightboxModal');
  const btnFlipLightboxImg = document.getElementById('btnFlipLightboxImg');
  const btnZoomLightboxImg = document.getElementById('btnZoomLightboxImg');
  const btnCloseLightbox = document.getElementById('btnCloseLightbox');
  const lightboxImgEl = document.getElementById('lightboxImgEl');
  const lightboxImgTitle = document.getElementById('lightboxImgTitle');
  const lightboxImgCat = document.getElementById('lightboxImgCat');

  // Form Modal DOM
  const btnOpenAddModal = document.getElementById('btnOpenAddModal');
  const formModal = document.getElementById('formModal');
  const formModalTitle = document.getElementById('formModalTitle');
  const btnCloseFormModal = document.getElementById('btnCloseFormModal');
  const btnCancelForm = document.getElementById('btnCancelForm');
  const referenceForm = document.getElementById('referenceForm');
  const editItemIdInput = document.getElementById('editItemId');
  const videoUrlInput = document.getElementById('videoUrlInput');
  const videoNameInput = document.getElementById('videoNameInput');
  const videoCategorySelect = document.getElementById('videoCategorySelect');
  const videoDifficultySelect = document.getElementById('videoDifficultySelect');
  const techniqueCheckboxes = document.querySelectorAll('input[name="techniques"]');
  const btnSubmitForm = document.getElementById('btnSubmitForm');
  const urlError = document.getElementById('urlError');
  const nameError = document.getElementById('nameError');

  // Oynatıcı DOM
  const playerModal = document.getElementById('playerModal');
  const playerTitle = document.getElementById('playerTitle');
  const playerCategoryBadge = document.getElementById('playerCategoryBadge');
  const playerDifficultyBadge = document.getElementById('playerDifficultyBadge');
  const btnToggleVideoFlip = document.getElementById('btnToggleVideoFlip');
  const btnToggleCompGrid = document.getElementById('btnToggleCompGrid');
  const playerCompGrid = document.getElementById('playerCompGrid');
  const btnToggleDrawMode = document.getElementById('btnToggleDrawMode');
  const playerStageWrapper = document.getElementById('playerStageWrapper');
  const playerContainer = document.getElementById('playerContainer');
  const playerClickShield = document.getElementById('playerClickShield');
  const drawingCanvas = document.getElementById('drawingCanvas');
  const drawingToolbar = document.getElementById('drawingToolbar');
  const drawColorBtns = document.querySelectorAll('.draw-color-btn');
  const drawWidthSlider = document.getElementById('drawWidthSlider');
  const drawWidthValue = document.getElementById('drawWidthValue');
  const btnClearCanvas = document.getElementById('btnClearCanvas');
  const playerCenterFeedback = document.getElementById('playerCenterFeedback');
  const centerFeedbackIcon = document.getElementById('centerFeedbackIcon');
  const playerNotice = document.getElementById('playerNotice');
  const playerExternalLink = document.getElementById('playerExternalLink');
  const btnClosePlayerModal = document.getElementById('btnClosePlayerModal');

  const progressTrack = document.getElementById('progressTrack');
  const progressAbRange = document.getElementById('progressAbRange');
  const progressFill = document.getElementById('progressFill');
  const progressThumb = document.getElementById('progressThumb');
  const progressTooltip = document.getElementById('progressTooltip');

  const btnPlayPause = document.getElementById('btnPlayPause');
  const iconPlay = document.getElementById('iconPlay');
  const iconPause = document.getElementById('iconPause');
  const btnMute = document.getElementById('btnMute');
  const iconVolHigh = document.getElementById('iconVolHigh');
  const iconVolMuted = document.getElementById('iconVolMuted');
  const volumeSlider = document.getElementById('volumeSlider');
  const timeCurrentEl = document.getElementById('timeCurrent');
  const timeDurationEl = document.getElementById('timeDuration');
  const btnLoop = document.getElementById('btnLoop');
  const btnSettings = document.getElementById('btnSettings');
  const settingsMenu = document.getElementById('settingsMenu');
  const speedButtons = document.querySelectorAll('.speed-btn');
  const slowmoButtons = document.querySelectorAll('.slowmo-btn');
  const btnFramePrev = document.getElementById('btnFramePrev');
  const btnFrameNext = document.getElementById('btnFrameNext');
  const btnFullscreen = document.getElementById('btnFullscreen');
  const iconExpand = document.getElementById('iconExpand');
  const iconCompress = document.getElementById('iconCompress');

  const abStartInput = document.getElementById('abStartInput');
  const abEndInput = document.getElementById('abEndInput');
  const btnSetAbStart = document.getElementById('btnSetAbStart');
  const btnSetAbEnd = document.getElementById('btnSetAbEnd');
  const btnToggleAbLoop = document.getElementById('btnToggleAbLoop');
  const btnClearAbLoop = document.getElementById('btnClearAbLoop');

  const playerPrinciplesGroup = document.getElementById('playerPrinciplesGroup');
  const noteForm = document.getElementById('noteForm');
  const noteTimeInput = document.getElementById('noteTimeInput');
  const btnCaptureNoteTime = document.getElementById('btnCaptureNoteTime');
  const noteTextInput = document.getElementById('noteTextInput');
  const notesList = document.getElementById('notesList');
  const notesCountBadge = document.getElementById('notesCountBadge');

  // Kanal İstatistikleri DOM
  const btnRefreshStats = document.getElementById('btnRefreshStats');
  const btnRefreshLabel = document.getElementById('btnRefreshLabel');
  const btnOpenManualStats = document.getElementById('btnOpenManualStats');
  const channelAvatarImg = document.getElementById('channelAvatarImg');
  const channelAvatarFallback = document.getElementById('channelAvatarFallback');
  const channelTitleDisplay = document.getElementById('channelTitleDisplay');
  const statsDataSourceBadge = document.getElementById('statsDataSourceBadge');
  const channelUpdatedLabel = document.getElementById('channelUpdatedLabel');
  const kpiSubscribers = document.getElementById('kpiSubscribers');
  const kpiTotalViews = document.getElementById('kpiTotalViews');
  const kpiAvgPerVideo = document.getElementById('kpiAvgPerVideo');
  const kpiTotalVideos = document.getElementById('kpiTotalVideos');
  const latestVideoDate = document.getElementById('latestVideoDate');
  const latestVideoThumb = document.getElementById('latestVideoThumb');
  const latestThumbFallback = document.getElementById('latestThumbFallback');
  const latestVideoTitle = document.getElementById('latestVideoTitle');
  const latestVideoViews = document.getElementById('latestVideoViews');
  const latestVideoLikes = document.getElementById('latestVideoLikes');
  const latestEngagementRate = document.getElementById('latestEngagementRate');
  const latestVideoWatchLink = document.getElementById('latestVideoWatchLink');
  const overallPerfBadge = document.getElementById('overallPerfBadge');
  const comparisonSubtitle = document.getElementById('comparisonSubtitle');
  const viewsPerfBadge = document.getElementById('viewsPerfBadge');
  const cmpLatestViews = document.getElementById('cmpLatestViews');
  const cmpAvgViews = document.getElementById('cmpAvgViews');
  const viewsBenchmarkFill = document.getElementById('viewsBenchmarkFill');
  const likesPerfBadge = document.getElementById('likesPerfBadge');
  const cmpLatestLikes = document.getElementById('cmpLatestLikes');
  const cmpAvgLikes = document.getElementById('cmpAvgLikes');
  const likesBenchmarkFill = document.getElementById('likesBenchmarkFill');
  const recentVideosWrap = document.getElementById('recentVideosWrap');
  const recentVideosList = document.getElementById('recentVideosList');

  const manualStatsModal = document.getElementById('manualStatsModal');
  const btnCloseManualStats = document.getElementById('btnCloseManualStats');
  const btnCancelManualStats = document.getElementById('btnCancelManualStats');
  const manualStatsForm = document.getElementById('manualStatsForm');
  const manualSubsInput = document.getElementById('manualSubsInput');
  const manualTotalViewsInput = document.getElementById('manualTotalViewsInput');
  const manualTotalVideosInput = document.getElementById('manualTotalVideosInput');
  const manualLatestDateInput = document.getElementById('manualLatestDateInput');
  const manualLatestTitleInput = document.getElementById('manualLatestTitleInput');
  const manualLatestViewsInput = document.getElementById('manualLatestViewsInput');
  const manualLatestLikesInput = document.getElementById('manualLatestLikesInput');
  const manualAvgViewsInput = document.getElementById('manualAvgViewsInput');
  const manualAvgLikesInput = document.getElementById('manualAvgLikesInput');

  // Atölye DOM
  const fpsPills = document.querySelectorAll('.fps-pill');
  const calcFramesInput = document.getElementById('calcFramesInput');
  const calcSecondsInput = document.getElementById('calcSecondsInput');
  const calcPresetBtns = document.querySelectorAll('.calc-preset-btn');
  const calcSummaryBox = document.getElementById('calcSummaryBox');
  const btnTapTempo = document.getElementById('btnTapTempo');
  const btnResetTap = document.getElementById('btnResetTap');
  const tapLastFrames = document.getElementById('tapLastFrames');
  const tapAvgFrames = document.getElementById('tapAvgFrames');
  const tapTotalCount = document.getElementById('tapTotalCount');
  const tapHistoryChips = document.getElementById('tapHistoryChips');
  const challengeCompletedBadge = document.getElementById('challengeCompletedBadge');
  const challengeCategoryTag = document.getElementById('challengeCategoryTag');
  const challengePromptText = document.getElementById('challengePromptText');
  const btnNewChallenge = document.getElementById('btnNewChallenge');
  const btnCompleteChallenge = document.getElementById('btnCompleteChallenge');

  const toastContainer = document.getElementById('toastContainer');

  // Uygulama Durumu
  let skippedOnLoad = 0;
  let lastStorageErrorAt = 0;
  let references = loadReferences();
  let imageRefs = loadImageRefs();
  let channelStats = loadChannelStats();
  let challengesCompletedCount = loadChallengesDoneCount();
  let currentLang = loadLanguage();
  let currentChallengeIdx = 0;

  let activeTab = 'library';
  let activeCategory = 'Tümü';
  let activeDifficulty = 'Tümü';
  let activeImageCategory = 'Tümü';
  const activeTechniques = new Set();
  let searchQuery = '';
  let activeDropdownId = null;
  let statsAutoFetchedThisSession = false;

  let workshopFps = 24;
  let tapLastTimeMs = null;
  const tapIntervals = [];

  const drawState = { active: false, isDrawing: false, color: '#ff2e63', lineWidth: 4, lastX: 0, lastY: 0 };

  const playerState = {
    currentItemId: null,
    type: null,
    iframe: null,
    video: null,
    isPlaying: false,
    isMuted: false,
    volume: 100,
    currentTime: 0,
    duration: 0,
    playbackRate: 1,
    isLooping: false,
    isDraggingProgress: false,
    ytHandshakeDone: false,
    ytListenInterval: null,
    ytTickInterval: null,
    hideControlsTimer: null,
    lastTickTimestamp: 0,
    abLoop: { enabled: false, start: null, end: null, lastJumpAt: 0 },
  };

  init();

  function init() {
    languageSelect.value = currentLang;
    applyLanguage(currentLang);
    bindEvents();
    renderAll();
    renderImagesGrid();
    renderChannelDashboard();
    initWorkshop();
    if (skippedOnLoad > 0) showToast(t('msgSkipped').replace('{n}', skippedOnLoad), 8000);
  }

  function bindEvents() {
    // 4 Sekme
    tabLibraryBtn.addEventListener('click', () => switchTab('library'));
    tabImagesBtn.addEventListener('click', () => switchTab('images'));
    tabStatsBtn.addEventListener('click', () => switchTab('stats'));
    tabWorkshopBtn.addEventListener('click', () => switchTab('workshop'));

    // Dil Değiştirme
    languageSelect.addEventListener('change', () => {
      currentLang = languageSelect.value;
      saveLanguage(currentLang);
      applyLanguage(currentLang);
    });

    // Yedekle / Geri Yükle (JSON Export & Import)
    btnExportBackup.addEventListener('click', exportAllDataAsJson);
    btnImportBackup.addEventListener('click', () => importBackupInput.click());
    importBackupInput.addEventListener('change', handleImportBackupFile);

    // Rastgele Pratik
    btnRandomPractice.addEventListener('click', handleRandomPractice);

    // Video Ekleme Modalı
    btnOpenAddModal.addEventListener('click', () => openFormModal());
    btnEmptyAdd.addEventListener('click', () => openFormModal());
    btnCloseFormModal.addEventListener('click', closeFormModal);
    btnCancelForm.addEventListener('click', closeFormModal);
    formModal.addEventListener('click', (e) => {
      if (e.target === formModal) closeFormModal();
    });
    referenceForm.addEventListener('submit', handleFormSubmit);

    videoUrlInput.addEventListener('input', () => (urlError.textContent = ''));
    videoNameInput.addEventListener('input', () => (nameError.textContent = ''));

    // Filtreler
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        filterButtons.forEach((b) => {
          const sel = b === btn;
          b.classList.toggle('active', sel);
          b.setAttribute('aria-selected', String(sel));
        });
        renderGrid();
      });
    });

    techniqueFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tech = btn.dataset.technique;
        if (activeTechniques.has(tech)) {
          activeTechniques.delete(tech);
          btn.classList.remove('active');
        } else {
          activeTechniques.add(tech);
          btn.classList.add('active');
        }
        renderGrid();
      });
    });

    difficultyFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDifficulty = btn.dataset.difficulty;
        difficultyFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderGrid();
      });
    });

    btnResetFilters.addEventListener('click', resetAllFilters);

    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.trim();
      btnClearSearch.classList.toggle('hidden', searchQuery.length === 0);
      renderGrid();
    });

    btnClearSearch.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      btnClearSearch.classList.add('hidden');
      searchInput.focus();
      renderGrid();
    });

    // Görsel Referanslar Sekmesi
    bindImageRefEvents();

    // Oynatıcı Modal
    btnClosePlayerModal.addEventListener('click', closePlayerModal);
    playerModal.addEventListener('click', (e) => {
      if (e.target === playerModal) closePlayerModal();
    });

    bindPlayerControlEvents();
    bindDrawingEvents();
    bindAnimatorToolEvents();
    bindChannelStatsEvents();
    bindWorkshopEvents();

    document.addEventListener('click', (e) => {
      if (activeDropdownId && !e.target.closest('.card-menu-wrapper')) closeAllDropdowns();
      if (settingsMenu.classList.contains('open') && !e.target.closest('.settings-wrapper')) closeSettingsMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (settingsMenu.classList.contains('open')) { closeSettingsMenu(); return; }
        if (!playerModal.hidden) closePlayerModal();
        else if (!imageLightboxModal.hidden) hideModal(imageLightboxModal);
        else if (!manualStatsModal.hidden) closeManualStatsModal();
        else if (!formModal.hidden) closeFormModal();
        else if (activeDropdownId) closeAllDropdowns();
        return;
      }

      if (!playerModal.hidden) {
        handlePlayerKeydown(e);
        return;
      }

      if (
        activeTab === 'workshop' &&
        formModal.hidden &&
        manualStatsModal.hidden &&
        e.key === ' '
      ) {
        const tag = (e.target && e.target.tagName) || '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'BUTTON') {
          e.preventDefault();
          triggerTapTempo();
        }
      }
    });

    window.addEventListener('message', handleYouTubeMessage);
    window.addEventListener('resize', () => {
      if (!playerModal.hidden && drawState.active) resizeDrawingCanvas(true);
    });
  }

  // =========================================================
  // ÇOKLU DİL (TR / EN / JA / AR)
  // =========================================================
  function applyLanguage(lang) {
    const dict = I18N[lang] || I18N.tr;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });

    if (dict.searchPlaceholder) {
      searchInput.placeholder = dict.searchPlaceholder;
    }
  }

  function loadLanguage() {
    try {
      const l = localStorage.getItem(LANG_STORAGE_KEY);
      return l && I18N[l] ? l : 'tr';
    } catch {
      return 'tr';
    }
  }

  function saveLanguage(lang) {
    writeStorage(LANG_STORAGE_KEY, lang);
  }

  // =========================================================
  // JSON YEDEKLEME VE GERİ YÜKLEME
  // =========================================================
  function exportAllDataAsJson() {
    const payload = {
      app: 'ANIM REFERANCE',
      exportedAt: new Date().toISOString(),
      references,
      imageRefs,
      channelStats,
      challengesCompletedCount,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anim-referance-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Tüm veriler JSON dosyası olarak yedeklendi.');
  }

  function handleImportBackupFile(e) {
    const file = e.target.files?.[0];
    importBackupInput.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const backup = parseBackup(String(reader.result || ''));
        let saved = true;
        if (backup.references) {
          references = backup.references;
          saved = saveReferences() && saved;
        }
        if (backup.imageRefs) {
          imageRefs = backup.imageRefs;
          saved = saveImageRefs() && saved;
        }
        if (backup.channelStats) {
          channelStats = backup.channelStats;
          saved = saveChannelStats() && saved;
        }
        if (backup.challengesCompletedCount !== null) {
          challengesCompletedCount = backup.challengesCompletedCount;
          saved = saveChallengesDoneCount(challengesCompletedCount) && saved;
          challengeCompletedBadge.textContent = `${challengesCompletedCount} Görev Tamamlandı`;
        }
        renderAll();
        renderImagesGrid();
        renderChannelDashboard();
        if (saved) showToast('Yedek başarıyla geri yüklendi!');
        if (backup.skipped > 0) showToast(t('msgSkipped').replace('{n}', backup.skipped), 8000);
      } catch {
        showToast(t('msgBadBackup'), 8000);
      }
    };
    reader.readAsText(file);
  }

  // Dosyanın tamamı doğrulanır; hata varsa hiçbir veri değişmeden istisna atılır.
  function parseBackup(text) {
    const data = JSON.parse(text);
    const given = (key) => isPlainObject(data) && data[key] !== undefined && data[key] !== null;
    if (!['references', 'imageRefs', 'channelStats', 'challengesCompletedCount'].some(given)) throw new Error('Yedek alanı yok');
    if (given('references') && !Array.isArray(data.references)) throw new Error('references dizi değil');
    if (given('imageRefs') && !Array.isArray(data.imageRefs)) throw new Error('imageRefs dizi değil');
    if (given('channelStats') && !isPlainObject(data.channelStats)) throw new Error('channelStats nesne değil');
    const count = data.challengesCompletedCount;
    if (given('challengesCompletedCount') && !(Number.isFinite(count) && count >= 0)) throw new Error('Görev sayısı geçersiz');

    const refs = given('references') ? sanitizeReferences(data.references) : null;
    const images = given('imageRefs') ? sanitizeImageRefs(data.imageRefs) : null;
    const channel = given('channelStats') ? sanitizeChannelStats(data.channelStats) : null;
    return {
      references: refs && refs.items,
      imageRefs: images && images.items,
      channelStats: channel && channel.stats,
      challengesCompletedCount: given('challengesCompletedCount') ? count : null,
      skipped: (refs?.skipped || 0) + (images?.skipped || 0) + (channel?.skipped || 0),
    };
  }

  // =========================================================
  // GÖRSEL REFERANSLAR SEKMESİ (Farklı Kısma Görsel Aktarma)
  // =========================================================
  function loadImageRefs() {
    try {
      const raw = localStorage.getItem(IMAGES_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const { items, skipped } = sanitizeImageRefs(parsed);
      skippedOnLoad += skipped;
      return items;
    } catch {
      return [];
    }
  }

  function saveImageRefs() {
    return writeStorage(IMAGES_STORAGE_KEY, JSON.stringify(imageRefs));
  }

  function bindImageRefEvents() {
    btnSelectImageFiles.addEventListener('click', () => imageFileInput.click());

    imageFileInput.addEventListener('change', (e) => {
      if (e.target.files?.length) {
        handleImageFilesUpload(e.target.files);
        imageFileInput.value = '';
      }
    });

    imageDropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      imageDropZone.classList.add('drag-over');
    });
    imageDropZone.addEventListener('dragleave', () => {
      imageDropZone.classList.remove('drag-over');
    });
    imageDropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      imageDropZone.classList.remove('drag-over');
      if (e.dataTransfer?.files?.length) {
        handleImageFilesUpload(e.dataTransfer.files);
      }
    });

    imageUrlForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const url = imageUrlInput.value.trim();
      const name = imageNameInput.value.trim() || 'Referans Görseli';
      const category = imageCategorySelect.value;

      if (!isValidHttpUrl(url)) {
        showToast('Lütfen geçerli bir görsel URL adresi girin.');
        return;
      }

      imageRefs.unshift({
        id: generateId(),
        src: url,
        name,
        category,
        createdAt: Date.now(),
      });
      saveImageRefs();
      renderImagesGrid();
      imageUrlInput.value = '';
      imageNameInput.value = '';
      showToast('Referans görseli panoya eklendi.');
    });

    imageFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeImageCategory = btn.dataset.imgcat;
        imageFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderImagesGrid();
      });
    });

    btnCloseLightbox.addEventListener('click', () => hideModal(imageLightboxModal));
    imageLightboxModal.addEventListener('click', (e) => {
      if (e.target === imageLightboxModal) hideModal(imageLightboxModal);
    });

    btnFlipLightboxImg.addEventListener('click', () => {
      const flipped = lightboxImgEl.classList.toggle('is-flipped');
      btnFlipLightboxImg.classList.toggle('active', flipped);
      btnFlipLightboxImg.setAttribute('aria-pressed', String(flipped));
    });

    btnZoomLightboxImg.addEventListener('click', () => {
      const zoomed = lightboxImgEl.classList.toggle('is-zoomed');
      btnZoomLightboxImg.classList.toggle('active', zoomed);
      btnZoomLightboxImg.setAttribute('aria-pressed', String(zoomed));
    });
  }

  function handleImageFilesUpload(fileList) {
    const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) {
      showToast('Lütfen geçerli görsel dosyaları seçin.');
      return;
    }

    const category = imageCategorySelect.value || 'Poz';
    let processed = 0;

    files.forEach((file) => {
      compressImageFileToDataUrl(file, (dataUrl) => {
        imageRefs.unshift({
          id: generateId(),
          src: dataUrl,
          name: file.name.replace(/\.[^.]+$/, ''),
          category,
          createdAt: Date.now(),
        });
        processed += 1;
        if (processed === files.length) {
          saveImageRefs();
          renderImagesGrid();
          showToast(`${files.length} referans görseli aktarıldı!`);
        }
      });
    });
  }

  function compressImageFileToDataUrl(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 960;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          callback(canvas.toDataURL('image/jpeg', 0.82));
        } else {
          callback(reader.result);
        }
      };
      img.onerror = () => callback(reader.result);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function renderImagesGrid() {
    const filtered = imageRefs.filter(
      (img) => activeImageCategory === 'Tümü' || img.category === activeImageCategory
    );
    imagesCountLabel.textContent = `${imageRefs.length} Görsel`;
    imagesGrid.innerHTML = '';

    if (filtered.length === 0) {
      imagesGrid.classList.add('hidden');
      imagesEmptyState.classList.remove('hidden');
      return;
    }

    imagesGrid.classList.remove('hidden');
    imagesEmptyState.classList.add('hidden');

    filtered.forEach((imgItem) => {
      const card = document.createElement('article');
      card.className = 'image-ref-card';

      const imgEl = document.createElement('img');
      imgEl.className = 'image-ref-thumb';
      imgEl.src = imgItem.src;
      imgEl.alt = imgItem.name;
      imgEl.loading = 'lazy';

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'image-ref-delete';
      delBtn.setAttribute('aria-label', 'Görseli sil');
      delBtn.innerHTML = '✕';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        imageRefs = imageRefs.filter((i) => i.id !== imgItem.id);
        saveImageRefs();
        renderImagesGrid();
        showToast('Görsel silindi.');
      });

      const body = document.createElement('div');
      body.className = 'image-ref-body';
      const title = document.createElement('span');
      title.className = 'image-ref-title';
      title.textContent = imgItem.name;
      const cat = document.createElement('span');
      cat.className = 'category-badge cat-efekt';
      cat.textContent = imgItem.category;

      body.appendChild(title);
      body.appendChild(cat);
      card.appendChild(imgEl);
      card.appendChild(delBtn);
      card.appendChild(body);

      card.addEventListener('click', () => {
        lightboxImgEl.src = imgItem.src;
        lightboxImgEl.classList.remove('is-flipped', 'is-zoomed');
        btnFlipLightboxImg.classList.remove('active');
        btnZoomLightboxImg.classList.remove('active');
        lightboxImgTitle.textContent = imgItem.name;
        lightboxImgCat.textContent = imgItem.category;
        showModal(imageLightboxModal);
      });

      imagesGrid.appendChild(card);
    });
  }

  // =========================================================
  // 4 SEKME YÖNETİMİ
  // =========================================================
  function switchTab(tabName) {
    if (activeTab === tabName) return;
    activeTab = tabName;

    const tabs = [
      { key: 'library', btn: tabLibraryBtn, panel: librarySection },
      { key: 'images', btn: tabImagesBtn, panel: imagesSection },
      { key: 'stats', btn: tabStatsBtn, panel: statsSection },
      { key: 'workshop', btn: tabWorkshopBtn, panel: workshopSection },
    ];

    tabs.forEach(({ key, btn, panel }) => {
      const active = key === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
      panel.classList.toggle('hidden', !active);
      panel.classList.toggle('active', active);
    });

    if (tabName === 'stats') {
      renderChannelDashboard();
      if (!statsAutoFetchedThisSession) {
        statsAutoFetchedThisSession = true;
        fetchChannelStatsViaProxy(true);
      }
    }
  }

  function handleRandomPractice() {
    if (references.length === 0) {
      showToast('Kütüphanen henüz boş. Önce bir referans eklemelisin.');
      openFormModal();
      return;
    }
    const unpracticed = references.filter((r) => !r.practiced);
    const pool = unpracticed.length > 0 ? unpracticed : references;
    const picked = pool[Math.floor(Math.random() * pool.length)];

    if (activeTab !== 'library') switchTab('library');
    openPlayerModal(picked);
    showToast(`Bugünkü pratik seçimin: "${picked.name}"`);
  }

  function resetAllFilters() {
    activeCategory = 'Tümü';
    activeDifficulty = 'Tümü';
    activeTechniques.clear();
    searchQuery = '';
    searchInput.value = '';
    btnClearSearch.classList.add('hidden');

    filterButtons.forEach((b) => {
      const sel = b.dataset.category === 'Tümü';
      b.classList.toggle('active', sel);
      b.setAttribute('aria-selected', String(sel));
    });
    techniqueFilterBtns.forEach((b) => b.classList.remove('active'));
    difficultyFilterBtns.forEach((b) => b.classList.toggle('active', b.dataset.difficulty === 'Tümü'));

    renderGrid();
  }

  // =========================================================
  // REFERANS VİDEO CRUD & LOCALSTORAGE
  // =========================================================
  function loadReferences() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const { items, skipped } = sanitizeReferences(parsed);
      skippedOnLoad += skipped;
      return items;
    } catch {
      return [];
    }
  }

  function normalizeReference(item) {
    return {
      ...item,
      difficulty: DIFFICULTIES.includes(item.difficulty) ? item.difficulty : '',
      techniques: Array.isArray(item.techniques) ? item.techniques : [],
      practiced: Boolean(item.practiced),
      notes: Array.isArray(item.notes) ? item.notes : [],
    };
  }

  function saveReferences() {
    return writeStorage(STORAGE_KEY, JSON.stringify(references));
  }

  function loadChannelStats() {
    try {
      const raw = localStorage.getItem(CHANNEL_STATS_KEY);
      if (!raw) return getDefaultChannelStats();
      const parsed = JSON.parse(raw);
      if (!isPlainObject(parsed)) return getDefaultChannelStats();
      const { stats, skipped } = sanitizeChannelStats(parsed);
      skippedOnLoad += skipped;
      return stats;
    } catch {
      return getDefaultChannelStats();
    }
  }

  function getDefaultChannelStats() {
    return {
      source: 'empty',
      channelTitle: 'Efe',
      avatarUrl: '',
      subscribersText: '—',
      subscribersNum: null,
      totalVideos: null,
      last15TotalViews: null,
      avgViewsPerVideo: null,
      latestVideo: { title: '', publishedAt: '', thumbnail: '', url: '', views: null, likes: null },
      avg10Views: null,
      avg10Likes: null,
      recentVideos: [],
      updatedAt: null,
    };
  }

  function saveChannelStats() {
    return writeStorage(CHANNEL_STATS_KEY, JSON.stringify(channelStats));
  }

  function loadChallengesDoneCount() {
    try {
      const n = Number(localStorage.getItem(CHALLENGES_DONE_KEY));
      return Number.isFinite(n) && n >= 0 ? n : 0;
    } catch { return 0; }
  }

  function saveChallengesDoneCount(val) {
    return writeStorage(CHALLENGES_DONE_KEY, String(val));
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch {
      notifyStorageError();
      return false;
    }
  }

  // Art arda kayıt hatalarında tek bildirim gösterilir.
  function notifyStorageError() {
    if (Date.now() - lastStorageErrorAt < 10000) return;
    lastStorageErrorAt = Date.now();
    showToast(t('msgStorageFull'), 8000);
  }

  function t(key) {
    return (I18N[currentLang] || I18N.tr)[key] || I18N.tr[key];
  }

  // =========================================================
  // DIŞARIDAN GELEN VERİNİN DOĞRULANMASI (yedek + localStorage)
  // =========================================================
  function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function safeHttpUrl(value) {
    return typeof value === 'string' && isValidHttpUrl(value) ? value : '';
  }

  function sanitizeReferences(list) {
    let skipped = 0;
    const items = [];
    list.forEach((raw) => {
      if (!isPlainObject(raw) || !safeHttpUrl(raw.url)) { skipped += 1; return; }
      const item = normalizeReference(raw);
      item.name = String(item.name ?? '');
      const notes = item.notes.filter((n) => isPlainObject(n) && Number.isFinite(n.seconds) && typeof n.text === 'string');
      skipped += item.notes.length - notes.length;
      item.notes = notes;
      items.push(item);
    });
    return { items, skipped };
  }

  function sanitizeImageRefs(list) {
    const items = list.filter((img) => isPlainObject(img) && typeof img.src === 'string'
      && (img.src.startsWith('data:image/') || isValidHttpUrl(img.src)));
    return { items, skipped: list.length - items.length };
  }

  function sanitizeChannelStats(raw) {
    const stats = { ...getDefaultChannelStats(), ...raw };
    const cleanVideo = (v) => ({ ...v, url: safeHttpUrl(v.url), thumbnail: safeHttpUrl(v.thumbnail) });
    stats.avatarUrl = safeHttpUrl(stats.avatarUrl);
    stats.latestVideo = isPlainObject(stats.latestVideo) ? cleanVideo(stats.latestVideo) : getDefaultChannelStats().latestVideo;
    const videos = Array.isArray(stats.recentVideos) ? stats.recentVideos : [];
    stats.recentVideos = videos.filter(isPlainObject).map(cleanVideo);
    return { stats, skipped: videos.length - stats.recentVideos.length };
  }

  function parseVideoSource(rawUrl) {
    const trimmed = (rawUrl || '').trim();
    if (!trimmed) return { type: 'unknown', url: '' };
    try {
      const parsed = new URL(trimmed);
      const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
      let videoId = null;

      if (host === 'youtu.be') {
        videoId = parsed.pathname.split('/').filter(Boolean)[0] || null;
      } else if (['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) {
        if (parsed.pathname === '/watch' || parsed.pathname === '/watch/') videoId = parsed.searchParams.get('v');
        else if (parsed.pathname.startsWith('/shorts/')) videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0] || null;
        else if (parsed.pathname.startsWith('/embed/')) videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || null;
        else if (parsed.pathname.startsWith('/live/')) videoId = parsed.pathname.split('/live/')[1]?.split('/')[0] || null;
      }

      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return {
          type: 'youtube',
          id: videoId,
          url: trimmed,
          thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
          embedUrl: `https://www.youtube.com/embed/${videoId}`,
          sourceLabel: parsed.pathname.startsWith('/shorts/') ? 'YouTube Shorts' : 'YouTube',
        };
      }
      return { type: 'direct', url: trimmed, thumbnail: null, sourceLabel: 'MP4 / Video' };
    } catch {
      return { type: 'invalid', url: trimmed };
    }
  }

  function isValidHttpUrl(value) {
    try {
      const u = new URL(value);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function renderAll() {
    updateCountsAndLevel();
    renderGrid();
  }

  function updateCountsAndLevel() {
    const total = references.length;
    const practicedTotal = references.filter((r) => r.practiced).length;
    const level = Math.floor(practicedTotal / 3) + 1;
    const titles = ['Çırak', 'Çizer', 'Kilit Kare Ustası', 'Baş Animatör', 'Stüdyo Efsanesi'];
    const title = titles[Math.min(level - 1, titles.length - 1)];

    totalCountLabel.textContent = `${total} Referans`;
    animatorLevelBadge.textContent = `Sv. ${level} · ${title}`;
    practiceCountLabel.textContent = `${practicedTotal} / ${total} Pratik`;
    levelProgressFill.style.width = `${total > 0 ? Math.round((practicedTotal / total) * 100) : 0}%`;

    const counts = { Tümü: total, Dövüş: 0, Efekt: 0, Sıradan: 0, Diğer: 0 };
    references.forEach((item) => {
      if (Object.prototype.hasOwnProperty.call(counts, item.category)) counts[item.category] += 1;
    });

    document.querySelectorAll('.filter-count').forEach((badge) => {
      const cat = badge.dataset.count;
      if (cat && Object.prototype.hasOwnProperty.call(counts, cat)) badge.textContent = String(counts[cat]);
    });
  }

  function getFilteredReferences() {
    const normalizedQuery = searchQuery.toLocaleLowerCase('tr-TR');
    return references.filter((item) => {
      const matchesCategory = activeCategory === 'Tümü' || item.category === activeCategory;
      const matchesDifficulty = activeDifficulty === 'Tümü' || item.difficulty === activeDifficulty;
      const matchesTechniques =
        activeTechniques.size === 0 ||
        Array.from(activeTechniques).every((tech) => item.techniques?.includes(tech));
      const matchesQuery = !normalizedQuery || item.name.toLocaleLowerCase('tr-TR').includes(normalizedQuery);
      return matchesCategory && matchesDifficulty && matchesTechniques && matchesQuery;
    });
  }

  function renderGrid() {
    const hasFilter = activeCategory !== 'Tümü' || activeDifficulty !== 'Tümü' || activeTechniques.size > 0 || searchQuery.length > 0;
    btnResetFilters.classList.toggle('hidden', !hasFilter);

    const filtered = getFilteredReferences();
    videoGrid.innerHTML = '';
    activeDropdownId = null;

    if (filtered.length === 0) {
      videoGrid.classList.add('hidden');
      emptyState.classList.remove('hidden');
      btnEmptyAdd.classList.toggle('hidden', references.length > 0);
      return;
    }

    videoGrid.classList.remove('hidden');
    emptyState.classList.add('hidden');
    const fragment = document.createDocumentFragment();
    filtered.forEach((item, index) => fragment.appendChild(createVideoCard(item, index)));
    videoGrid.appendChild(fragment);
  }

  function createVideoCard(item, index) {
    const source = parseVideoSource(item.url);
    const card = document.createElement('article');
    card.className = 'video-card';
    card.dataset.id = item.id;
    card.style.animationDelay = `${Math.min(index * 45, 360)}ms`;
    card.tabIndex = 0;

    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'card-thumb-wrap';

    if (source.type === 'youtube' && source.thumbnail) {
      const img = document.createElement('img');
      img.className = 'card-thumb';
      img.src = source.thumbnail;
      img.alt = item.name;
      img.loading = 'lazy';
      img.addEventListener('error', () => img.replaceWith(createFallbackThumbElement('Video')));
      thumbWrap.appendChild(img);
    } else {
      thumbWrap.appendChild(createFallbackThumbElement(source.sourceLabel || 'Video'));
    }

    const playOverlay = document.createElement('div');
    playOverlay.className = 'play-overlay';
    playOverlay.innerHTML = `<div class="play-circle"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg></div>`;
    thumbWrap.appendChild(playOverlay);

    if (source.sourceLabel) {
      const sb = document.createElement('span');
      sb.className = 'source-badge';
      sb.textContent = source.sourceLabel;
      thumbWrap.appendChild(sb);
    }

    const practiceBtn = document.createElement('button');
    practiceBtn.type = 'button';
    practiceBtn.className = `btn-practice-badge ${item.practiced ? 'practiced' : ''}`;
    practiceBtn.textContent = item.practiced ? '✓ Pratik Yapıldı' : 'Pratik Yap';
    practiceBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleReferencePracticed(item.id);
    });

    const menuWrapper = document.createElement('div');
    menuWrapper.className = 'card-menu-wrapper';
    const menuBtn = document.createElement('button');
    menuBtn.type = 'button';
    menuBtn.className = 'btn-card-menu';
    menuBtn.setAttribute('aria-label', 'Seçenekler');
    menuBtn.innerHTML = '⋮';

    const dropdown = document.createElement('div');
    dropdown.className = 'card-dropdown';
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'dropdown-item';
    editBtn.textContent = 'Düzenle';
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'dropdown-item danger';
    deleteBtn.textContent = 'Sil';

    dropdown.appendChild(editBtn);
    dropdown.appendChild(deleteBtn);
    menuWrapper.appendChild(menuBtn);
    menuWrapper.appendChild(dropdown);

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.contains('open');
      closeAllDropdowns();
      if (!isOpen) {
        dropdown.classList.add('open');
        card.classList.add('menu-open');
        activeDropdownId = item.id;
      }
    });
    editBtn.addEventListener('click', (e) => { e.stopPropagation(); closeAllDropdowns(); openFormModal(item); });
    deleteBtn.addEventListener('click', (e) => { e.stopPropagation(); closeAllDropdowns(); deleteReference(item.id); });

    const cardBody = document.createElement('div');
    cardBody.className = 'card-body';
    const metaRow = document.createElement('div');
    metaRow.className = 'card-meta-row';
    const leftBadges = document.createElement('div');
    leftBadges.style.display = 'flex';
    leftBadges.style.gap = '6px';

    const badge = document.createElement('span');
    badge.className = `category-badge ${CATEGORY_CLASS_MAP[item.category] || 'cat-diger'}`;
    badge.textContent = item.category;
    leftBadges.appendChild(badge);

    if (item.difficulty) {
      const db = document.createElement('span');
      db.className = `difficulty-badge ${DIFFICULTY_CLASS_MAP[item.difficulty] || 'diff-baslangic'}`;
      db.textContent = item.difficulty;
      leftBadges.appendChild(db);
    }
    metaRow.appendChild(leftBadges);

    if (item.notes?.length) {
      const ni = document.createElement('span');
      ni.className = 'card-notes-indicator';
      ni.textContent = `${item.notes.length} Not`;
      metaRow.appendChild(ni);
    }

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = item.name;
    cardBody.appendChild(metaRow);
    cardBody.appendChild(title);

    if (item.techniques?.length) {
      const tr = document.createElement('div');
      tr.className = 'card-techniques-row';
      item.techniques.forEach((t) => {
        const tag = document.createElement('span');
        tag.className = 'card-tech-tag';
        tag.textContent = t;
        tr.appendChild(tag);
      });
      cardBody.appendChild(tr);
    }

    card.appendChild(thumbWrap);
    card.appendChild(practiceBtn);
    card.appendChild(menuWrapper);
    card.appendChild(cardBody);

    card.addEventListener('click', () => {
      if (activeDropdownId) { closeAllDropdowns(); return; }
      openPlayerModal(item);
    });
    return card;
  }

  function toggleReferencePracticed(id) {
    const idx = references.findIndex((r) => r.id === id);
    if (idx === -1) return;
    references[idx].practiced = !references[idx].practiced;
    saveReferences();
    renderAll();
    showToast(references[idx].practiced ? 'Pratik yapıldı olarak işaretlendi!' : 'Pratik işareti kaldırıldı.');
  }

  function createFallbackThumbElement(labelText) {
    const fallback = document.createElement('div');
    fallback.className = 'card-fallback-thumb';
    fallback.innerHTML = `<span class="card-fallback-label"></span>`;
    fallback.querySelector('.card-fallback-label').textContent = labelText;
    return fallback;
  }

  function closeAllDropdowns() {
    document.querySelectorAll('.card-dropdown.open').forEach((dd) => dd.classList.remove('open'));
    document.querySelectorAll('.video-card.menu-open').forEach((c) => c.classList.remove('menu-open'));
    activeDropdownId = null;
  }

  function openFormModal(itemToEdit = null) {
    urlError.textContent = '';
    nameError.textContent = '';
    if (itemToEdit) {
      formModalTitle.textContent = 'Referansı Düzenle';
      btnSubmitForm.textContent = 'Kaydet';
      editItemIdInput.value = itemToEdit.id;
      videoUrlInput.value = itemToEdit.url;
      videoNameInput.value = itemToEdit.name;
      videoCategorySelect.value = CATEGORIES.includes(itemToEdit.category) ? itemToEdit.category : 'Diğer';
      videoDifficultySelect.value = DIFFICULTIES.includes(itemToEdit.difficulty) ? itemToEdit.difficulty : 'Başlangıç';
      const set = new Set(itemToEdit.techniques || []);
      techniqueCheckboxes.forEach((cb) => (cb.checked = set.has(cb.value)));
    } else {
      formModalTitle.textContent = 'Yeni Bir Yardım Oluştur';
      btnSubmitForm.textContent = 'Ekle';
      editItemIdInput.value = '';
      referenceForm.reset();
      videoCategorySelect.value = 'Dövüş';
      videoDifficultySelect.value = 'Başlangıç';
      techniqueCheckboxes.forEach((cb) => (cb.checked = false));
    }
    showModal(formModal);
  }

  function closeFormModal() { hideModal(formModal); }

  function handleFormSubmit(e) {
    e.preventDefault();
    const url = videoUrlInput.value.trim();
    const name = videoNameInput.value.trim();
    const category = videoCategorySelect.value;
    const difficulty = videoDifficultySelect.value;
    const techniques = Array.from(techniqueCheckboxes).filter((cb) => cb.checked).map((cb) => cb.value);
    const editId = editItemIdInput.value.trim();

    if (!url || !isValidHttpUrl(url)) { urlError.textContent = 'Geçerli bir video URL girin.'; return; }
    if (!name) { nameError.textContent = 'Referans ismi girin.'; return; }

    if (editId) {
      const idx = references.findIndex((r) => r.id === editId);
      if (idx !== -1) {
        references[idx] = { ...references[idx], url, name, category, difficulty, techniques, updatedAt: Date.now() };
      }
      showToast('Referans güncellendi.');
    } else {
      references.unshift({ id: generateId(), url, name, category, difficulty, techniques, practiced: false, notes: [], createdAt: Date.now() });
      showToast('Yeni referans eklendi.');
    }
    saveReferences();
    renderAll();
    closeFormModal();
  }

  function deleteReference(id) {
    references = references.filter((r) => r.id !== id);
    saveReferences();
    renderAll();
    showToast('Referans silindi.');
  }

  // =========================================================
  // ÇİZİM KATMANI (CANVAS)
  // =========================================================
  function bindDrawingEvents() {
    btnToggleVideoFlip.addEventListener('click', () => {
      const flipped = playerContainer.classList.toggle('is-flipped');
      btnToggleVideoFlip.classList.toggle('active', flipped);
      btnToggleVideoFlip.setAttribute('aria-pressed', String(flipped));
      showToast(flipped ? 'Video yatay çevrildi (Aynalandı).' : 'Video normal yöne döndürüldü.');
    });

    btnToggleCompGrid.addEventListener('click', () => {
      const showGrid = playerCompGrid.classList.toggle('hidden');
      const active = !showGrid;
      btnToggleCompGrid.classList.toggle('active', active);
      btnToggleCompGrid.setAttribute('aria-pressed', String(active));
    });

    btnToggleDrawMode.addEventListener('click', () => setDrawMode(!drawState.active));
    drawColorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        drawState.color = btn.dataset.color || '#ff2e63';
        drawColorBtns.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
    drawWidthSlider.addEventListener('input', () => {
      drawState.lineWidth = Number(drawWidthSlider.value) || 4;
      drawWidthValue.textContent = `${drawState.lineWidth}px`;
    });
    btnClearCanvas.addEventListener('click', () => { clearDrawingCanvas(); showToast('Çizim temizlendi.'); });

    drawingCanvas.addEventListener('pointerdown', (e) => {
      if (!drawState.active) return;
      e.preventDefault();
      drawingCanvas.setPointerCapture(e.pointerId);
      const pos = getCanvasPoint(e);
      drawState.isDrawing = true;
      drawState.lastX = pos.x;
      drawState.lastY = pos.y;
    });

    drawingCanvas.addEventListener('pointermove', (e) => {
      if (!drawState.active || !drawState.isDrawing) return;
      const pos = getCanvasPoint(e);
      const ctx = drawingCanvas.getContext('2d');
      if (!ctx) return;
      ctx.strokeStyle = drawState.color;
      ctx.lineWidth = drawState.lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(drawState.lastX, drawState.lastY);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      drawState.lastX = pos.x;
      drawState.lastY = pos.y;
    });

    const stopDraw = (e) => {
      if (!drawState.isDrawing) return;
      drawState.isDrawing = false;
      if (drawingCanvas.hasPointerCapture(e.pointerId)) drawingCanvas.releasePointerCapture(e.pointerId);
    };
    drawingCanvas.addEventListener('pointerup', stopDraw);
    drawingCanvas.addEventListener('pointercancel', stopDraw);
  }

  function setDrawMode(enabled) {
    drawState.active = enabled;
    btnToggleDrawMode.classList.toggle('active', enabled);
    btnToggleDrawMode.setAttribute('aria-pressed', String(enabled));
    drawingCanvas.classList.toggle('hidden', !enabled);
    drawingToolbar.classList.toggle('hidden', !enabled);
    if (enabled) {
      resizeDrawingCanvas(false);
      if (playerState.isPlaying) togglePlayPause(false);
      showToast('Çizim Modu açıldı.');
    }
  }

  function resizeDrawingCanvas(preserve) {
    const rect = playerStageWrapper.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = window.devicePixelRatio || 1;
    let snap = null;
    if (preserve && drawingCanvas.width > 0 && drawingCanvas.height > 0) {
      snap = document.createElement('canvas');
      snap.width = drawingCanvas.width;
      snap.height = drawingCanvas.height;
      snap.getContext('2d')?.drawImage(drawingCanvas, 0, 0);
    }
    drawingCanvas.width = Math.round(rect.width * dpr);
    drawingCanvas.height = Math.round(rect.height * dpr);
    const ctx = drawingCanvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (snap) ctx.drawImage(snap, 0, 0, rect.width, rect.height);
    }
  }

  function clearDrawingCanvas() {
    const ctx = drawingCanvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
    ctx.restore();
  }

  function getCanvasPoint(e) {
    const rect = drawingCanvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  // =========================================================
  // ÖZEL OYNATICI, KARE ADIM, A-B LOOP & NOTLAR
  // =========================================================
  const SVG_PLAY_LARGE = '<svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" style="margin-left:3px"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>';
  const SVG_PAUSE_LARGE = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>';

  function bindPlayerControlEvents() {
    playerClickShield.addEventListener('click', () => {
      if (settingsMenu.classList.contains('open')) { closeSettingsMenu(); return; }
      togglePlayPause(true);
    });
    playerClickShield.addEventListener('dblclick', toggleFullscreen);
    btnPlayPause.addEventListener('click', () => togglePlayPause(true));
    btnMute.addEventListener('click', toggleMute);
    volumeSlider.addEventListener('input', () => setPlayerVolume(Number(volumeSlider.value)));
    btnLoop.addEventListener('click', toggleLoop);

    btnSettings.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !settingsMenu.classList.contains('open');
      settingsMenu.classList.toggle('open', willOpen);
      btnSettings.setAttribute('aria-expanded', String(willOpen));
    });

    speedButtons.forEach((btn) => btn.addEventListener('click', () => { setPlaybackRate(Number(btn.dataset.speed) || 1); closeSettingsMenu(); }));
    btnFullscreen.addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', updateFullscreenIcon);

    progressTrack.addEventListener('pointerdown', (e) => {
      if (playerState.duration <= 0) return;
      e.preventDefault();
      playerState.isDraggingProgress = true;
      progressTrack.setPointerCapture(e.pointerId);
      updateScrubPreviewFromPointer(e, true);
    });
    progressTrack.addEventListener('pointermove', (e) => updateScrubPreviewFromPointer(e, playerState.isDraggingProgress));
    const finishDrag = (e) => {
      if (!playerState.isDraggingProgress) return;
      playerState.isDraggingProgress = false;
      if (progressTrack.hasPointerCapture(e.pointerId)) progressTrack.releasePointerCapture(e.pointerId);
      updateScrubPreviewFromPointer(e, true);
    };
    progressTrack.addEventListener('pointerup', finishDrag);
    progressTrack.addEventListener('pointercancel', finishDrag);

    playerStageWrapper.addEventListener('mousemove', revealControlsTemporarily);
    playerStageWrapper.addEventListener('mouseleave', () => {
      if (playerState.isPlaying && !settingsMenu.classList.contains('open')) scheduleHideControls(600);
    });
  }

  function bindAnimatorToolEvents() {
    slowmoButtons.forEach((btn) => btn.addEventListener('click', () => setPlaybackRate(Number(btn.dataset.speed) || 1)));
    btnFramePrev.addEventListener('click', () => stepFrame(-1));
    btnFrameNext.addEventListener('click', () => stepFrame(1));

    btnSetAbStart.addEventListener('click', () => { abStartInput.value = formatTime(playerState.currentTime || 0); });
    btnSetAbEnd.addEventListener('click', () => { abEndInput.value = formatTime(playerState.currentTime || 0); });
    btnToggleAbLoop.addEventListener('click', () => {
      if (playerState.abLoop.enabled) {
        playerState.abLoop.enabled = false;
        updateAbLoopUI();
      } else {
        applyAbLoopFromInputs(true);
      }
    });
    btnClearAbLoop.addEventListener('click', () => {
      playerState.abLoop = { enabled: false, start: null, end: null, lastJumpAt: 0 };
      abStartInput.value = '';
      abEndInput.value = '';
      updateAbLoopUI();
    });

    btnCaptureNoteTime.addEventListener('click', () => {
      noteTimeInput.value = formatTime(playerState.currentTime || 0);
      noteTextInput.focus();
    });
    noteForm.addEventListener('submit', (e) => { e.preventDefault(); handleAddSceneNote(); });
  }

  function stepFrame(dir) {
    if (playerState.isPlaying) togglePlayPause(false);
    seekToTime(Math.max(0, (playerState.currentTime || 0) + dir * (1 / 24)));
    revealControlsTemporarily();
  }

  function applyAbLoopFromInputs(enable) {
    const startSec = parseTimestampInput(abStartInput.value);
    const endSec = parseTimestampInput(abEndInput.value);
    if (startSec === null || endSec === null || endSec <= startSec + 0.2) {
      showToast("Geçerli bir A ve B saniyesi girin (B, A'dan büyük olmalı).");
      return;
    }
    playerState.abLoop.start = startSec;
    playerState.abLoop.end = endSec;
    if (enable) {
      playerState.abLoop.enabled = true;
      seekToTime(startSec);
      if (!playerState.isPlaying) togglePlayPause(false);
      showToast(`Sahne tekrarı aktif: ${formatTime(startSec)} – ${formatTime(endSec)}`);
    }
    updateAbLoopUI();
  }

  function updateAbLoopUI() {
    const { enabled, start, end } = playerState.abLoop;
    btnToggleAbLoop.classList.toggle('active', enabled);
    if (enabled && start !== null && end !== null && playerState.duration > 0 && end > start) {
      const l = Math.max(0, Math.min(100, (start / playerState.duration) * 100));
      const r = Math.max(l, Math.min(100, (end / playerState.duration) * 100));
      progressAbRange.style.left = `${l}%`;
      progressAbRange.style.width = `${r - l}%`;
      progressAbRange.classList.remove('hidden');
    } else {
      progressAbRange.classList.add('hidden');
    }
  }

  function checkAbLoopBoundary(sec) {
    const { enabled, start, end, lastJumpAt } = playerState.abLoop;
    if (!enabled || start === null || end === null || !playerState.isPlaying) return;
    if (sec >= end && performance.now() - lastJumpAt >= 700) {
      playerState.abLoop.lastJumpAt = performance.now();
      seekToTime(start);
    }
  }

  function parseTimestampInput(raw) {
    const t = (raw || '').trim();
    if (!t) return null;
    if (/^\d+(\.\d+)?$/.test(t)) return Number(t);
    const parts = t.split(':').map(Number);
    if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null;
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    return null;
  }

  function renderPlayerPrinciples(item) {
    const activeSet = new Set(item?.techniques || []);
    playerPrinciplesGroup.innerHTML = '';
    TECHNIQUES.forEach((tech) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `principle-toggle-chip ${activeSet.has(tech) ? 'active' : ''}`;
      btn.textContent = tech;
      btn.addEventListener('click', () => {
        const idx = references.findIndex((r) => r.id === item.id);
        if (idx === -1) return;
        const s = new Set(references[idx].techniques || []);
        if (s.has(tech)) s.delete(tech);
        else s.add(tech);
        references[idx].techniques = Array.from(s);
        saveReferences();
        renderPlayerPrinciples(references[idx]);
        renderGrid();
      });
      playerPrinciplesGroup.appendChild(btn);
    });
  }

  function handleAddSceneNote() {
    const idx = references.findIndex((r) => r.id === playerState.currentItemId);
    if (idx === -1) return;
    const rawTime = noteTimeInput.value.trim();
    const sec = rawTime ? parseTimestampInput(rawTime) : Math.floor(playerState.currentTime || 0);
    const text = noteTextInput.value.trim();
    if (sec === null || !text) { showToast('Geçerli saniye ve not girin.'); return; }

    const notes = Array.isArray(references[idx].notes) ? references[idx].notes : [];
    notes.push({ id: generateId(), seconds: Math.floor(sec * 10) / 10, text, createdAt: Date.now() });
    notes.sort((a, b) => a.seconds - b.seconds);
    references[idx].notes = notes;
    saveReferences();
    renderSceneNotes(references[idx]);
    renderGrid();
    noteTimeInput.value = '';
    noteTextInput.value = '';
  }

  function renderSceneNotes(item) {
    const notes = [...(item?.notes || [])].sort((a, b) => a.seconds - b.seconds);
    notesCountBadge.textContent = String(notes.length);
    notesList.innerHTML = '';
    if (notes.length === 0) {
      notesList.innerHTML = '<div class="notes-empty">Henüz sahne notu yok.</div>';
      return;
    }
    notes.forEach((n) => {
      const row = document.createElement('div');
      row.className = 'note-item';
      row.innerHTML = `<span class="note-time-badge">${formatTime(n.seconds)}</span><div class="note-content-text"></div><button class="note-delete-btn" type="button">✕</button>`;
      row.querySelector('.note-content-text').textContent = n.text;
      row.querySelector('.note-delete-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = references.findIndex((r) => r.id === item.id);
        if (idx === -1) return;
        references[idx].notes = (references[idx].notes || []).filter((x) => x.id !== n.id);
        saveReferences();
        renderSceneNotes(references[idx]);
        renderGrid();
      });
      row.addEventListener('click', () => seekToTime(n.seconds));
      notesList.appendChild(row);
    });
  }

  function handlePlayerKeydown(e) {
    const tag = (e.target && e.target.tagName) || '';
    if ((tag === 'INPUT' && e.target !== volumeSlider) || tag === 'TEXTAREA') return;
    if (e.key === ' ' || e.key.toLowerCase() === 'k') { e.preventDefault(); togglePlayPause(true); }
    else if (e.key === ',') { e.preventDefault(); stepFrame(-1); }
    else if (e.key === '.') { e.preventDefault(); stepFrame(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); seekRelative(-5); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); seekRelative(5); }
    else if (e.key.toLowerCase() === 'm') { e.preventDefault(); toggleMute(); }
    else if (e.key.toLowerCase() === 'f') { e.preventDefault(); toggleFullscreen(); }
    else if (e.key.toLowerCase() === 'l') { e.preventDefault(); toggleLoop(); }
  }

  function resetPlayerState() {
    clearInterval(playerState.ytListenInterval);
    clearInterval(playerState.ytTickInterval);
    clearTimeout(playerState.hideControlsTimer);
    Object.assign(playerState, {
      currentItemId: null, type: null, iframe: null, video: null, isPlaying: false,
      isMuted: false, volume: 100, currentTime: 0, duration: 0, playbackRate: 1,
      isLooping: false, isDraggingProgress: false, ytHandshakeDone: false,
      abLoop: { enabled: false, start: null, end: null, lastJumpAt: 0 },
    });
    setDrawMode(false);
    clearDrawingCanvas();
    playerContainer.classList.remove('is-flipped');
    btnToggleVideoFlip.classList.remove('active');
    btnToggleVideoFlip.setAttribute('aria-pressed', 'false');
    playerCompGrid.classList.add('hidden');
    btnToggleCompGrid.classList.remove('active');
    btnToggleCompGrid.setAttribute('aria-pressed', 'false');
    volumeSlider.value = '100';
    abStartInput.value = '';
    abEndInput.value = '';
    speedButtons.forEach((b) => b.classList.toggle('active', b.dataset.speed === '1'));
    slowmoButtons.forEach((b) => b.classList.toggle('active', b.dataset.speed === '1'));
    updateAbLoopUI();
    updatePlayPauseUI();
    updateVolumeUI();
    updateProgressUI();
  }

  function openPlayerModal(item) {
    resetPlayerState();
    playerState.currentItemId = item.id;
    const source = parseVideoSource(item.url);

    playerTitle.textContent = item.name;
    playerCategoryBadge.className = `category-badge ${CATEGORY_CLASS_MAP[item.category] || 'cat-diger'}`;
    playerCategoryBadge.textContent = item.category;
    playerDifficultyBadge.classList.toggle('hidden', !item.difficulty);
    if (item.difficulty) {
      playerDifficultyBadge.className = `difficulty-badge ${DIFFICULTY_CLASS_MAP[item.difficulty] || 'diff-baslangic'}`;
      playerDifficultyBadge.textContent = item.difficulty;
    }

    renderPlayerPrinciples(item);
    renderSceneNotes(item);
    playerContainer.innerHTML = '';

    if (source.type === 'youtube') {
      playerState.type = 'youtube';
      const iframe = document.createElement('iframe');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('allowfullscreen', '');
      iframe.src = `${source.embedUrl}?controls=0&enablejsapi=1&rel=0&playsinline=1&iv_load_policy=3&disablekb=1`;
      playerContainer.appendChild(iframe);
      playerState.iframe = iframe;
      iframe.addEventListener('load', startYouTubeHandshake);
      playerExternalLink.href = item.url;
      playerNotice.classList.remove('hidden');
    } else {
      playerState.type = 'direct';
      playerNotice.classList.add('hidden');
      const video = document.createElement('video');
      video.src = item.url;
      video.controls = false;
      video.autoplay = true;
      video.playsInline = true;
      video.addEventListener('loadedmetadata', () => { playerState.duration = video.duration || 0; updateProgressUI(); });
      video.addEventListener('timeupdate', () => {
        if (!playerState.isDraggingProgress) {
          playerState.currentTime = video.currentTime || 0;
          checkAbLoopBoundary(playerState.currentTime);
          updateProgressUI();
        }
      });
      video.addEventListener('play', () => { playerState.isPlaying = true; updatePlayPauseUI(); });
      video.addEventListener('pause', () => { playerState.isPlaying = false; updatePlayPauseUI(); });
      video.addEventListener('ended', () => { if (playerState.isLooping) { video.currentTime = 0; video.play().catch(() => {}); } else { playerState.isPlaying = false; updatePlayPauseUI(); } });
      playerContainer.appendChild(video);
      playerState.video = video;
      video.play().catch(() => {});
    }

    showModal(playerModal);
    revealControlsTemporarily();
  }

  function startYouTubeHandshake() {
    const sendListen = () => {
      playerState.iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*');
    };
    sendListen();
    clearInterval(playerState.ytListenInterval);
    let attempts = 0;
    playerState.ytListenInterval = setInterval(() => {
      if (playerState.ytHandshakeDone || ++attempts > 20) { clearInterval(playerState.ytListenInterval); return; }
      sendListen();
    }, 300);

    clearInterval(playerState.ytTickInterval);
    playerState.lastTickTimestamp = performance.now();
    playerState.ytTickInterval = setInterval(() => {
      const now = performance.now();
      const dt = (now - playerState.lastTickTimestamp) / 1000;
      playerState.lastTickTimestamp = now;
      if (playerState.type === 'youtube' && playerState.isPlaying && !playerState.isDraggingProgress && playerState.duration > 0) {
        playerState.currentTime = Math.min(playerState.duration, playerState.currentTime + dt * playerState.playbackRate);
        checkAbLoopBoundary(playerState.currentTime);
        updateProgressUI();
      }
    }, 150);
  }

  function sendYTCommand(func, args = []) {
    playerState.iframe?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  }

  function handleYouTubeMessage(e) {
    if (e.origin !== 'https://www.youtube.com' && e.origin !== 'https://www.youtube-nocookie.com') return;
    if (!playerState.iframe || e.source !== playerState.iframe.contentWindow) return;
    let data;
    try { data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
    if (!data || typeof data !== 'object') return;
    playerState.ytHandshakeDone = true;
    if (data.event === 'onReady') sendYTCommand('playVideo');
    const info = data.info;
    if (!info || typeof info !== 'object') return;
    if (typeof info.duration === 'number' && info.duration > 0) { playerState.duration = info.duration; updateAbLoopUI(); }
    if (typeof info.currentTime === 'number' && !playerState.isDraggingProgress) {
      playerState.currentTime = info.currentTime;
      playerState.lastTickTimestamp = performance.now();
      checkAbLoopBoundary(playerState.currentTime);
    }
    if (typeof info.playerState === 'number') {
      if (info.playerState === 1) { playerState.isPlaying = true; playerCenterFeedback.classList.remove('is-paused-idle'); }
      else if (info.playerState === 2) { playerState.isPlaying = false; }
      else if (info.playerState === 0 && playerState.isLooping) { seekToTime(0); sendYTCommand('playVideo'); }
      updatePlayPauseUI();
    }
    updateProgressUI();
  }

  function togglePlayPause(animate) {
    const willPlay = !playerState.isPlaying;
    if (playerState.type === 'youtube') sendYTCommand(willPlay ? 'playVideo' : 'pauseVideo');
    else if (playerState.video) willPlay ? playerState.video.play().catch(() => {}) : playerState.video.pause();
    playerState.isPlaying = willPlay;
    playerState.lastTickTimestamp = performance.now();
    updatePlayPauseUI();
    if (animate) triggerCenterFeedback(willPlay);
  }

  function triggerCenterFeedback(willPlay) {
    playerCenterFeedback.classList.remove('animate', 'is-paused-idle');
    centerFeedbackIcon.innerHTML = willPlay ? SVG_PLAY_LARGE : SVG_PAUSE_LARGE;
    void playerCenterFeedback.offsetWidth;
    playerCenterFeedback.classList.add('animate');
  }

  function seekToTime(sec) {
    const clamped = Math.max(0, Math.min(playerState.duration || Infinity, sec));
    playerState.currentTime = clamped;
    playerState.lastTickTimestamp = performance.now();
    updateProgressUI();
    if (playerState.type === 'youtube') sendYTCommand('seekTo', [clamped, true]);
    else if (playerState.video) playerState.video.currentTime = clamped;
  }

  function seekRelative(delta) {
    if (playerState.duration > 0) seekToTime(playerState.currentTime + delta);
  }

  function updateScrubPreviewFromPointer(e, seek) {
    const rect = progressTrack.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const sec = ratio * (playerState.duration || 0);
    progressTooltip.style.left = `${ratio * 100}%`;
    progressTooltip.textContent = formatTime(sec);
    if (seek && playerState.duration > 0) seekToTime(sec);
  }

  function toggleMute() {
    playerState.isMuted = !playerState.isMuted;
    if (playerState.type === 'youtube') sendYTCommand(playerState.isMuted ? 'mute' : 'unMute');
    else if (playerState.video) playerState.video.muted = playerState.isMuted;
    volumeSlider.value = String(playerState.isMuted ? 0 : playerState.volume);
    updateVolumeUI();
  }

  function setPlayerVolume(val) {
    playerState.volume = Math.max(0, Math.min(100, val));
    playerState.isMuted = playerState.volume === 0;
    if (playerState.type === 'youtube') sendYTCommand('setVolume', [playerState.volume]);
    else if (playerState.video) { playerState.video.volume = playerState.volume / 100; playerState.video.muted = playerState.isMuted; }
    updateVolumeUI();
  }

  function setPlaybackRate(rate) {
    playerState.playbackRate = rate;
    if (playerState.type === 'youtube') sendYTCommand('setPlaybackRate', [rate]);
    else if (playerState.video) playerState.video.playbackRate = rate;
    speedButtons.forEach((b) => b.classList.toggle('active', Number(b.dataset.speed) === rate));
    slowmoButtons.forEach((b) => b.classList.toggle('active', Number(b.dataset.speed) === rate));
    showToast(`Oynatma hızı: ${rate}x`);
  }

  function toggleLoop() {
    playerState.isLooping = !playerState.isLooping;
    btnLoop.classList.toggle('is-active', playerState.isLooping);
    if (playerState.video) playerState.video.loop = playerState.isLooping;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) playerStageWrapper.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  function updateFullscreenIcon() {
    const full = document.fullscreenElement === playerStageWrapper;
    iconExpand.classList.toggle('hidden', full);
    iconCompress.classList.toggle('hidden', !full);
    if (drawState.active) setTimeout(() => resizeDrawingCanvas(true), 80);
  }

  function closeSettingsMenu() { settingsMenu.classList.remove('open'); }
  function revealControlsTemporarily() { playerStageWrapper.classList.remove('controls-hidden'); scheduleHideControls(2500); }
  function scheduleHideControls(ms) {
    clearTimeout(playerState.hideControlsTimer);
    playerState.hideControlsTimer = setTimeout(() => {
      if (playerState.isPlaying && !settingsMenu.classList.contains('open')) playerStageWrapper.classList.add('controls-hidden');
    }, ms);
  }

  function updatePlayPauseUI() { iconPlay.classList.toggle('hidden', playerState.isPlaying); iconPause.classList.toggle('hidden', !playerState.isPlaying); }
  function updateVolumeUI() { const m = playerState.isMuted || playerState.volume === 0; iconVolHigh.classList.toggle('hidden', m); iconVolMuted.classList.toggle('hidden', !m); }
  function updateProgressUI() {
    const dur = playerState.duration || 0;
    const cur = Math.min(dur || Infinity, playerState.currentTime || 0);
    const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
    progressFill.style.width = `${pct}%`;
    progressThumb.style.left = `${pct}%`;
    timeCurrentEl.textContent = formatTime(cur);
    timeDurationEl.textContent = formatTime(dur);
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec <= 0) return '00:00';
    const s = Math.floor(sec);
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function closePlayerModal() {
    const v = playerContainer.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    playerContainer.innerHTML = '';
    resetPlayerState();
    hideModal(playerModal);
  }

  // =========================================================
  // KANAL İSTATİSTİKLERİ (API ANAHTARSIZ RSS + PROXY)
  // =========================================================
  function bindChannelStatsEvents() {
    btnRefreshStats.addEventListener('click', () => fetchChannelStatsViaProxy(false));
    btnOpenManualStats.addEventListener('click', openManualStatsModal);
    btnCloseManualStats.addEventListener('click', closeManualStatsModal);
    btnCancelManualStats.addEventListener('click', closeManualStatsModal);
    manualStatsModal.addEventListener('click', (e) => { if (e.target === manualStatsModal) closeManualStatsModal(); });
    manualStatsForm.addEventListener('submit', handleManualStatsSubmit);
  }

  async function fetchChannelStatsViaProxy(silentError = false) {
    btnRefreshStats.disabled = true;
    btnRefreshLabel.textContent = 'Yenileniyor...';
    const rssTarget = `https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`;
    const pageTarget = `https://www.youtube.com/channel/${YT_CHANNEL_ID}`;

    try {
      const [rssText, pageHtml] = await Promise.all([
        fetchViaCorsProxies(rssTarget, 10000),
        fetchViaCorsProxies(pageTarget, 10000).catch(() => ''),
      ]);

      const parsedRss = parseYouTubeRssXml(rssText);
      const parsedChannel = parseChannelPageHtml(pageHtml);
      const videos = parsedRss.videos.slice(0, 15);
      const last15TotalViews = videos.reduce((sum, v) => sum + v.views, 0);
      const avgViewsPerVideo = videos.length > 0 ? Math.round(last15TotalViews / videos.length) : null;
      const latest = videos[0] || getDefaultChannelStats().latestVideo;
      const avgPool = videos.length > 1 ? videos.slice(1, 11) : videos.slice(0, 10);

      channelStats = {
        ...channelStats,
        source: 'rss',
        channelTitle: parsedChannel.title || parsedRss.channelTitle || 'Efe',
        avatarUrl: parsedChannel.avatarUrl || channelStats.avatarUrl || '',
        subscribersText: parsedChannel.subscribersText || channelStats.subscribersText || '—',
        subscribersNum: parsedChannel.subscribersNum ?? channelStats.subscribersNum,
        totalVideos: parsedChannel.totalVideos ?? (videos.length || null),
        last15TotalViews,
        avgViewsPerVideo,
        latestVideo: latest,
        avg10Views: avgPool.length ? Math.round(avgPool.reduce((s, v) => s + v.views, 0) / avgPool.length) : null,
        avg10Likes: avgPool.length ? Math.round(avgPool.reduce((s, v) => s + v.likes, 0) / avgPool.length) : null,
        recentVideos: videos,
        updatedAt: Date.now(),
      };
      saveChannelStats();
      renderChannelDashboard();
      showToast('Kanal istatistikleri canlı YouTube akışından güncellendi!');
    } catch (err) {
      if (!silentError) showToast(err.message || 'Bağlantı sorunu oluştu.');
    } finally {
      btnRefreshStats.disabled = false;
      btnRefreshLabel.textContent = 'Verileri Yenile';
    }
  }

  async function fetchViaCorsProxies(targetUrl, timeoutMs) {
    let lastErr = null;
    for (const proxyBase of CORS_PROXIES) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
          const res = await fetch(`${proxyBase}${encodeURIComponent(targetUrl)}`, { signal: controller.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return await res.text();
        } finally {
          clearTimeout(timer);
        }
      } catch (err) { lastErr = err; }
    }
    throw lastErr || new Error('Proxy bağlantısı kurulamadı.');
  }

  function parseYouTubeRssXml(xmlText) {
    const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    if (doc.querySelector('parsererror')) throw new Error('RSS ayrıştırılamadı.');
    const feedTitle = doc.querySelector('feed > title')?.textContent?.trim() || 'Efe';
    const videos = Array.from(doc.querySelectorAll('entry')).map((entry) => {
      const videoId =
        entry.getElementsByTagNameNS('http://www.youtube.com/xml/schemas/2015', 'videoId')[0]?.textContent?.trim() ||
        entry.getElementsByTagName('yt:videoId')[0]?.textContent?.trim() || '';
      const statsEl = entry.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'statistics')[0] || entry.getElementsByTagName('media:statistics')[0];
      const ratingEl = entry.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'starRating')[0] || entry.getElementsByTagName('media:starRating')[0];
      return {
        id: videoId,
        title: entry.querySelector('title')?.textContent?.trim() || 'Video',
        publishedAt: entry.querySelector('published')?.textContent?.trim() || '',
        thumbnail: videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : '',
        url: videoId ? `https://www.youtube.com/watch?v=${videoId}` : '',
        views: Number(statsEl?.getAttribute('views') || 0),
        likes: Number(ratingEl?.getAttribute('count') || 0),
      };
    });
    return { channelTitle: feedTitle, videos };
  }

  function parseChannelPageHtml(html) {
    if (!html) return { title: '', avatarUrl: '', subscribersText: '', subscribersNum: null, totalVideos: null };
    const title = html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/i)?.[1] || '';
    const avatarUrl = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i)?.[1] || '';
    const subMatch = html.match(/"subscriberCountText":\s*\{\s*"simpleText":\s*"([^"]+)"/) || html.match(/(\d+(?:[.,]\d+)?\s*(?:K|M|B|Mn)?)\s*(?:subscribers|abone)/i);
    const subscribersText = subMatch?.[1]?.replace(/\s*(subscribers|abone)\s*/i, '').trim() || '';
    const vidMatch = html.match(/"videosCountText":\s*\{\s*"runs":\s*\[\s*\{\s*"text":\s*"([^"]+)"/);
    return {
      title,
      avatarUrl,
      subscribersText,
      subscribersNum: parseCompactCount(subscribersText),
      totalVideos: vidMatch?.[1] ? parseCompactCount(vidMatch[1]) : null,
    };
  }

  function parseCompactCount(raw) {
    if (!raw) return null;
    const m = raw.trim().match(/(\d+(?:[.,]\d+)?)\s*([KMB]|Mn)?/i);
    if (!m) return null;
    let num = Number(m[1].replace(',', '.'));
    const u = (m[2] || '').toUpperCase();
    if (u === 'K' || u === 'B') num *= 1000;
    else if (u === 'M' || u === 'MN') num *= 1000000;
    return Math.round(num);
  }

  function openManualStatsModal() { showModal(manualStatsModal); }
  function closeManualStatsModal() { hideModal(manualStatsModal); }

  function handleManualStatsSubmit(e) {
    e.preventDefault();
    const subs = Math.max(0, Number(manualSubsInput.value) || 0);
    const totalVideos = Math.max(0, Number(manualTotalVideosInput.value) || 0);
    const totalViews = Math.max(0, Number(manualTotalViewsInput.value) || 0);
    const latestViews = Math.max(0, Number(manualLatestViewsInput.value) || 0);
    const latestLikes = Math.max(0, Number(manualLatestLikesInput.value) || 0);
    const avg10Views = Math.max(1, Number(manualAvgViewsInput.value) || 1);
    const avg10Likes = Math.max(1, Number(manualAvgLikesInput.value) || 1);

    channelStats = {
      ...channelStats,
      source: 'manual',
      subscribersText: formatNumberTr(subs),
      subscribersNum: subs,
      totalVideos,
      last15TotalViews: totalViews,
      avgViewsPerVideo: Math.round(totalViews / Math.max(1, Math.min(15, totalVideos || 15))),
      latestVideo: {
        ...channelStats.latestVideo,
        title: manualLatestTitleInput.value.trim() || 'Son Video',
        publishedAt: manualLatestDateInput.value || new Date().toISOString().slice(0, 10),
        views: latestViews,
        likes: latestLikes,
      },
      avg10Views,
      avg10Likes,
      updatedAt: Date.now(),
    };
    saveChannelStats();
    renderChannelDashboard();
    closeManualStatsModal();
    showToast('Kanal istatistikleri güncellendi.');
  }

  function renderChannelDashboard() {
    channelTitleDisplay.textContent = channelStats.channelTitle || 'Efe';
    channelAvatarImg.classList.toggle('hidden', !channelStats.avatarUrl);
    channelAvatarFallback.classList.toggle('hidden', Boolean(channelStats.avatarUrl));
    if (channelStats.avatarUrl) channelAvatarImg.src = channelStats.avatarUrl;

    statsDataSourceBadge.textContent = channelStats.source === 'rss' ? 'Canlı YouTube RSS' : channelStats.source === 'manual' ? 'Manuel Veri' : 'Veri Bekleniyor';
    statsDataSourceBadge.classList.toggle('live', channelStats.source === 'rss');

    kpiSubscribers.textContent = channelStats.subscribersNum !== null ? formatNumberTr(channelStats.subscribersNum) : channelStats.subscribersText || '—';
    kpiTotalViews.textContent = formatNumberTr(channelStats.last15TotalViews);
    kpiAvgPerVideo.textContent = formatNumberTr(channelStats.avgViewsPerVideo);
    kpiTotalVideos.textContent = formatNumberTr(channelStats.totalVideos);

    const lv = channelStats.latestVideo || {};
    latestVideoTitle.textContent = lv.title || 'Henüz son video verisi çekilmedi';
    latestVideoDate.textContent = lv.publishedAt ? new Date(lv.publishedAt).toLocaleDateString('tr-TR') : '—';
    latestVideoViews.textContent = formatNumberTr(lv.views);
    latestVideoLikes.textContent = formatNumberTr(lv.likes);
    latestEngagementRate.textContent = lv.views > 0 ? `%${((lv.likes / lv.views) * 100).toFixed(2)}` : '—';

    latestVideoThumb.classList.toggle('hidden', !lv.thumbnail);
    latestThumbFallback.classList.toggle('hidden', Boolean(lv.thumbnail));
    if (lv.thumbnail) latestVideoThumb.src = lv.thumbnail;
    latestVideoWatchLink.classList.toggle('hidden', !lv.url);
    if (lv.url) latestVideoWatchLink.href = lv.url;

    const vb = computeBenchmark(lv.views, channelStats.avg10Views);
    const lb = computeBenchmark(lv.likes, channelStats.avg10Likes);
    cmpLatestViews.textContent = formatNumberTr(lv.views);
    cmpAvgViews.textContent = formatNumberTr(channelStats.avg10Views);
    viewsPerfBadge.textContent = vb.label;
    viewsPerfBadge.className = `perf-mini-badge ${vb.tier}`;
    viewsBenchmarkFill.style.width = `${vb.barWidth}%`;

    cmpLatestLikes.textContent = formatNumberTr(lv.likes);
    cmpAvgLikes.textContent = formatNumberTr(channelStats.avg10Likes);
    likesPerfBadge.textContent = lb.label;
    likesPerfBadge.className = `perf-mini-badge ${lb.tier}`;
    likesBenchmarkFill.style.width = `${lb.barWidth}%`;

    overallPerfBadge.textContent = vb.overallLabel;
    overallPerfBadge.className = `perf-status-badge ${vb.tier}`;

    recentVideosWrap.classList.toggle('hidden', !(channelStats.recentVideos?.length));
    if (channelStats.recentVideos?.length) {
      recentVideosList.innerHTML = '';
      channelStats.recentVideos.slice(0, 10).forEach((v) => {
        const row = document.createElement('div');
        row.className = 'recent-video-row';
        row.innerHTML = `<span class="recent-video-row-title"></span><span class="recent-video-row-stats">${formatNumberTr(v.views)} · ${formatNumberTr(v.likes)} ❤</span>`;
        row.querySelector('.recent-video-row-title').textContent = v.title;
        recentVideosList.appendChild(row);
      });
    }
  }

  function computeBenchmark(latestVal, avgVal) {
    if (latestVal == null || avgVal == null || avgVal <= 0) return { label: 'Veri Yok', overallLabel: 'Veri Bekleniyor', tier: 'neutral', barWidth: 0 };
    const diffPct = Math.round(((latestVal - avgVal) / avgVal) * 100);
    const barWidth = Math.max(5, Math.min(100, Math.round((latestVal / avgVal) * 50)));
    if (diffPct >= 20) return { label: `Ortalamanın %${diffPct} Üzerinde`, overallLabel: `Ortalamanın %${diffPct} Üzerinde`, tier: 'great', barWidth };
    if (diffPct > 5) return { label: `İyi İvme (+%${diffPct})`, overallLabel: 'İyi İvme', tier: 'good', barWidth };
    if (diffPct >= -10) return { label: `Ortalama Seviyede (${diffPct}%)`, overallLabel: 'Ortalama Seviyede', tier: 'average', barWidth };
    return { label: `Ortalamanın %${Math.abs(diffPct)} Altında`, overallLabel: 'Gelişime Açık', tier: 'low', barWidth };
  }

  // =========================================================
  // ANİMATÖR ATÖLYESİ
  // =========================================================
  function initWorkshop() {
    updateFpsCalculatorFromFrames();
    renderChallengeCard(0);
    challengeCompletedBadge.textContent = `${challengesCompletedCount} Görev Tamamlandı`;
  }

  function bindWorkshopEvents() {
    fpsPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        workshopFps = Number(pill.dataset.fps) || 24;
        fpsPills.forEach((p) => p.classList.toggle('active', p === pill));
        updateFpsCalculatorFromFrames();
        renderTapStats();
      });
    });
    calcFramesInput.addEventListener('input', updateFpsCalculatorFromFrames);
    calcSecondsInput.addEventListener('input', updateFpsCalculatorFromSeconds);
    calcPresetBtns.forEach((btn) => btn.addEventListener('click', () => { calcFramesInput.value = btn.dataset.frames || '24'; updateFpsCalculatorFromFrames(); }));
    btnTapTempo.addEventListener('click', triggerTapTempo);
    btnResetTap.addEventListener('click', () => { tapLastTimeMs = null; tapIntervals.length = 0; renderTapStats(); });
    btnNewChallenge.addEventListener('click', () => renderChallengeCard((currentChallengeIdx + 1) % DAILY_CHALLENGES.length));
    btnCompleteChallenge.addEventListener('click', () => {
      challengesCompletedCount += 1;
      saveChallengesDoneCount(challengesCompletedCount);
      challengeCompletedBadge.textContent = `${challengesCompletedCount} Görev Tamamlandı`;
      showToast('Günlük görev tamamlandı!');
    });
  }

  function updateFpsCalculatorFromFrames() {
    const f = Math.max(0, Number(calcFramesInput.value) || 0);
    const s = f / workshopFps;
    calcSecondsInput.value = s.toFixed(2);
    calcSummaryBox.innerHTML = `<strong>${workshopFps} FPS</strong> · <strong>${f} kare</strong> = <strong>${s.toFixed(2)} sn</strong>`;
  }

  function updateFpsCalculatorFromSeconds() {
    const s = Math.max(0, Number(calcSecondsInput.value) || 0);
    const f = Math.round(s * workshopFps);
    calcFramesInput.value = String(f);
    calcSummaryBox.innerHTML = `<strong>${workshopFps} FPS</strong> · <strong>${s.toFixed(2)} sn</strong> = <strong>${f} kare</strong>`;
  }

  function triggerTapTempo() {
    const now = performance.now();
    if (tapLastTimeMs !== null) {
      const dt = now - tapLastTimeMs;
      if (dt > 40 && dt < 8000) {
        tapIntervals.push(dt);
        if (tapIntervals.length > 12) tapIntervals.shift();
      }
    }
    tapLastTimeMs = now;
    renderTapStats();
  }

  function renderTapStats() {
    tapTotalCount.textContent = String(tapIntervals.length > 0 ? tapIntervals.length + 1 : tapLastTimeMs ? 1 : 0);
    if (tapIntervals.length === 0) {
      tapLastFrames.textContent = '—';
      tapAvgFrames.textContent = '—';
      return;
    }
    const lastF = Math.max(1, Math.round((tapIntervals[tapIntervals.length - 1] / 1000) * workshopFps));
    const avgMs = tapIntervals.reduce((a, b) => a + b, 0) / tapIntervals.length;
    const avgF = Math.max(1, Math.round((avgMs / 1000) * workshopFps));
    tapLastFrames.textContent = `${lastF} kare`;
    tapAvgFrames.textContent = `${avgF} kare`;
    tapHistoryChips.innerHTML = '';
    tapIntervals.forEach((ms) => {
      const c = document.createElement('span');
      c.className = 'tap-chip';
      c.textContent = `${Math.max(1, Math.round((ms / 1000) * workshopFps))} kr`;
      tapHistoryChips.appendChild(c);
    });
  }

  function renderChallengeCard(idx) {
    currentChallengeIdx = idx;
    const ch = DAILY_CHALLENGES[idx] || DAILY_CHALLENGES[0];
    challengeCategoryTag.textContent = ch.tag;
    challengePromptText.textContent = ch.text;
  }

  function formatNumberTr(val) {
    if (val === null || val === undefined || !Number.isFinite(Number(val))) return '—';
    return Number(val).toLocaleString('tr-TR');
  }

  function showModal(el) {
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => el.classList.add('is-visible'));
  }

  function hideModal(el) {
    el.classList.remove('is-visible');
    setTimeout(() => {
      if (!el.classList.contains('is-visible')) {
        el.hidden = true;
        if (formModal.hidden && playerModal.hidden && manualStatsModal.hidden && imageLightboxModal.hidden) {
          document.body.style.overflow = '';
        }
      }
    }, 260);
  }

  function showToast(msg, duration = 2800) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<span class="toast-dot"></span><span></span>';
    t.querySelector('span:last-child').textContent = msg;
    toastContainer.appendChild(t);
    setTimeout(() => { t.classList.add('toast-out'); t.addEventListener('animationend', () => t.remove(), { once: true }); }, duration);
  }

  function generateId() {
    return typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `id_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }
})();
