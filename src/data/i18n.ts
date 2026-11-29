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
    readyForQuizSubModule: (count: number) => string;
    goToQuizBtn: string;
    lettersLabel: string;
    notePrefix: string;
    mockExamKicker: string;
    mockExamTitle: string;
    mockExamSub: string;
    mockExamBtn: string;
  };
  quiz: {
    kickerBank: (count: number) => string;
    kickerOffline: string;
    title: string;
    intro: string;
    scopeMockExam: string;
    scopeErrors: (count: number) => string;
    setupKicker: string;
    setupChooseLength: string;
    setupModule1Sub: string;
    setupModuleOtherSub: (count: number) => string;
    setupMockExamTitle: string;
    setupMockExamDesc: string;
    startMockExamBtn: string;
    presetQuick10Title: string;
    presetQuick10Sub: string;
    presetExam25Title: string;
    presetExam25Sub: string;
    presetFull100Title: string;
    presetFull100Sub: string;
    presetMeem50Title: string;
    presetMeem50Sub: string;
    presetNoon50Title: string;
    presetNoon50Sub: string;
    presetFull60Title: string;
    presetFull60Sub: string;
    resumeBannerTitle: string;
    resumeBannerProgress: (answered: number, total: number) => string;
    resumeBtn: string;
    changeSessionBtn: string;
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
    startMockExamFallback: string;
    sessionCompleteKicker: string;
    sessionResult: (score: number, total: number) => string;
    reviewMyErrorsBtn: (count: number) => string;
    newSeriesBtn: string;
    chapterBreakdownTitle: string;
    chapterBreakdownSub: string;
    pointsToReview: (count: number) => string;
    clearErrorsTracking: string;
    perfectSessionMsg: string;
    seeInExplorer: string;
    exploreChar: (char: string) => string;
    observePrompt: string;
    noonGroupLabel: string;
    meemGroupLabel: string;
    selectBothHint: string;
    readyToVerifyHint: string;
    validateBtn: string;
    verdictExact: string;
    verdictPartial: string;
    verdictWrong: string;
    feedbackStepAPrefix: string;
    feedbackStepBPrefix: string;
    feedbackChapterPrefix: string;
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
    mockExamTitle: string;
    mockExamDesc: string;
    mockExamBtn: string;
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
        'Prêt à tester vos réflexes sur ce chapitre ?',
      readyForQuizSubModule: (count) =>
        `${count} extraits coraniques authentiques et vocalisés avec correction pédagogique détaillée.`,
      goToQuizBtn: 'Lancer le quiz de ce chapitre',
      lettersLabel: 'Lettres concernées',
      notePrefix: 'Remarque :',
      mockExamKicker: 'Évaluation transversale · 4 chapitres · 280 questions en banque',
      mockExamTitle: 'Examen Blanc Général (30 questions)',
      mockExamSub:
        'Tirage aléatoire équilibré parmi les 4 modules (Noon & Meem, Qalqalah, Madd, Lam & Ra) avec bilan des scores détaillé par chapitre.',
      mockExamBtn: 'Lancer l’Examen Blanc',
    },
    quiz: {
      kickerBank: (count) => `Banque locale de ${count} extraits coraniques`,
      kickerOffline: 'Progression sauvegardée hors ligne',
      title: 'Entraînement & Quiz',
      intro:
        'Choisissez un chapitre ou lancez l’Examen Blanc Général. Chaque extrait coranique évalue votre maîtrise en deux étapes avec correction pédagogique immédiate.',
      scopeMockExam: 'Examen Blanc (30)',
      scopeErrors: (count) => `Erreurs (${count})`,
      setupKicker: 'Configuration de la session',
      setupChooseLength: 'Choisissez le format de votre série',
      setupModule1Sub:
        'Banque strictement équilibrée : 50 exemples Noon & Tanween + 50 exemples Meem Sakinah (incluant Al-Izhar Mutlaq, و/ف et les 4 degrés de ghunna).',
      setupModuleOtherSub: (count) =>
        `Banque de ${count} exemples coraniques authentiques et vocalisés avec explication pédagogique détaillée.`,
      setupMockExamTitle: 'Examen Blanc Général — 30 questions aléatoires',
      setupMockExamDesc:
        'Piochez 30 questions variées dans l’ensemble des 4 chapitres réunis (280 questions au total) et obtenez à la fin un bilan précis de vos scores chapitre par chapitre.',
      startMockExamBtn: 'Démarrer l’Examen Blanc (30 questions)',
      presetQuick10Title: 'Série rapide (10 questions)',
      presetQuick10Sub: 'Révision express d’environ 3 minutes',
      presetExam25Title: 'Série examen (25 questions)',
      presetExam25Sub: 'Entraînement complet de niveau évaluation',
      presetFull100Title: 'Entraînement complet (100 questions)',
      presetFull100Sub: 'Les 50 Noon/Tanween + 50 Meem Sakinah réunis',
      presetMeem50Title: 'Uniquement Meem Sakinah (50 questions)',
      presetMeem50Sub: 'Izhar (dont و et ف), Idgham, Ikhfa et degrés de ghunna',
      presetNoon50Title: 'Uniquement Noon & Tanween (50 questions)',
      presetNoon50Sub: 'Izhar, Idgham, Mutlaq, Ikhfa, Iqlab et degrés de ghunna',
      presetFull60Title: 'Entraînement complet (60 questions)',
      presetFull60Sub: 'Parcourir l’intégralité des 60 exemples du module',
      resumeBannerTitle: 'Session en cours détectée hors ligne',
      resumeBannerProgress: (answered, total) =>
        `${answered} / ${total} questions déjà complétées — vous pouvez reprendre là où vous vous êtes arrêté.`,
      resumeBtn: 'Reprendre la session',
      changeSessionBtn: 'Changer de format',
      questionLabel: 'Question',
      sessionLabel: 'Session',
      savedTotalLabel: 'Total sauvegardé',
      streakLabel: 'Série',
      bestRecord: (best) => `record ${best}`,
      toReviewLabel: 'À retravailler',
      hideHelper: 'Masquer translittération',
      showHelper: 'Afficher translittération',
      shuffle: 'Nouveau tirage',
      resetProgress: 'Réinitialiser',
      emptyErrorsTitle: 'Aucune erreur à retravailler',
      emptyErrorsBody:
        'Votre liste d’erreurs est vide. Lancez une série par module ou un Examen Blanc Général pour vous tester sur nos 280 extraits coraniques.',
      startMockExamFallback: 'Lancer l’Examen Blanc (30 questions)',
      sessionCompleteKicker: 'Session terminée',
      sessionResult: (score, total) =>
        `Résultat : ${score} / ${total} réponses exactes`,
      reviewMyErrorsBtn: (count) => `Retravailler mes erreurs (${count})`,
      newSeriesBtn: 'Nouvelle série',
      chapterBreakdownTitle: 'Bilan détaillé par chapitre',
      chapterBreakdownSub:
        'Score obtenu dans chaque module évalué durant cette session.',
      pointsToReview: (count) => `Points à revoir de cette session (${count})`,
      clearErrorsTracking: 'Réinitialiser le suivi des erreurs',
      perfectSessionMsg:
        'Parfait ! Vous n’avez commis aucune erreur durant cette session.',
      seeInExplorer: 'Voir dans l’Explorateur',
      exploreChar: (char) => `Explorer ${char}`,
      observePrompt: 'Observez attentivement l’extrait vocalisé ci-dessus.',
      noonGroupLabel: 'Noon Sakinah (نْ) & Tanween (ــًـٍـٌ)',
      meemGroupLabel: 'Meem Sakinah (مْ)',
      selectBothHint:
        'Sélectionnez vos deux réponses (A et B) pour valider.',
      readyToVerifyHint: 'Prêt à vérifier votre réponse.',
      validateBtn: 'Valider ma réponse',
      verdictExact: 'Réponse exacte',
      verdictPartial: 'Réponse partielle — ajoutée aux erreurs à retravailler',
      verdictWrong: 'À retravailler — ajoutée à votre liste de révision',
      feedbackStepAPrefix: 'Réponse A :',
      feedbackStepBPrefix: 'Réponse B :',
      feedbackChapterPrefix: 'Chapitre :',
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
      kicker1: 'Architecture modulaire · 280 questions coraniques',
      kicker2: '4 chapitres complets de Tajwid',
      title: 'Chapitres de Tajwid',
      intro:
        'Consultez les 4 fiches mémo fondamentales et entraînez-vous sur le quiz dédié à chaque chapitre (100 questions pour le Module 01, 60 questions chacun pour les Modules 02, 03 et 04).',
      modulePrefix: 'Module',
      availableStatus: 'Disponible',
      openMemoBtn: 'Ouvrir la Fiche Mémo',
      quizBtn: (count) => `Quiz (${count} questions)`,
      explorerBtn: 'Explorateur',
      mockExamTitle: 'Examen Blanc Général (30 questions · 4 modules)',
      mockExamDesc:
        'Testez l’ensemble de vos acquis sur un tirage aléatoire issu des 280 questions, avec un bilan détaillé par chapitre.',
      mockExamBtn: 'Lancer l’Examen Blanc',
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
      line1: 'Tajwid Clair · Programme complet de révision du Tajwid (280 questions)',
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
      readyForQuizTitle: 'هل أنت مستعد لاختبار إتقانك في هذه الوحدة ؟',
      readyForQuizSubModule: (count) =>
        `${count} مثالاً قرآنياً مضبوطاً بالشكل مع تصحيح وشرح تجويدي فوري.`,
      goToQuizBtn: 'ابدأ اختبار هذه الوحدة',
      lettersLabel: 'الحروف المختصّة',
      notePrefix: 'تنبيه :',
      mockExamKicker: 'تقييم شامل · ٤ وحدات · ٢٨٠ سؤالاً في البنك',
      mockExamTitle: 'الامتحان التجريبي الشامل (٣٠ سؤالاً)',
      mockExamSub:
        'سحب عشوائي متوازن من الوحدات الأربع (النون والميم، القلقلة، المدود، اللام والراء) مع تقرير مفصّل للنتائج حسب كل وحدة.',
      mockExamBtn: 'ابدأ الامتحان الشامل',
    },
    quiz: {
      kickerBank: (count) => `بنك محلّي يضم ${count} مثالاً قرآنياً مشكولاً`,
      kickerOffline: 'يُحفظ التقدّم تلقائياً دون إنترنت',
      title: 'الاختبار التفاعلي',
      intro:
        'اختر وحدةً محدّدة أو ابدأ الامتحان التجريبي الشامل. يُقيّم كل مثال قرآني إتقانك على مرحلتين مع تعليل تجويدي واضح وفوري.',
      scopeMockExam: 'امتحان شامل (٣٠)',
      scopeErrors: (count) => `أخطاء للمراجعة (${count})`,
      setupKicker: 'إعداد جولة التدريب',
      setupChooseLength: 'اختر طول الجلسة المناسبة لك',
      setupModule1Sub:
        'بنك متوازن بدقّة : ٥٠ سؤالاً للنون الساكنة والتنوين + ٥٠ سؤالاً للميم الساكنة (شاملةً الإظهار المطلق والواو والفاء ومراتب الغنّة).',
      setupModuleOtherSub: (count) =>
        `بنك متكامل من ${count} مثالاً قرآنياً موثّقاً ومشكولاً مع شرح تجويدي وافٍ لكل إجابة.`,
      setupMockExamTitle: 'الامتحان التجريبي الشامل — ٣٠ سؤالاً عشوائياً',
      setupMockExamDesc:
        'تُختار ٣٠ مسألة قرآنية متنوّعة من جميع الوحدات الأربع (٢٨٠ سؤالاً إجمالاً) مع عرض تفصيلي لنتائجك في كل باب عند الانتهاء.',
      startMockExamBtn: 'بدء الامتحان الشامل (٣٠ سؤالاً)',
      presetQuick10Title: 'جولة سريعة (١٠ أسئلة)',
      presetQuick10Sub: 'مراجعة مركّزة خلال ٣ دقائق تقريباً',
      presetExam25Title: 'جولة امتحان (٢٥ سؤالاً)',
      presetExam25Sub: 'تدريب متكامل بمستوى التقييم الفعلي',
      presetFull100Title: 'تدريب شامل كامل (١٠٠ سؤال)',
      presetFull100Sub: 'جميع أسئلة النون والتنوين (٥٠) والميم الساكنة (٥٠)',
      presetMeem50Title: 'الميم الساكنة فقط (٥٠ سؤالاً)',
      presetMeem50Sub: 'الإظهار (مع الواو والفاء) والإدغام والإخفاء ومراتب الغنّة',
      presetNoon50Title: 'النون والتنوين فقط (٥٠ سؤالاً)',
      presetNoon50Sub: 'الإظهار والإدغام والمطلق والإخفاء والإقلاب ومراتب الغنّة',
      presetFull60Title: 'تدريب شامل كامل (٦٠ سؤالاً)',
      presetFull60Sub: 'تغطية جميع الأمثلة القرآنية الستّين في هذه الوحدة',
      resumeBannerTitle: 'توجد جلسة غير مكتملة محفوظة محلياً',
      resumeBannerProgress: (answered, total) =>
        `أجبت عن ${answered} من أصل ${total} سؤالاً — يمكنك المتابعة من حيث توقفت.`,
      resumeBtn: 'استئناف الجلسة',
      changeSessionBtn: 'تغيير نوع الجلسة',
      questionLabel: 'السؤال',
      sessionLabel: 'الجلسة',
      savedTotalLabel: 'المجموع المحفوظ',
      streakLabel: 'السلسلة',
      bestRecord: (best) => `أفضل رقم ${best}`,
      toReviewLabel: 'للمراجعة',
      hideHelper: 'إخفاء موضع السورة',
      showHelper: 'إظهار موضع السورة',
      shuffle: 'سحب جديد',
      resetProgress: 'إعادة الضبط',
      emptyErrorsTitle: 'لا توجد أخطاء للمراجعة',
      emptyErrorsBody:
        'قائمة الأخطاء فارغة تماماً. ابدأ جولة في أي وحدة أو خُض الامتحان التجريبي الشامل للتدرّب على الأمثلة القرآنية الـ ٢٨٠.',
      startMockExamFallback: 'بدء الامتحان الشامل (٣٠ سؤالاً)',
      sessionCompleteKicker: 'انتهت الجولة',
      sessionResult: (score, total) =>
        `النتيجة : ${score} من ${total} إجابات صحيحة بالكامل`,
      reviewMyErrorsBtn: (count) => `مراجعة أخطائي (${count})`,
      newSeriesBtn: 'جولة جديدة',
      chapterBreakdownTitle: 'نتائج الأداء حسب كل وحدة',
      chapterBreakdownSub: 'تفصيل الدرجات التي حقّقتها في كل باب خلال هذه الجولة.',
      pointsToReview: (count) => `أمثلة تحتاج إلى مراجعة في هذه الجولة (${count})`,
      clearErrorsTracking: 'مسح قائمة الأخطاء المحفوظة',
      perfectSessionMsg: 'أحسنت ! لم ترتكب أي خطأ خلال هذه الجولة.',
      seeInExplorer: 'عرض في مستكشف الحروف',
      exploreChar: (char) => `استكشاف حرف ${char}`,
      observePrompt: 'تأمّل المثال القرآني المضبوط بالشكل أعلاه بدقّة.',
      noonGroupLabel: 'أحكام النون الساكنة (نْ) والتنوين (ــًـٍـٌ)',
      meemGroupLabel: 'أحكام الميم الساكنة (مْ)',
      selectBothHint: 'اختر الإجابة الأولى (أولاً) والثانية (ثانياً) للتحقّق.',
      readyToVerifyHint: 'جاهز للتحقّق من إجابتك.',
      validateBtn: 'تحقّق من الإجابة',
      verdictExact: 'إجابة صحيحة تماماً',
      verdictPartial: 'إجابة جزئية — أُضيفت إلى قائمة المراجعة',
      verdictWrong: 'تحتاج إلى مراجعة — أُضيفت إلى قائمة أخطائك',
      feedbackStepAPrefix: 'أولاً :',
      feedbackStepBPrefix: 'ثانياً :',
      feedbackChapterPrefix: 'الوحدة :',
      notePrefix: 'فائدة :',
      seeSummaryBtn: 'عرض التقرير النهائي',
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
      kicker1: 'بنية تعليمية متدرّجة · ٢٨٠ سؤالاً قرآنياً',
      kicker2: '٤ وحدات أساسية في علم التجويد',
      title: 'وحدات التجويد',
      intro:
        'تصفّح البطاقات التلخيصية الأربع الكاملة وتدرّب على الاختبار المخصّص لكل وحدة (١٠٠ سؤال للوحدة الأولى، و٦٠ سؤالاً لكل من الوحدات الثانية والثالثة والرابعة).',
      modulePrefix: 'الوحدة',
      availableStatus: 'متاحة الآن',
      openMemoBtn: 'فتح البطاقة التلخيصية',
      quizBtn: (count) => `الاختبار (${count} سؤالاً)`,
      explorerBtn: 'مستكشف الحروف',
      mockExamTitle: 'الامتحان التجريبي الشامل (٣٠ سؤالاً · ٤ وحدات)',
      mockExamDesc:
        'اختبر إتقانك الشامل عبر سحب عشوائي من جميع الأسئلة الـ ٢٨٠ مع تقرير تفصيلي للنتائج حسب كل وحدة.',
      mockExamBtn: 'ابدأ الامتحان الشامل',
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
      line1: 'تجويد واضح · برنامج تفاعلي متكامل لتعلّم ومراجعة التجويد (٢٨٠ سؤالاً)',
      line2:
        'برواية حفص عن عاصم · يعمل ١٠٠٪ دون إنترنت (الخطوط العربية والتقدّم محفوظة محلياً)',
    },
  },
};
