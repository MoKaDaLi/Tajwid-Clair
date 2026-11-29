import {
  ExtendedRuleColor,
  ExtraModuleMemo,
  GhunnaRank,
  LocalizedText,
  QuizRuleId,
  RuleFamily,
  RuleTheme,
  TajwidModule,
} from '../types/tajwid';

export const RULE_THEMES: Record<ExtendedRuleColor, RuleTheme> = {
  izhar: {
    id: 'izhar',
    label: { fr: 'Izhar', ar: 'الإظهار' },
    labelAr: 'الإظهار',
    shortSubtitle: {
      fr: 'Éclaircissement · Prononciation claire',
      ar: 'البيان · إخراج الحرف بوضوح',
    },
    text: 'text-emerald-800 dark:text-emerald-300',
    textStrong: 'text-emerald-950 dark:text-emerald-200',
    bgSoft: 'bg-emerald-50/70 dark:bg-emerald-950/45',
    bgSubtle: 'bg-emerald-50/40 dark:bg-emerald-950/25',
    hoverBg: 'hover:bg-emerald-50/60 dark:hover:bg-emerald-950/40',
    border: 'border-emerald-200 dark:border-emerald-800/70',
    borderTop: 'border-t-emerald-700 dark:border-t-emerald-400',
    swatch: 'bg-emerald-700 dark:bg-emerald-400',
    activeRing: 'ring-emerald-700 dark:ring-emerald-400',
  },
  idgham: {
    id: 'idgham',
    label: { fr: 'Idgham', ar: 'الإدغام' },
    labelAr: 'الإدغام',
    shortSubtitle: {
      fr: 'Fusion · Assimilation',
      ar: 'الدمج · إدخال حرف في حرف',
    },
    text: 'text-blue-800 dark:text-blue-300',
    textStrong: 'text-blue-950 dark:text-blue-200',
    bgSoft: 'bg-blue-50/70 dark:bg-blue-950/45',
    bgSubtle: 'bg-blue-50/40 dark:bg-blue-950/25',
    hoverBg: 'hover:bg-blue-50/60 dark:hover:bg-blue-950/40',
    border: 'border-blue-200 dark:border-blue-800/70',
    borderTop: 'border-t-blue-700 dark:border-t-blue-400',
    swatch: 'bg-blue-700 dark:bg-blue-400',
    activeRing: 'ring-blue-700 dark:ring-blue-400',
  },
  ikhfa: {
    id: 'ikhfa',
    label: { fr: 'Ikhfa', ar: 'الإخفاء' },
    labelAr: 'الإخفاء',
    shortSubtitle: {
      fr: 'Dissimulation · Voile nasal',
      ar: 'الستر · حال بين الإظهار والإدغام',
    },
    text: 'text-amber-800 dark:text-amber-300',
    textStrong: 'text-amber-950 dark:text-amber-200',
    bgSoft: 'bg-amber-50/70 dark:bg-amber-950/40',
    bgSubtle: 'bg-amber-50/40 dark:bg-amber-950/25',
    hoverBg: 'hover:bg-amber-50/60 dark:hover:bg-amber-950/40',
    border: 'border-amber-200 dark:border-amber-800/70',
    borderTop: 'border-t-amber-600 dark:border-t-amber-400',
    swatch: 'bg-amber-600 dark:bg-amber-400',
    activeRing: 'ring-amber-600 dark:ring-amber-400',
  },
  iqlab: {
    id: 'iqlab',
    label: { fr: 'Iqlab', ar: 'الإقلاب' },
    labelAr: 'الإقلاب',
    shortSubtitle: {
      fr: 'Transformation · En Mim léger',
      ar: 'القلب · تحويل النون ميماً مخفاة',
    },
    text: 'text-purple-800 dark:text-purple-300',
    textStrong: 'text-purple-950 dark:text-purple-200',
    bgSoft: 'bg-purple-50/70 dark:bg-purple-950/45',
    bgSubtle: 'bg-purple-50/40 dark:bg-purple-950/25',
    hoverBg: 'hover:bg-purple-50/60 dark:hover:bg-purple-950/40',
    border: 'border-purple-200 dark:border-purple-800/70',
    borderTop: 'border-t-purple-700 dark:border-t-purple-400',
    swatch: 'bg-purple-700 dark:bg-purple-400',
    activeRing: 'ring-purple-700 dark:ring-purple-400',
  },
  qalqalah: {
    id: 'qalqalah',
    label: { fr: 'Qalqalah', ar: 'القلقلة' },
    labelAr: 'القلقلة',
    shortSubtitle: {
      fr: 'Rebond acoustique',
      ar: 'اضطراب الصوت عند النطق بالحرف الساكن',
    },
    text: 'text-rose-800 dark:text-rose-300',
    textStrong: 'text-rose-950 dark:text-rose-200',
    bgSoft: 'bg-rose-50/70 dark:bg-rose-950/40',
    bgSubtle: 'bg-rose-50/40 dark:bg-rose-950/25',
    hoverBg: 'hover:bg-rose-50/60 dark:hover:bg-rose-950/40',
    border: 'border-rose-200 dark:border-rose-800/70',
    borderTop: 'border-t-rose-700 dark:border-t-rose-400',
    swatch: 'bg-rose-700 dark:bg-rose-400',
    activeRing: 'ring-rose-700 dark:ring-rose-400',
  },
  madd: {
    id: 'madd',
    label: { fr: 'Madd', ar: 'المد' },
    labelAr: 'المد',
    shortSubtitle: {
      fr: 'Prolongation vocalique',
      ar: 'إطالة الصوت بحرف من حروف المد',
    },
    text: 'text-cyan-800 dark:text-cyan-300',
    textStrong: 'text-cyan-950 dark:text-cyan-200',
    bgSoft: 'bg-cyan-50/70 dark:bg-cyan-950/40',
    bgSubtle: 'bg-cyan-50/40 dark:bg-cyan-950/25',
    hoverBg: 'hover:bg-cyan-50/60 dark:hover:bg-cyan-950/40',
    border: 'border-cyan-200 dark:border-cyan-800/70',
    borderTop: 'border-t-cyan-700 dark:border-t-cyan-400',
    swatch: 'bg-cyan-700 dark:bg-cyan-400',
    activeRing: 'ring-cyan-700 dark:ring-cyan-400',
  },
  tafkhim: {
    id: 'tafkhim',
    label: { fr: 'Tafkhim', ar: 'التفخيم' },
    labelAr: 'التفخيم',
    shortSubtitle: {
      fr: 'Emphase · Plénitude',
      ar: 'تسمين الحرف وامتلاء الفم بصداه',
    },
    text: 'text-orange-800 dark:text-orange-300',
    textStrong: 'text-orange-950 dark:text-orange-200',
    bgSoft: 'bg-orange-50/70 dark:bg-orange-950/40',
    bgSubtle: 'bg-orange-50/40 dark:bg-orange-950/25',
    hoverBg: 'hover:bg-orange-50/60 dark:hover:bg-orange-950/40',
    border: 'border-orange-200 dark:border-orange-800/70',
    borderTop: 'border-t-orange-700 dark:border-t-orange-400',
    swatch: 'bg-orange-700 dark:bg-orange-400',
    activeRing: 'ring-orange-700 dark:ring-orange-400',
  },
  tarqiq: {
    id: 'tarqiq',
    label: { fr: 'Tarqiq', ar: 'الترقيق' },
    labelAr: 'الترقيق',
    shortSubtitle: {
      fr: 'Finesse · Légèreté',
      ar: 'تنحيف الحرف فلا يمتلئ الفم بصداه',
    },
    text: 'text-teal-800 dark:text-teal-300',
    textStrong: 'text-teal-950 dark:text-teal-200',
    bgSoft: 'bg-teal-50/70 dark:bg-teal-950/40',
    bgSubtle: 'bg-teal-50/40 dark:bg-teal-950/25',
    hoverBg: 'hover:bg-teal-50/60 dark:hover:bg-teal-950/40',
    border: 'border-teal-200 dark:border-teal-800/70',
    borderTop: 'border-t-teal-700 dark:border-t-teal-400',
    swatch: 'bg-teal-700 dark:bg-teal-400',
    activeRing: 'ring-teal-700 dark:ring-teal-400',
  },
};

export interface QuizRuleOption {
  id: QuizRuleId;
  label: LocalizedText;
  arabicLabel: string;
  context: 'noon' | 'meem';
  family: RuleFamily;
  shortHint: LocalizedText;
}

export const QUIZ_RULE_OPTIONS: QuizRuleOption[] = [
  {
    id: 'noon_izhar',
    label: { fr: 'Al-Izhar', ar: 'الإظهار الحلقي' },
    arabicLabel: 'الإظهار الحلقي',
    context: 'noon',
    family: 'izhar',
    shortHint: { fr: '6 lettres de la gorge', ar: '٦ أحرف حلقية' },
  },
  {
    id: 'noon_idgham',
    label: { fr: 'Al-Idgham', ar: 'الإدغام' },
    arabicLabel: 'الإدغام',
    context: 'noon',
    family: 'idgham',
    shortHint: { fr: 'Lettres de يَرْمَلُون', ar: 'أحرف يَرْمَلُون' },
  },
  {
    id: 'noon_ikhfa',
    label: { fr: 'Al-Ikhfa', ar: 'الإخفاء الحقيقي' },
    arabicLabel: 'الإخفاء الحقيقي',
    context: 'noon',
    family: 'ikhfa',
    shortHint: { fr: '15 lettres restantes', ar: '١٥ حرفاً متبقياً' },
  },
  {
    id: 'noon_iqlab',
    label: { fr: 'Al-Iqlab', ar: 'الإقلاب' },
    arabicLabel: 'الإقلاب',
    context: 'noon',
    family: 'iqlab',
    shortHint: { fr: 'Devant ب (Ba)', ar: 'عند حرف الباء (ب)' },
  },
  {
    id: 'noon_izhar_mutlaq',
    label: { fr: 'Al-Izhar Mutlaq', ar: 'الإظهار المطلق' },
    arabicLabel: 'الإظهار المطلق',
    context: 'noon',
    family: 'izhar',
    shortHint: { fr: 'Exception dans un même mot', ar: 'استثناء في كلمة واحدة' },
  },
  {
    id: 'meem_izhar_shafawi',
    label: { fr: 'Al-Izhar Ash-Shafawi', ar: 'الإظهار الشفوي' },
    arabicLabel: 'الإظهار الشفوي',
    context: 'meem',
    family: 'izhar',
    shortHint: { fr: '26 lettres (sauf م et ب)', ar: '٢٦ حرفاً عدا الميم والباء' },
  },
  {
    id: 'meem_idgham_shafawi',
    label: { fr: 'Al-Idgham Ash-Shafawi', ar: 'الإدغام الشفوي' },
    arabicLabel: 'الإدغام الشفوي',
    context: 'meem',
    family: 'idgham',
    shortHint: { fr: 'Devant م (Mim)', ar: 'عند حرف الميم (م)' },
  },
  {
    id: 'meem_ikhfa_shafawi',
    label: { fr: 'Al-Ikhfa Ash-Shafawi', ar: 'الإخفاء الشفوي' },
    arabicLabel: 'الإخفاء الشفوي',
    context: 'meem',
    family: 'ikhfa',
    shortHint: { fr: 'Devant ب (Ba)', ar: 'عند حرف الباء (ب)' },
  },
];

export const GHUNNA_RANKS: GhunnaRank[] = [
  {
    rank: '01',
    arabicTitle: 'أكمل ما تكون',
    titleFr: '1. La plus complète (Akmal mâ takûn)',
    color: 'idgham',
    durationLabel: {
      fr: 'Degré maximal · 2 temps pleins',
      ar: 'أطول وأقوى زمن للغنّة',
    },
    condition: {
      fr: 'Noon et Mim avec shaddah (نّ، مّ) et Idgham complet avec ghunna (ي ن م و / مْ + م)',
      ar: 'في النون والميم المشدّدتين (نّ، مّ) وفي الإدغام الكامل بغنّة (نْ + ن/م، مْ + م)',
    },
    details: {
      fr: 'La résonance nasale atteint son intensité maximale lorsque la lettre nasale est géminée ou complètement assimilée.',
      ar: 'تبلغ الغنّة ذروتها في الكمال والوضوح عند تشديد النون أو الميم أو إدغامهما إدغاماً كاملاً بغنّة.',
    },
    examples: [
      {
        arabic: 'إِنَّ · ثُمَّ',
        transliteration: 'inna · thumma',
        note: { fr: 'Noon / Mim avec shaddah', ar: 'نون وميم مشدّدتان' },
      },
      {
        arabic: 'مِن مَّسَدٍ · لَهُم مَّغْفِرَةٌ',
        transliteration: 'mim-masadin · lahum-maghfiratun',
        note: { fr: 'Idgham complet avec ghunna', ar: 'إدغام كامل بغنّة' },
      },
    ],
  },
  {
    rank: '02',
    arabicTitle: 'كاملة',
    titleFr: '2. Complète (Kâmilah)',
    color: 'ikhfa',
    durationLabel: {
      fr: '2 temps · Voile nasal',
      ar: 'مرتبة كاملة واضحة (حركتان)',
    },
    condition: {
      fr: 'Al-Ikhfa (Haqiqi & Shafawi), Al-Iqlab et Idgham incomplet (نْ + و / ي)',
      ar: 'في الإخفاء الحقيقي والشفوي، والإقلاب، والإدغام الناقص (نْ + ي/و)',
    },
    details: {
      fr: 'La ghunna reste pleine sur 2 temps, légèrement moins appuyée que sur une shaddah complète car le son demeure voilé ou transitoire.',
      ar: 'تبقى الغنّة ظاهرة ومشبعة بمقدار حركتين، وهي أقل بقليل من مرتبة المشدّد لأن الحرف مخفى أو مدغم إدغاماً ناقصاً.',
    },
    examples: [
      {
        arabic: 'مِن تَحْتِهَا · تَرْمِيهِم بِحِجَارَةٍ',
        transliteration: 'min tahtihâ · tarmîhim-bihijâratin',
        note: { fr: 'Ikhfa Haqiqi & Shafawi', ar: 'إخفاء حقيقي وشفوي' },
      },
      {
        arabic: 'مِن بَعْدِ · فَمَن يَعْمَلْ',
        transliteration: 'mim-ba‘di · faman ya‘mal',
        note: { fr: 'Iqlab & Idgham naqis', ar: 'إقلاب وإدغام ناقص' },
      },
    ],
  },
  {
    rank: '03',
    arabicTitle: 'ناقصة',
    titleFr: '3. Incomplète (Nâqisah)',
    color: 'izhar',
    durationLabel: {
      fr: 'Sans prolongation · Son naturel bref',
      ar: 'أصل الغنّة فقط دون تطويل',
    },
    condition: {
      fr: 'Noon Sakinah et Meem Sakinah prononcés clairement (Al-Izhar Al-Halqi, Al-Izhar Ash-Shafawi, Al-Izhar Mutlaq)',
      ar: 'في النون الساكنة والميم الساكنة المُظهرتين (الإظهار الحلقي، الشفوي، والمطلق)',
    },
    details: {
      fr: 'On conserve uniquement l’essence nasale naturelle du نْ ou du مْ sans jamais l’allonger ni marquer de pause.',
      ar: 'يُكتفى فيها بأصل الغنّة الفطرية الملازمة لجسم النون والميم الساكنتين، من غير أي تطويل أو سكت.',
    },
    examples: [
      {
        arabic: 'مِنْ خَوْفٍ · أَنْعَمْتَ',
        transliteration: 'min khawfin · an‘amta',
        note: { fr: 'Al-Izhar Al-Halqi', ar: 'إظهار حلقي' },
      },
      {
        arabic: 'عَلَيْهِمْ وَلَا · الدُّنْيَا',
        transliteration: '‘alayhim wa lâ · ad-dunyâ',
        note: { fr: 'Izhar Shafawi & Mutlaq', ar: 'إظهار شفوي ومطلق' },
      },
    ],
  },
  {
    rank: '04',
    arabicTitle: 'أنقص ما تكون',
    titleFr: '4. La moins complète (Anqas mâ takûn)',
    color: 'iqlab',
    durationLabel: {
      fr: 'Degré minimal · Consonne voyellée',
      ar: 'أدنى مراتب الغنّة (حرف متحرّك)',
    },
    condition: {
      fr: 'Noon et Mim portant une voyelle courte (نَ نِ نُ · مَ مِ مُ)',
      ar: 'في النون والميم المتحرّكتين المخفّفتين (نَ نِ نُ · مَ مِ مُ)',
    },
    details: {
      fr: 'La ghunna demeure inhérente à la nature même du Noon et du Mim, mais elle est réduite à sa plus infime présence car la voyelle enchaîne aussitôt.',
      ar: 'تبقى الغنّة صفة لازمة لا تنفك عن النون والميم، لكنها تكون في أضعف وأقصر صورها لسرعة الانتقال إلى الحركة.',
    },
    examples: [
      {
        arabic: 'نَعْبُدُ · مَالِكِ',
        transliteration: 'na‘budu · mâliki',
        note: { fr: 'Noon et Mim voyellés', ar: 'نون وميم متحرّكتان' },
      },
    ],
  },
];

export const TAJWID_MODULES: TajwidModule[] = [
  {
    id: 'noon-meem-sakinah',
    number: '01',
    title: {
      fr: 'Noon Sakinah, Tanween & Meem Sakinah',
      ar: 'أحكام النون الساكنة والتنوين والميم الساكنة',
    },
    arabicTitle: 'أحكام النون الساكنة والتنوين والميم الساكنة',
    subtitle: {
      fr: 'Les fondations de la nasalisation, des 4 degrés de ghunna et de la prononciation claire',
      ar: 'أساسيات الإظهار والإدغام والإخفاء والإقلاب ومراتب الغنّة الأربعة',
    },
    status: 'available',
    summary: {
      fr: 'Maîtrisez les quatre familles de règles du Noon Sakinah (نْ) et du Tanween (ــًـٍـٌ) en miroir direct avec les trois règles labiales du Meem Sakinah (مْ).',
      ar: 'أتقن أحكام النون الساكنة والتنوين الأربعة مقارَنةً بأحكام الميم الساكنة الشفوية الثلاثة، مع جدول مقارن ومراتب الغنّة.',
    },
    topics: [
      {
        fr: 'Al-Izhar & Al-Izhar Ash-Shafawi (vigilance و et ف)',
        ar: 'الإظهار الحلقي والإظهار الشفوي (مع تنبيه الواو والفاء)',
      },
      {
        fr: 'Al-Idgham (avec et sans ghunna) & Al-Izhar Mutlaq',
        ar: 'الإدغام بغنّة وبغير غنّة واستثناء الإظهار المطلق',
      },
      {
        fr: 'Al-Ikhfa, Al-Ikhfa Ash-Shafawi & Al-Iqlab',
        ar: 'الإخفاء الحقيقي والشفوي وحكم الإقلاب عند الباء',
      },
      {
        fr: 'Les 4 degrés de complétude de la Ghunna',
        ar: 'مراتب الغنّة الأربعة (أكمل ما تكون إلى أنقص ما تكون)',
      },
    ],
    questionCount: 25,
  },
  {
    id: 'qalqalah',
    number: '02',
    title: {
      fr: 'Al-Qalqalah (Le rebond)',
      ar: 'أحكام القلقلة',
    },
    arabicTitle: 'أحكام القلقلة',
    subtitle: {
      fr: 'Les cinq lettres de rebond acoustique (قُطْبُ جَدٍّ)',
      ar: 'الحروف الخمسة المجموعة في عبارة « قُطْبُ جَدٍّ » ومراتبها',
    },
    status: 'available',
    summary: {
      fr: 'Distinguer la Qalqalah mineure en milieu de mot ou de lecture continue de la Qalqalah majeure à l’arrêt, avec ou sans shaddah.',
      ar: 'التمييز الدقيق بين القلقلة الصغرى وسط الكلمة أو عند الوصل، والقلقلة الكبرى عند الوقف على الساكن المخفّف أو المشدّد.',
    },
    topics: [
      { fr: 'Les 5 lettres : ق ط ب ج د', ar: 'حروف القلقلة الخمسة : ق ط ب ج د' },
      { fr: 'Qalqalah Sughra (mineure)', ar: 'القلقلة الصغرى (في درج الكلام)' },
      { fr: 'Qalqalah Kubra (majeure)', ar: 'القلقلة الكبرى (عند الوقف على الساكن)' },
      { fr: 'Qalqalah Akbar (à l’arrêt sur shaddah)', ar: 'القلقلة الأكبر (عند الوقف على المشدّد)' },
    ],
  },
  {
    id: 'madd',
    number: '03',
    title: {
      fr: 'Al-Madd (Les prolongations)',
      ar: 'أحكام المدود',
    },
    arabicTitle: 'أحكام المدود',
    subtitle: {
      fr: 'Prolongation naturelle et prolongations dérivées (2, 4, 5 ou 6 temps)',
      ar: 'المد الطبيعي والمد الفرعي بسبب الهمز أو السكون (٢، ٤، ٥، ٦ حركات)',
    },
    status: 'available',
    summary: {
      fr: 'Apprendre à mesurer avec précision le Madd Tabi‘i (2 temps) ainsi que les prolongations causées par une Hamza ou un Sukun selon Hafs.',
      ar: 'ضبط مقادير المد الطبيعي (حركتان) والمدود الفرعية المتّصلة والمنفصلة والعارضة واللازمة في رواية حفص عن عاصم.',
    },
    topics: [
      { fr: 'Madd Tabi‘i (naturel · 2 temps)', ar: 'المد الطبيعي الأصلي (حركتان)' },
      { fr: 'Madd Muttasil & Munfasil (4–5 temps)', ar: 'المد الواجب المتّصل والجائز المنفصل (٤–٥ حركات)' },
      { fr: 'Madd ‘Arid lis-Sukun (2, 4 ou 6 temps)', ar: 'المد العارض للسكون (٢ أو ٤ أو ٦ حركات)' },
      { fr: 'Madd Lazim (obligatoire · 6 temps)', ar: 'المد اللازم الكلمي والحرفي (٦ حركات)' },
    ],
  },
  {
    id: 'lam-sakinah',
    number: '04',
    title: {
      fr: 'Al-Lam Sakinah & Règles du Ra',
      ar: 'أحكام اللام الساكنة والراء',
    },
    arabicTitle: 'أحكام اللام الساكنة والراء',
    subtitle: {
      fr: 'Lam solaire, Lam lunaire, Lam du nom d’Allah, emphase (Tafkhim) et finesse (Tarqiq) du Ra',
      ar: 'اللام الشمسية والقمرية ولام لفظ الجلالة وتفخيم الراء وترقيقها',
    },
    status: 'available',
    summary: {
      fr: 'Identifier l’assimilation de l’article défini (ال), la prononciation du nom d’Allah et les cas où la lettre Ra (ر) se lit emphatique ou fine.',
      ar: 'معرفة إظهار وإدغام لام التعريف (ال)، وأحكام لام لفظ الجلالة، وحالات تفخيم الراء وترقيقها وجواز الوجهين.',
    },
    topics: [
      {
        fr: 'Al-Lam Al-Qamariyyah (lunaire · 14 lettres)',
        ar: 'اللام القمرية المُظهرة (ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ)',
      },
      {
        fr: 'Al-Lam Ash-Shamsiyyah (solaire · 14 lettres)',
        ar: 'اللام الشمسية المُدغمة (١٤ حرفاً)',
      },
      {
        fr: 'Lam du nom d’Allah (لفظ الجلالة)',
        ar: 'تفخيم وترقيق لام لفظ الجلالة (الله)',
      },
      {
        fr: 'Tafkhim et Tarqiq du Ra (ر)',
        ar: 'حالات تفخيم الراء وترقيقها',
      },
    ],
  },
];

export const EXTRA_MODULES_MEMO: Record<
  Exclude<TajwidModule['id'], 'noon-meem-sakinah'>,
  ExtraModuleMemo
> = {
  qalqalah: {
    moduleId: 'qalqalah',
    heading: {
      fr: 'Fiche Mémo · Al-Qalqalah (قُطْبُ جَدٍّ)',
      ar: 'البطاقة التلخيصية · أحكام القلقلة (قُطْبُ جَدٍّ)',
    },
    intro: {
      fr: 'La Qalqalah est une légère vibration (rebond) produite lors de la prononciation d’une des 5 lettres ق ط ب ج د lorsqu’elle porte un Sukun, afin d’éviter que le son ne reste bloqué. Elle ne doit jamais ressembler à une voyelle (fatha, kasra ou damma).',
      ar: 'القلقلة هي اضطراب المخرج عند النطق بأحد حروف « قُطْبُ جَدٍّ » ساكناً حتى يُسمع له نبرة قوية واضحة، من غير أن يشوبها صوت حركة (فتحة أو كسرة أو ضمة).',
    },
    sections: [
      {
        id: 'qalqalah-letters',
        index: '01',
        color: 'qalqalah',
        title: {
          fr: 'Les 5 lettres de Qalqalah',
          ar: 'حروف القلقلة الخمسة',
        },
        arabicTitle: 'قُطْبُ جَدٍّ',
        measureLabel: {
          fr: 'Condition : lettre portant un Sukun (originel ou à l’arrêt)',
          ar: 'الشرط : سكون الحرف سكوناً أصلياً أو عارضاً للوقف',
        },
        description: {
          fr: 'Ces cinq consonnes occlusives ferment totalement le passage de l’air et du son ; le rebond libère proprement la consonne sans ajout de voyelle.',
          ar: 'تتّصف هذه الحروف الخمسة بالشدّة والجهر، فينحبس معها الصوت والنفس عند السكون، فتأتي القلقلة لفكّ الانحباس بوضوح وصفاء.',
        },
        letters: ['ق', 'ط', 'ب', 'ج', 'د'],
        examples: [
          {
            arabic: 'يَقْطَعُونَ · يُطْعِمُونَ',
            transliteration: 'yaqta‘ûna · yut‘imûna',
            translation: {
              fr: 'ils coupent · ils nourrissent',
              ar: 'سكون أصلي على القاف والطاء',
            },
            surahRef: { fr: 'Exemples coraniques', ar: 'أمثلة قرآنية' },
          },
          {
            arabic: 'ابْتِغَاءَ · يَجْعَلْ · يَدْخُلُونَ',
            transliteration: 'ibtighâ’a · yaj‘al · yadkhulûna',
            translation: {
              fr: 'recherche · Il place · ils entrent',
              ar: 'سكون أصلي على الباء والجيم والدال',
            },
            surahRef: { fr: 'Exemples coraniques', ar: 'أمثلة قرآنية' },
          },
        ],
      },
      {
        id: 'qalqalah-sughra',
        index: '02',
        color: 'tarqiq',
        title: {
          fr: 'Qalqalah Sughra (Mineure)',
          ar: 'القلقلة الصغرى',
        },
        arabicTitle: 'القلقلة الصغرى',
        measureLabel: {
          fr: 'Intensité légère · En cours de lecture',
          ar: 'نبرة خفيفة · وسط الكلمة أو عند الوصل',
        },
        description: {
          fr: 'Elle s’applique lorsque la lettre de Qalqalah sakinah se situe au milieu d’un mot, ou à la fin d’un mot sans s’arrêter (en liaison).',
          ar: 'تقع إذا جاء حرف القلقلة ساكناً في وسط الكلمة، أو في آخر الكلمة عند وصلها بما بعدها دون وقف.',
        },
        examples: [
          {
            arabic: 'لَمْ يَلِدْ وَلَمْ يُولَدْ',
            transliteration: 'lam yalid wa lam yûlad',
            translation: {
              fr: 'Il n’a pas engendré (د en liaison)',
              ar: 'الدال في « يَلِدْ » عند الوصل قلقلة صغرى',
            },
            surahRef: { fr: 'Al-Ikhlas 112:3', ar: 'سورة الإخلاص (١١٢: ٣)' },
          },
          {
            arabic: 'خَلَقْنَا · أَجْرٌ',
            transliteration: 'khalaqnâ · ajrun',
            translation: {
              fr: 'Nous avons créé · une récompense',
              ar: 'القاف والجيم وسط الكلمة',
            },
            surahRef: { fr: 'Al-Anbiya / Fussilat', ar: 'أمثلة وسط الكلمة' },
          },
        ],
      },
      {
        id: 'qalqalah-kubra',
        index: '03',
        color: 'tafkhim',
        title: {
          fr: 'Qalqalah Kubra (Majeure)',
          ar: 'القلقلة الكبرى',
        },
        arabicTitle: 'القلقلة الكبرى',
        measureLabel: {
          fr: 'Intensité nette · À l’arrêt (sans shaddah)',
          ar: 'نبرة قوية واضحة · عند الوقف على غير المشدّد',
        },
        description: {
          fr: 'Elle se produit lorsque l’on s’arrête sur une lettre de Qalqalah en fin de mot (non doublée). Le rebond est plus ample et plus distinct qu’en milieu de mot.',
          ar: 'تقع عند الوقف على حرف قلقلة في آخر الكلمة غير مشدّد، فيكون الاضطراب فيها أظهر وأوضح من الصغرى.',
        },
        examples: [
          {
            arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ ← أَحَدْ',
            transliteration: 'qul huwa-llâhu ahad',
            translation: {
              fr: 'Dis : Il est Allah, Unique (arrêt sur د)',
              ar: 'الوقف على الدال المخفّفة',
            },
            surahRef: { fr: 'Al-Ikhlas 112:1', ar: 'سورة الإخلاص (١١٢: ١)' },
          },
          {
            arabic: 'مِن شَرِّ مَا خَلَقَ ← خَلَقْ',
            transliteration: 'min sharri mâ khalaq',
            translation: {
              fr: 'contre le mal de ce qu’Il a créé (arrêt sur ق)',
              ar: 'الوقف على القاف المخفّفة',
            },
            surahRef: { fr: 'Al-Falaq 113:2', ar: 'سورة الفلق (١١٣: ٢)' },
          },
        ],
      },
      {
        id: 'qalqalah-akbar',
        index: '04',
        color: 'iqlab',
        title: {
          fr: 'Qalqalah Akbar (Maximale sur Shaddah)',
          ar: 'القلقلة الأكبر (عند الوقف على المشدّد)',
        },
        arabicTitle: 'القلقلة الأكبر',
        measureLabel: {
          fr: 'Intensité maximale · À l’arrêt sur lettre avec shaddah',
          ar: 'أعلى مراتب القلقلة · عند الوقف على الحرف المشدّد',
        },
        description: {
          fr: 'Lorsque l’on s’arrête sur une lettre de Qalqalah portant une shaddah, on marque d’abord l’appui de la gémination puis on libère une Qalqalah franche sur la seconde consonne.',
          ar: 'تقع عند الوقف على حرف قلقلة مشدّد؛ حيث يُشدّد الحرف أوّلاً بإمساك المخرج لحظة ثم يُقلقل الحرف الثاني بوضوح تام.',
        },
        examples: [
          {
            arabic: 'وَتَبَّ ← وَتَبّْ',
            transliteration: 'wa tabb',
            translation: {
              fr: 'et qu’il périsse (arrêt sur بّ)',
              ar: 'الوقف على الباء المشدّدة',
            },
            surahRef: { fr: 'Al-Masad 111:1', ar: 'سورة المسد (١١١: ١)' },
          },
          {
            arabic: 'بِالْحَقِّ ← بِالْحَقّْ',
            transliteration: 'bil-haqq',
            translation: {
              fr: 'par la vérité (arrêt sur قّ)',
              ar: 'الوقف على القاف المشدّدة',
            },
            surahRef: { fr: 'Al-‘Asr 103:3', ar: 'سورة العصر (١٠٣: ٣)' },
          },
        ],
        note: {
          fr: 'Ne relâchez jamais la première lettre de la shaddah : seul le deuxième élément du doublage reçoit la Qalqalah.',
          ar: 'يُراعى عدم قلقلة الحرف الأول من المشدّد، بل تقع القلقلة على الحرف الثاني بعد بيان التشديد.',
        },
      },
    ],
  },
  madd: {
    moduleId: 'madd',
    heading: {
      fr: 'Fiche Mémo · Al-Madd (Les prolongations)',
      ar: 'البطاقة التلخيصية · أحكام المدود',
    },
    intro: {
      fr: 'Le Madd consiste à prolonger le son d’une des trois lettres de prolongation : Alif (ا) précédé d’une fatha, Waw (و) précédé d’une damma, ou Ya (ي) précédé d’une kasra (réunies dans نُوحِيهَا).',
      ar: 'المد هو إطالة الصوت بأحد حروف المد الثلاثة الساكنة المجانس لها ما قبلها : الألف بعد فتح، والواو بعد ضم، والياء بعد كسر (مجموعة في كلمة « نُوحِيهَا »).',
    },
    sections: [
      {
        id: 'madd-tabii',
        index: '01',
        color: 'izhar',
        title: {
          fr: 'Al-Madd At-Tabi‘i (Naturel)',
          ar: 'المد الطبيعي (الأصلي)',
        },
        arabicTitle: 'المد الطبيعي',
        measureLabel: { fr: '2 temps exacts', ar: 'حركتان لا غير' },
        description: {
          fr: 'Prolongation de base lorsqu’aucune Hamza ni aucun Sukun ne suit la lettre de Madd. Elle ne doit être ni raccourcie ni exagérée.',
          ar: 'هو المد الذي لا تقوم ذات الحرف إلا به، ولا يتوقّف على سبب من همز أو سكون، ويُمد بمقدار حركتين طبيعيتين.',
        },
        letters: ['ا', 'و', 'ي'],
        examples: [
          {
            arabic: 'نُوحِيهَا',
            transliteration: 'nûhîhâ',
            translation: {
              fr: 'Nous te la révélons (réunit و، ي، ا)',
              ar: 'كلمة جامعة لحروف المد الثلاثة',
            },
            surahRef: { fr: 'Hud 11:49', ar: 'سورة هود (١١: ٤٩)' },
          },
          {
            arabic: 'قَالَ · يَقُولُ · قِيلَ',
            transliteration: 'qâla · yaqûlu · qîla',
            translation: {
              fr: 'il a dit · il dit · il fut dit',
              ar: 'أمثلة الألف والواو والياء المدّية',
            },
            surahRef: { fr: 'Exemples coraniques', ar: 'أمثلة قرآنية' },
          },
        ],
      },
      {
        id: 'madd-muttasil-munfasil',
        index: '02',
        color: 'madd',
        title: {
          fr: 'Madd Muttasil (lié) & Munfasil (séparé)',
          ar: 'المد الواجب المتّصل والجائز المنفصل',
        },
        arabicTitle: 'المتّصل والمنفصل',
        measureLabel: {
          fr: '4 ou 5 temps (Hafs par Ash-Shatibiyyah)',
          ar: '٤ أو ٥ حركات (من طريق الشاطبية لحفص)',
        },
        description: {
          fr: 'Causés par une Hamza (ء) après la lettre de Madd : Muttasil si la Hamza est dans le même mot (obligatoire), Munfasil si elle débute le mot suivant.',
          ar: 'سببهما مجيء الهمز بعد حرف المد : المتّصل إذا اجتمعا في كلمة واحدة وحكمه الوجوب، والمنفصل إذا كان المد آخر كلمة والهمز أول الكلمة التالية.',
        },
        examples: [
          {
            arabic: 'السَّمَاءِ · جَاءَ',
            transliteration: 'as-samâ’i · jâ’a',
            translation: {
              fr: 'le ciel · il est venu (Madd Muttasil)',
              ar: 'مد واجب متّصل في كلمة واحدة',
            },
            surahRef: { fr: 'An-Nasr 110:1', ar: 'سورة النصر (١١٠: ١)' },
          },
          {
            arabic: 'إِنَّا أَعْطَيْنَاكَ · يَا أَيُّهَا',
            transliteration: 'innâ a‘taynâka · yâ ayyuhâ',
            translation: {
              fr: 'Nous t’avons accordé · Ô vous (Madd Munfasil)',
              ar: 'مد جائز منفصل بين كلمتين',
            },
            surahRef: { fr: 'Al-Kawthar 108:1', ar: 'سورة الكوثر (١٠٨: ١)' },
          },
        ],
      },
      {
        id: 'madd-arid',
        index: '03',
        color: 'ikhfa',
        title: {
          fr: 'Al-Madd Al-‘Arid lis-Sukun',
          ar: 'المد العارض للسكون',
        },
        arabicTitle: 'العارض للسكون',
        measureLabel: {
          fr: '2, 4 ou 6 temps (cohérent sur toute la lecture)',
          ar: '٢ أو ٤ أو ٦ حركات (مع التزام قدر واحد في التلاوة)',
        },
        description: {
          fr: 'Se produit lorsqu’on s’arrête sur la dernière lettre d’un mot précédée d’une lettre de Madd : l’arrêt crée un Sukun accidentel permettant 2, 4 ou 6 temps.',
          ar: 'يقع عندما يأتي بعد حرف المد حرفٌ سُكّن سكوناً عارضاً لأجل الوقف فقط؛ ويجوز فيه القصر (٢) أو التوسّط (٤) أو الإشباع (٦).',
        },
        examples: [
          {
            arabic: 'الْعَالَمِينَ · الرَّحِيمِ · نَسْتَعِينُ',
            transliteration: 'al-‘âlamîn · ar-rahîm · nasta‘în',
            translation: {
              fr: 'les mondes · le Miséricordieux · nous implorons secours',
              ar: 'أمثلة الوقف العارض للسكون في سورة الفاتحة',
            },
            surahRef: { fr: 'Al-Fatihah 1:2–5', ar: 'سورة الفاتحة (١: ٢–٥)' },
          },
        ],
      },
      {
        id: 'madd-lazim',
        index: '04',
        color: 'iqlab',
        title: {
          fr: 'Al-Madd Al-Lazim (Obligatoire)',
          ar: 'المد اللازم',
        },
        arabicTitle: 'المد اللازم',
        measureLabel: {
          fr: '6 temps obligatoires (à l’arrêt comme en liaison)',
          ar: '٦ حركات لزوماً وصلاً ووقفاً',
        },
        description: {
          fr: 'Lorsque la lettre de Madd est suivie d’un Sukun originel (souvent sous forme de shaddah) dans un mot ou dans les lettres isolées en début de sourates (الم، ق، ص).',
          ar: 'يقع إذا جاء بعد حرف المد سكون أصلي لازم وصلاً ووقفاً (غالباً مشدّداً) في كلمة أو في فواتح السور (مثل : الم، ص، ق).',
        },
        examples: [
          {
            arabic: 'وَلَا الضَّالِّينَ · الْحَاقَّةُ',
            transliteration: 'wa lâ-d-dâllîn · al-hâqqah',
            translation: {
              fr: 'ni les égarés · l’Inévitable (Madd Lazim Kalimi)',
              ar: 'مد لازم كلمي مثقّل (٦ حركات)',
            },
            surahRef: { fr: 'Al-Fatihah 1:7', ar: 'سورة الفاتحة (١: ٧)' },
          },
          {
            arabic: 'الم · ق · ن',
            transliteration: 'alif-lâm-mîm · qâf · nûn',
            translation: {
              fr: 'Lettres disjointes (Madd Lazim Harfi · 6 temps)',
              ar: 'مد لازم حرفي في فواتح السور (٦ حركات)',
            },
            surahRef: { fr: 'Al-Baqarah 2:1', ar: 'سورة البقرة (٢: ١)' },
          },
        ],
      },
    ],
  },
  'lam-sakinah': {
    moduleId: 'lam-sakinah',
    heading: {
      fr: 'Fiche Mémo · Al-Lam Sakinah & Règles du Ra',
      ar: 'البطاقة التلخيصية · أحكام اللام الساكنة والراء',
    },
    intro: {
      fr: 'Ce chapitre rassemble les règles de l’article défini (ال) lunaire et solaire, la prononciation emphatique ou fine du Nom d’Allah (لفظ الجلالة), ainsi que les règles d’emphase (Tafkhim) et de finesse (Tarqiq) de la lettre Ra (ر).',
      ar: 'يجمع هذا الباب أحكام لام التعريف القمرية والشمسية، وحكم لام لفظ الجلالة، والقواعد الأساسية لتفخيم الراء وترقيقها.',
    },
    sections: [
      {
        id: 'lam-qamariyyah',
        index: '01',
        color: 'izhar',
        title: {
          fr: 'Al-Lam Al-Qamariyyah (Lunaire · Izhar)',
          ar: 'اللام القمرية (الإظهار القمري)',
        },
        arabicTitle: 'اللام القمرية',
        measureLabel: {
          fr: '14 lettres : ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ',
          ar: '١٤ حرفاً مجموعة في : « ابْغِ حَجَّكَ وَخَفْ عَقِيمَهُ »',
        },
        description: {
          fr: 'Le Lam de l’article « ال » porte un Sukun visible et se prononce clairement avant ces 14 lettres.',
          ar: 'تُظهر لام التعريف الساكنة نطقاً وتُضبط بالسكون في المصحف إذا جاء بعدها أحد هذه الحروف الأربعة عشر.',
        },
        letters: ['ء', 'ب', 'غ', 'ح', 'ج', 'ك', 'و', 'خ', 'ف', 'ع', 'ق', 'ي', 'م', 'هـ'],
        examples: [
          {
            arabic: 'الْقَمَرُ · الْحَمْدُ · الْكِتَابُ',
            transliteration: 'al-qamaru · al-hamdu · al-kitâbu',
            translation: {
              fr: 'la lune · la louange · le Livre',
              ar: 'أمثلة الإظهار القمري الواضح',
            },
            surahRef: { fr: 'Al-Fatihah / Al-Baqarah', ar: 'سورة الفاتحة والبقرة' },
          },
        ],
      },
      {
        id: 'lam-shamsiyyah',
        index: '02',
        color: 'idgham',
        title: {
          fr: 'Al-Lam Ash-Shamsiyyah (Solaire · Idgham)',
          ar: 'اللام الشمسية (الإدغام الشمسي)',
        },
        arabicTitle: 'اللام الشمسية',
        measureLabel: {
          fr: '14 autres lettres (marquées d’une shaddah)',
          ar: 'الحروف الـ ١٤ الباقية (تُشدّد بعد اللام)',
        },
        description: {
          fr: 'Le Lam s’efface complètement dans la lettre suivante qui reçoit une shaddah (sans prononcer le son « l »).',
          ar: 'تُدغم لام التعريف إدغاماً كاملاً في الحرف الذي يليها، فتُكتب ولا تُنطق، ويُشدّد الحرف الشمسي بعدها.',
        },
        letters: ['ت', 'ث', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ل', 'ن'],
        examples: [
          {
            arabic: 'الشَّمْسِ · الرَّحْمَٰنِ · النَّاسِ',
            transliteration: 'ash-shamsi · ar-rahmâni · an-nâsi',
            translation: {
              fr: 'le soleil · le Tout Miséricordieux · les gens',
              ar: 'أمثلة الإدغام الشمسي مع تشديد الحرف',
            },
            surahRef: { fr: 'Ash-Shams / An-Nas', ar: 'سورة الشمس والناس' },
          },
        ],
      },
      {
        id: 'lam-allah',
        index: '03',
        color: 'tafkhim',
        title: {
          fr: 'Lam du Nom d’Allah (لفظ الجلالة)',
          ar: 'أحكام لام لفظ الجلالة (الله)',
        },
        arabicTitle: 'لفظ الجلالة',
        measureLabel: {
          fr: 'Emphatique après Fatha/Damma · Fine après Kasra',
          ar: 'تُفخّم بعد الفتح والضم · وتُرقّق بعد الكسر',
        },
        description: {
          fr: 'Le Lam de « اللَّه » se prononce emphatique (Tafkhim) lorsqu’il est précédé d’une fatha ou d’une damma (ou en début de lecture), et fin (Tarqiq) lorsqu’il est précédé d’une kasra.',
          ar: 'تُفخّم لام لفظ الجلالة إذا سُبقت بفتح أو ضم أو في حال الابتداء بها، وتُرقّق إذا سُبقت بكسر أصلي أو عارض.',
        },
        examples: [
          {
            arabic: 'قُلْ هُوَ اللَّهُ · نَصْرُ اللَّهِ',
            transliteration: 'qul huwa-llâhu · nasru-llâhi',
            translation: {
              fr: 'Tafkhim (précédé de fatha ou damma)',
              ar: 'تفخيم لام لفظ الجلالة بعد الفتح والضم',
            },
            surahRef: { fr: 'Al-Ikhlas / An-Nasr', ar: 'سورة الإخلاص والنصر' },
          },
          {
            arabic: 'بِسْمِ اللَّهِ · لِلَّهِ',
            transliteration: 'bismi-llâhi · lillâhi',
            translation: {
              fr: 'Tarqiq (précédé d’une kasra)',
              ar: 'ترقيق لام لفظ الجلالة بعد الكسر',
            },
            surahRef: { fr: 'Al-Fatihah 1:1–2', ar: 'سورة الفاتحة (١: ١–٢)' },
          },
        ],
      },
      {
        id: 'ra-rules',
        index: '04',
        color: 'tarqiq',
        title: {
          fr: 'Règles essentielles du Ra (ر) : Tafkhim & Tarqiq',
          ar: 'أحكام الراء الأساسية : التفخيم والترقيق',
        },
        arabicTitle: 'أحكام الراء',
        measureLabel: {
          fr: 'Dépend de sa voyelle ou de la voyelle précédente si sakinah',
          ar: 'تبعاً لحركة الراء أو حركة ما قبلها إن كانت ساكنة',
        },
        description: {
          fr: 'En règle générale : le Ra est emphatique (Tafkhim) avec fatha ou damma (رَ، رُ), ou sakinah précédé de fatha/damma. Il est fin (Tarqiq) avec kasra (رِ), ou sakinah précédé d’une kasra originelle (sans lettre emphatique après dans le même mot) ou d’un Ya sakinah.',
          ar: 'القاعدة الجامعة : تُفخّم الراء إذا كانت مفتوحة أو مضمومة (رَ، رُ)، أو ساكنة بعد فتح أو ضم. وتُرقّق إذا كانت مكسورة (رِ)، أو ساكنة بعد كسر أصلي وليس بعدها حرف استعلاء في نفس الكلمة، أو بعد ياء ساكنة عند الوقف.',
        },
        examples: [
          {
            arabic: 'رَبِّ · رُزِقُوا · الْأَرْضِ',
            transliteration: 'rabbi · ruziqû · al-ardi',
            translation: {
              fr: 'Tafkhim (fatha, damma, ou sakinah après fatha)',
              ar: 'أمثلة تفخيم الراء',
            },
            surahRef: { fr: 'Exemples de Tafkhim', ar: 'أمثلة التفخيم' },
          },
          {
            arabic: 'رِزْقًا · فِرْعَوْنَ · خَبِيرٌ ← خَبِيرْ',
            transliteration: 'rizqan · fir‘awna · khabîr',
            translation: {
              fr: 'Tarqiq (kasra, sakinah après kasra, ou après ي sakinah)',
              ar: 'أمثلة ترقيق الراء',
            },
            surahRef: { fr: 'Exemples de Tarqiq', ar: 'أمثلة الترقيق' },
          },
        ],
      },
    ],
  },
};
