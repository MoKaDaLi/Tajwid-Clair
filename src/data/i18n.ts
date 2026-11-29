import { Language } from '../types/tajwid';

export interface UIStrings {
  brandName: string;
  nav: {
    memo: string;
    quiz: string;
    explorer: string;
    chapters: string;
    primaryNavAria: string;
    mobileNavAria: string;
  };
  controls: {
    launchQuiz: string;
    reviewErrors: (count: number) => string;
    switchToDark: string;
    switchToLight: string;
    languageAria: string;
  };
  memo: {
    moduleSelectorLabel: string;
    kickerSheet: string;
    kickerClickLetter: string;
    filterGhunnaLabel: string;
    filterAll: string;
    filterWithGhunna: string;
    filterWithoutGhunna: string;
    colorLegendLabel: string;
    noonColumnTitle: string;
    noonColumnSub: string;
    meemColumnTitle: string;
    meemColumnSub: string;
    noonShortContext: string;
    meemShortContext: string;
    ghunnaPrefix: string;
    mnemonicPrefix: string;
    explore26Letters: string;
    exploreLetterTitle: (char: string) => string;
    ghunnaRanksKicker: string;
    ghunnaRanksTitle: string;
    ghunnaRanksIntro: string;
    readyForQuizTitle: string;
    readyForQuizSub: string;
    goToQuizBtn: string;
    lettersLabel: string;
    notePrefix: string;
  };
  quiz: {
    kickerBank: (count: number) => string;
    kickerOffline: string;
    title: string;
    intro: string;
    modeAll: (count: number) => string;
    modeNoon: (count: number) => string;
    modeMeem: (count: number) => string;
    modeErrors: (count: number) => string;
    questionLabel: string;
    sessionLabel: string;
    savedTotalLabel: string;
    streakLabel: string;
    bestRecord: (best: number) => string;
    toReviewLabel: string;
    hideHelper: string;
    showHelper: string;
    shuffle: string;
    resetProgress: string;
    emptyErrorsTitle: string;
    emptyErrorsBody: string;
    startFullSeries: string;
    sessionCompleteKicker: string;
    sessionResult: (score: number, total: number) => string;
    reviewMyErrorsBtn: (count: number) => string;
    newSeriesBtn: string;
    pointsToReview: (count: number) => string;
    clearErrorsTracking: string;
    perfectSessionMsg: string;
    seeInExplorer: string;
    exploreChar: (char: string) => string;
    observePrompt: string;
    stepALegend: string;
    stepBLegend: string;
    noonGroupLabel: string;
    meemGroupLabel: string;
    ghunnaYesOption: string;
    ghunnaNoOption: string;
    selectBothHint: string;
    readyToVerifyHint: string;
    validateBtn: string;
    verdictExact: string;
    verdictPartial: string;
    verdictWrong: string;
    feedbackRulePrefix: string;
    feedbackGhunnaPrefix: string;
    feedbackLetterPrefix: string;
    yes: string;
    no: string;
    ghunna2Beats: string;
    noProlongedGhunna: string;
    notePrefix: string;
    seeSummaryBtn: string;
    nextQuestionBtn: string;
  };
  explorer: {
    kicker: string;
    title: string;
    intro: string;
    step1Label: string;
    noonBtn: string;
    meemBtn: string;
    step2Prefix: string;
    alphabetOrderHint: string;
    filterAll: string;
    keyboardTip: string;
    alertLegend: string;
    selectedEncounter: string;
    makhrajPrefix: string;
    applicableRule: string;
    ghunnaLabel: string;
    ghunnaYesFull: string;
    ghunnaNoFull: string;
    pronunciationTipTitle: string;
    quranicExampleTitle: string;
  };
  chapters: {
    kicker1: string;
    kicker2: string;
    title: string;
    intro: string;
    modulePrefix: string;
    availableStatus: string;
    openMemoBtn: string;
    quizBtn: (count: number) => string;
    explorerBtn: string;
    memoReadyNote: string;
  };
  pwa: {
    installApp: string;
    installIOS: string;
    iosModalTitle: string;
    iosStep1Prefix: string;
    iosStep1Strong: string;
    iosStep1Suffix: string;
    iosStep2Prefix: string;
    iosStep2Strong: string;
    iosStep3Prefix: string;
    iosStep3Strong: string;
    iosStep3Suffix: string;
    closeBtn: string;
    understoodBtn: string;
    offlineBanner: string;
  };
  footer: {
    line1: string;
    line2: string;
  };
}

export const UI_STRINGS: Record<Language, UIStrings> = {
  fr: {
    brandName: 'Tajwid Clair',
    nav: {
      memo: 'Fiche Mémo',
      quiz: 'Entraînement & Quiz',
      explorer: 'Explorateur de Lettres',
      chapters: 'Chapitres',
      primaryNavAria: 'Navigation principale',
      mobileNavAria: 'Navigation mobile',
    },
    controls: {
      launchQuiz: 'Lancer le quiz',
      reviewErrors: (count) => `Retravailler (${count})`,
      switchToDark: 'Activer le thème sombre',
      switchToLight: 'Activer le thème clair',
      languageAria: 'Changer la langue',
    },
    memo: {
      moduleSelectorLabel: 'Choisir une fiche mémo',
      kickerSheet: 'Fiche mémo structurée',
      kickerClickLetter: 'Cliquez sur une lettre pour l’explorer',
      filterGhunnaLabel: 'Filtrer par nasalisation (Ghunna)',
      filterAll: 'Toutes',
      filterWithGhunna: 'Avec ghunna (2 temps)',
      filterWithoutGhunna: 'Sans ghunna',
      colorLegendLabel: 'Code couleur :',
      noonColumnTitle: 'Noon Sakinah & Tanween',
      noonColumnSub: '4 règles · 28 lettres réparties (6 + 6 + 15 + 1)',
      meemColumnTitle: 'Meem Sakinah',
      meemColumnSub: '3 règles labiales · 28 lettres réparties (26 + 1 + 1)',
      noonShortContext: 'Noon Sakinah (نْ) & Tanween (ــًـٍـٌ)',
      meemShortContext: 'Meem Sakinah (مْ)',
      ghunnaPrefix: 'Ghunna :',
      mnemonicPrefix: 'Mnémonique :',
      explore26Letters: 'Voir les 26 lettres dans l’Explorateur',
      exploreLetterTitle: (char) => `Explorer la lettre ${char}`,
      ghunnaRanksKicker: 'Perfectionnement · Les 4 degrés de complétude',
      ghunnaRanksTitle: 'Les 4 degrés de la Ghunna (مراتب الغنّة)',
      ghunnaRanksIntro:
        'Selon les savants du Tajwid (notamment Ibn Al-Jazari), la nasalisation (Ghunna) se classe en quatre degrés précis, du plus complet au plus discret.',
      readyForQuizTitle:
        'Prêt à tester vos réflexes sur des extraits coraniques ?',
      readyForQuizSub:
        '25 questions vocalisées incluant l’exception Al-Izhar Mutlaq et les lettres de vigilance و et ف.',
      goToQuizBtn: 'Passer à l’entraînement',
      lettersLabel: 'Lettres concernées',
      notePrefix: 'Remarque :',
    },
    quiz: {
      kickerBank: (count) => `Banque locale de ${count} extraits coraniques`,
      kickerOffline: 'Progression sauvegardée hors ligne',
      title: 'Entraînement & Quiz',
      intro:
        'Pour chaque extrait coranique, identifiez le nom exact de la règle applicable puis indiquez s’il faut prononcer une ghunna de 2 temps.',
      modeAll: (count) => `Toutes (${count})`,
      modeNoon: (count) => `Noon & Tanween (${count})`,
      modeMeem: (count) => `Meem Sakinah (${count})`,
      modeErrors: (count) => `Erreurs (${count})`,
      questionLabel: 'Question',
      sessionLabel: 'Session',
      savedTotalLabel: 'Total sauvegardé',
      streakLabel: 'Série',
      bestRecord: (best) => `record ${best}`,
      toReviewLabel: 'À retravailler',
      hideHelper: 'Masquer translittération',
      showHelper: 'Afficher translittération',
      shuffle: 'Mélanger',
      resetProgress: 'Réinitialiser',
      emptyErrorsTitle: 'Aucune erreur à retravailler',
      emptyErrorsBody:
        'Votre liste d’erreurs est vide. Lancez une série complète pour continuer à vous entraîner sur les 25 exemples coraniques.',
      startFullSeries: 'Démarrer la série complète',
      sessionCompleteKicker: 'Session terminée',
      sessionResult: (score, total) =>
        `Résultat : ${score} / ${total} réponses exactes`,
      reviewMyErrorsBtn: (count) => `Retravailler mes erreurs (${count})`,
      newSeriesBtn: 'Nouvelle série',
      pointsToReview: (count) => `Points à revoir de cette session (${count})`,
      clearErrorsTracking: 'Réinitialiser le suivi des erreurs',
      perfectSessionMsg:
        'Parfait ! Vous n’avez commis aucune erreur durant cette session.',
      seeInExplorer: 'Voir dans l’Explorateur',
      exploreChar: (char) => `Explorer ${char}`,
      observePrompt: 'Observez la rencontre vocalisée ci-dessus.',
      stepALegend: 'A. Quelle est la règle de Tajwid appliquée ?',
      stepBLegend: 'B. Y a-t-il une ghunna de 2 temps ?',
      noonGroupLabel: 'Noon Sakinah (نْ) & Tanween (ــًـٍـٌ)',
      meemGroupLabel: 'Meem Sakinah (مْ)',
      ghunnaYesOption: 'Oui — Ghunna (2 temps)',
      ghunnaNoOption: 'Non — Sans ghunna prolongée',
      selectBothHint:
        'Sélectionnez une règle (A) et la ghunna (B) pour valider.',
      readyToVerifyHint: 'Prêt à vérifier votre réponse.',
      validateBtn: 'Valider ma réponse',
      verdictExact: 'Réponse exacte',
      verdictPartial: 'Réponse partielle — ajoutée aux erreurs à retravailler',
      verdictWrong: 'À retravailler — ajoutée à votre liste de révision',
      feedbackRulePrefix: 'Règle :',
      feedbackGhunnaPrefix: 'Ghunna 2 temps :',
      feedbackLetterPrefix: 'Lettre :',
      yes: 'Oui',
      no: 'Non',
      ghunna2Beats: 'Ghunna de 2 temps',
      noProlongedGhunna: 'Sans ghunna prolongée',
      notePrefix: 'Note :',
      seeSummaryBtn: 'Voir le bilan',
      nextQuestionBtn: 'Question suivante',
    },
    explorer: {
      kicker: 'Alphabet arabe complet (28 lettres)',
      title: 'Explorateur de Lettres',
      intro:
        'Choisissez d’abord la lettre d’origine, puis cliquez sur n’importe quelle lettre de l’alphabet arabe pour découvrir instantanément la règle, la ghunna et un exemple coranique précis.',
      step1Label: '1. Sélectionner la lettre de départ',
      noonBtn: 'Noon Sakinah / Tanween',
      meemBtn: 'Meem Sakinah',
      step2Prefix: '2. Cliquer sur la lettre qui suit',
      alphabetOrderHint: 'Ordre alphabétique arabe (de droite à gauche)',
      filterAll: 'Toutes (28)',
      keyboardTip:
        'La barre supérieure colorée indique instantanément la famille de règle.',
      alertLegend: 'signale une alerte ou exception.',
      selectedEncounter: 'Rencontre sélectionnée',
      makhrajPrefix: 'Point d’articulation :',
      applicableRule: 'Règle applicable',
      ghunnaLabel: 'Nasalisation (Ghunna)',
      ghunnaYesFull: 'Oui — 2 temps (harakatayn)',
      ghunnaNoFull: 'Non — Sans ghunna prolongée',
      pronunciationTipTitle: 'Conseil de prononciation',
      quranicExampleTitle: 'Exemple coranique',
    },
    chapters: {
      kicker1: 'Architecture modulaire',
      kicker2: '4 chapitres complets de Tajwid',
      title: 'Chapitres de Tajwid',
      intro:
        'Consultez librement les 4 fiches mémo fondamentales (Noon & Meem Sakinah, Qalqalah, Madd, Lam Sakinah & Ra), accompagnées du quiz coranique et de l’explorateur de lettres.',
      modulePrefix: 'Module',
      availableStatus: 'Disponible',
      openMemoBtn: 'Ouvrir la Fiche Mémo',
      quizBtn: (count) => `Quiz (${count} questions)`,
      explorerBtn: 'Explorateur',
      memoReadyNote: 'Fiche mémo complète disponible hors ligne.',
    },
    pwa: {
      installApp: 'Installer l’application',
      installIOS: 'Installer sur iOS',
      iosModalTitle: 'Installer sur iPhone / iPad',
      iosStep1Prefix: 'Touchez le bouton ',
      iosStep1Strong: 'Partager',
      iosStep1Suffix: ' dans la barre de Safari.',
      iosStep2Prefix: 'Faites défiler et sélectionnez ',
      iosStep2Strong: 'Sur l’écran d’accueil',
      iosStep3Prefix: 'Touchez ',
      iosStep3Strong: 'Ajouter',
      iosStep3Suffix: ' pour utiliser Tajwid Clair hors ligne.',
      closeBtn: 'Fermer',
      understoodBtn: 'Compris',
      offlineBanner:
        'Mode hors ligne — Données et polices chargées localement',
    },
    footer: {
      line1: 'Tajwid Clair · Programme complet de révision du Tajwid',
      line2:
        'Lecture Hafs ‘an ‘Asim · Disponible 100 % hors ligne (polices arabes et progression en cache local)',
    },
  },
  ar: {
    brandName: 'تجويد واضح',
    nav: {
      memo: 'البطاقة التلخيصية',
      quiz: 'الاختبار التفاعلي',
      explorer: 'مستكشف الحروف',
      chapters: 'الوحدات',
      primaryNavAria: 'التنقل الرئيسي',
      mobileNavAria: 'تنقل الجوال',
    },
    controls: {
      launchQuiz: 'ابدأ الاختبار',
      reviewErrors: (count) => `مراجعة الأخطاء (${count})`,
      switchToDark: 'تفعيل الوضع الليلي الداكن',
      switchToLight: 'تفعيل الوضع النهاري الفاتح',
      languageAria: 'تغيير اللغة',
    },
    memo: {
      moduleSelectorLabel: 'اختر البطاقة التلخيصية',
      kickerSheet: 'بطاقة تلخيصية منظّمة',
      kickerClickLetter: 'اضغط على أي حرف لاستكشاف حكمه ومثاله',
      filterGhunnaLabel: 'تصفية حسب الغنّة',
      filterAll: 'الكل',
      filterWithGhunna: 'بغنّة (حركتان)',
      filterWithoutGhunna: 'بغير غنّة',
      colorLegendLabel: 'دليل الألوان :',
      noonColumnTitle: 'النون الساكنة والتنوين',
      noonColumnSub: '٤ أحكام · ٢٨ حرفاً موزّعة (٦ + ٦ + ١٥ + ١)',
      meemColumnTitle: 'الميم الساكنة',
      meemColumnSub: '٣ أحكام شفوية · ٢٨ حرفاً موزّعة (٢٦ + ١ + ١)',
      noonShortContext: 'النون الساكنة (نْ) والتنوين (ــًـٍـٌ)',
      meemShortContext: 'الميم الساكنة (مْ)',
      ghunnaPrefix: 'الغنّة :',
      mnemonicPrefix: 'تُجمع في :',
      explore26Letters: 'استعراض الحروف الـ ٢٦ في مستكشف الحروف',
      exploreLetterTitle: (char) => `استكشاف حرف ${char}`,
      ghunnaRanksKicker: 'إتقان الأداء · مراتب الغنّة عند العلماء',
      ghunnaRanksTitle: 'مراتب الغنّة الأربعة',
      ghunnaRanksIntro:
        'قسّم علماء التجويد الغنّة من حيث كمالها وزمنها إلى أربع مراتب دقيقة، تبدأ بأكملها ظهوراً وتنتهي بأدناها.',
      readyForQuizTitle: 'هل أنت مستعد لاختبار إتقانك على أمثلة قرآنية ؟',
      readyForQuizSub:
        '٢٥ سؤالاً قرآنياً مضبوطاً بالشكل، تشمل استثناء الإظهار المطلق وتنبيه الواو والفاء.',
      goToQuizBtn: 'الانتقال إلى الاختبار التفاعلي',
      lettersLabel: 'الحروف المختصّة',
      notePrefix: 'تنبيه :',
    },
    quiz: {
      kickerBank: (count) => `بنك محلّي يضم ${count} مثالاً قرآنياً مشكولاً`,
      kickerOffline: 'يُحفظ التقدّم تلقائياً دون إنترنت',
      title: 'الاختبار التفاعلي',
      intro:
        'لكل مثال قرآني، حدّد اسم الحكم التجويدي الصحيح أوّلاً، ثم بيّن هل فيه غنّة بمقدار حركتين أم لا.',
      modeAll: (count) => `جميع الأحكام (${count})`,
      modeNoon: (count) => `النون والتنوين (${count})`,
      modeMeem: (count) => `الميم الساكنة (${count})`,
      modeErrors: (count) => `أخطاء للمراجعة (${count})`,
      questionLabel: 'السؤال',
      sessionLabel: 'الجلسة',
      savedTotalLabel: 'المجموع المحفوظ',
      streakLabel: 'السلسلة',
      bestRecord: (best) => `أفضل رقم ${best}`,
      toReviewLabel: 'للمراجعة',
      hideHelper: 'إخفاء موضع السورة',
      showHelper: 'إظهار موضع السورة',
      shuffle: 'ترتيب عشوائي',
      resetProgress: 'إعادة الضبط',
      emptyErrorsTitle: 'لا توجد أخطاء للمراجعة',
      emptyErrorsBody:
        'قائمة الأخطاء فارغة تماماً. يمكنك بدء جولة كاملة لمواصلة التدريب على الأمثلة القرآنية الخمسة والعشرين.',
      startFullSeries: 'بدء الجولة الكاملة',
      sessionCompleteKicker: 'انتهت الجولة',
      sessionResult: (score, total) =>
        `النتيجة : ${score} من ${total} إجابات صحيحة بالكامل`,
      reviewMyErrorsBtn: (count) => `مراجعة أخطائي (${count})`,
      newSeriesBtn: 'جولة جديدة',
      pointsToReview: (count) => `أمثلة تحتاج إلى مراجعة في هذه الجولة (${count})`,
      clearErrorsTracking: 'مسح قائمة الأخطاء المحفوظة',
      perfectSessionMsg: 'أحسنت ! لم ترتكب أي خطأ خلال هذه الجولة.',
      seeInExplorer: 'عرض في مستكشف الحروف',
      exploreChar: (char) => `استكشاف حرف ${char}`,
      observePrompt: 'تأمّل التقاء الحرف الساكن أو التنوين بما بعده في المثال أعلاه.',
      stepALegend: 'أولاً : ما اسم الحكم التجويدي المطبّق ؟',
      stepBLegend: 'ثانياً : هل توجد غنّة بمقدار حركتين ؟',
      noonGroupLabel: 'أحكام النون الساكنة (نْ) والتنوين (ــًـٍـٌ)',
      meemGroupLabel: 'أحكام الميم الساكنة (مْ)',
      ghunnaYesOption: 'نعم — غنّة بمقدار حركتين',
      ghunnaNoOption: 'لا — بغير غنّة مطوّلة',
      selectBothHint: 'اختر الحكم (أولاً) وحكم الغنّة (ثانياً) للتحقّق.',
      readyToVerifyHint: 'جاهز للتحقّق من إجابتك.',
      validateBtn: 'تحقّق من الإجابة',
      verdictExact: 'إجابة صحيحة تماماً',
      verdictPartial: 'إجابة جزئية — أُضيفت إلى قائمة المراجعة',
      verdictWrong: 'تحتاج إلى مراجعة — أُضيفت إلى قائمة أخطائك',
      feedbackRulePrefix: 'الحكم :',
      feedbackGhunnaPrefix: 'الغنّة (حركتان) :',
      feedbackLetterPrefix: 'الحرف اللاحق :',
      yes: 'نعم',
      no: 'لا',
      ghunna2Beats: 'غنّة بمقدار حركتين',
      noProlongedGhunna: 'بغير غنّة مطوّلة',
      notePrefix: 'فائدة :',
      seeSummaryBtn: 'عرض النتيجة النهائية',
      nextQuestionBtn: 'السؤال التالي',
    },
    explorer: {
      kicker: 'الحروف الهجائية العربية كاملة (٢٨ حرفاً)',
      title: 'مستكشف الحروف',
      intro:
        'اختر الحرف الساكن أوّلاً، ثم اضغط على أي حرف من الحروف العربية الثمانية والعشرين لعرض الحكم التجويدي والغنّة ومثال قرآني دقيق فوراً.',
      step1Label: '١. اختر الحرف الساكن',
      noonBtn: 'النون الساكنة / التنوين',
      meemBtn: 'الميم الساكنة',
      step2Prefix: '٢. اضغط على الحرف الذي يلي',
      alphabetOrderHint: 'الترتيب الهجائي العربي (من اليمين إلى اليسار)',
      filterAll: 'الكل (٢٨)',
      keyboardTip: 'الشريط العلوي الملوّن يدل مباشرة على نوع الحكم التجويدي.',
      alertLegend: 'يدل على تنبيه مهم أو استثناء تجويدي.',
      selectedEncounter: 'الالتقاء المختار',
      makhrajPrefix: 'المخرج :',
      applicableRule: 'الحكم التجويدي',
      ghunnaLabel: 'الغنّة',
      ghunnaYesFull: 'نعم — بمقدار حركتين',
      ghunnaNoFull: 'لا — بغير غنّة مطوّلة',
      pronunciationTipTitle: 'كيفية النطق والأداء',
      quranicExampleTitle: 'مثال قرآني مضبوط',
    },
    chapters: {
      kicker1: 'بنية تعليمية متدرّجة',
      kicker2: '٤ وحدات أساسية في علم التجويد',
      title: 'وحدات التجويد',
      intro:
        'تصفّح البطاقات التلخيصية الأربع الكاملة (النون والميم الساكنتين، القلقلة، المدود، اللام الساكنة والراء)، مع الاختبار التفاعلي ومستكشف الحروف.',
      modulePrefix: 'الوحدة',
      availableStatus: 'متاحة الآن',
      openMemoBtn: 'فتح البطاقة التلخيصية',
      quizBtn: (count) => `الاختبار (${count} سؤالاً)`,
      explorerBtn: 'مستكشف الحروف',
      memoReadyNote: 'البطاقة التلخيصية الكاملة متاحة دون اتصال بالإنترنت.',
    },
    pwa: {
      installApp: 'تثبيت التطبيق',
      installIOS: 'التثبيت على iOS',
      iosModalTitle: 'التثبيت على آيفون أو آيباد',
      iosStep1Prefix: 'اضغط على زر ',
      iosStep1Strong: 'المشاركة',
      iosStep1Suffix: ' في شريط متصفح سفاري.',
      iosStep2Prefix: 'مرّر للأسفل واختر ',
      iosStep2Strong: 'إضافة إلى الشاشة الرئيسية',
      iosStep3Prefix: 'اضغط على ',
      iosStep3Strong: 'إضافة',
      iosStep3Suffix: ' لاستخدام تطبيق تجويد واضح دون إنترنت.',
      closeBtn: 'إغلاق',
      understoodBtn: 'حسناً',
      offlineBanner:
        'الوضع دون اتصال — جميع البيانات والخطوط العربية مخزّنة محلياً',
    },
    footer: {
      line1: 'تجويد واضح · برنامج تفاعلي لتعلّم ومراجعة أحكام التجويد',
      line2:
        'برواية حفص عن عاصم · يعمل ١٠٠٪ دون إنترنت (الخطوط العربية والتقدّم محفوظة محلياً)',
    },
  },
};
