import { QuizRuleId, RuleFamily, RuleTheme, TajwidModule } from '../types/tajwid';

export const RULE_THEMES: Record<RuleFamily, RuleTheme> = {
  izhar: {
    id: 'izhar',
    labelFr: 'Izhar',
    labelAr: 'الإظهار',
    shortSubtitle: 'Éclaircissement · Prononciation claire',
    text: 'text-emerald-800',
    textStrong: 'text-emerald-950',
    bgSoft: 'bg-emerald-50/70',
    bgSubtle: 'bg-emerald-50/40',
    hoverBg: 'hover:bg-emerald-50/60',
    border: 'border-emerald-200',
    borderTop: 'border-t-emerald-700',
    swatch: 'bg-emerald-700',
    activeRing: 'ring-emerald-700',
  },
  idgham: {
    id: 'idgham',
    labelFr: 'Idgham',
    labelAr: 'الإدغام',
    shortSubtitle: 'Fusion · Assimilation',
    text: 'text-blue-800',
    textStrong: 'text-blue-950',
    bgSoft: 'bg-blue-50/70',
    bgSubtle: 'bg-blue-50/40',
    hoverBg: 'hover:bg-blue-50/60',
    border: 'border-blue-200',
    borderTop: 'border-t-blue-700',
    swatch: 'bg-blue-700',
    activeRing: 'ring-blue-700',
  },
  ikhfa: {
    id: 'ikhfa',
    labelFr: 'Ikhfa',
    labelAr: 'الإخفاء',
    shortSubtitle: 'Dissimulation · Voile nasal',
    text: 'text-amber-800',
    textStrong: 'text-amber-950',
    bgSoft: 'bg-amber-50/70',
    bgSubtle: 'bg-amber-50/40',
    hoverBg: 'hover:bg-amber-50/60',
    border: 'border-amber-200',
    borderTop: 'border-t-amber-600',
    swatch: 'bg-amber-600',
    activeRing: 'ring-amber-600',
  },
  iqlab: {
    id: 'iqlab',
    labelFr: 'Iqlab',
    labelAr: 'الإقلاب',
    shortSubtitle: 'Transformation · En Mim léger',
    text: 'text-purple-800',
    textStrong: 'text-purple-950',
    bgSoft: 'bg-purple-50/70',
    bgSubtle: 'bg-purple-50/40',
    hoverBg: 'hover:bg-purple-50/60',
    border: 'border-purple-200',
    borderTop: 'border-t-purple-700',
    swatch: 'bg-purple-700',
    activeRing: 'ring-purple-700',
  },
};

export interface QuizRuleOption {
  id: QuizRuleId;
  label: string;
  arabicLabel: string;
  context: 'noon' | 'meem';
  family: RuleFamily;
  shortHint: string;
}

export const QUIZ_RULE_OPTIONS: QuizRuleOption[] = [
  {
    id: 'noon_izhar',
    label: 'Al-Izhar',
    arabicLabel: 'الإظهار الحلقي',
    context: 'noon',
    family: 'izhar',
    shortHint: '6 lettres de la gorge',
  },
  {
    id: 'noon_idgham',
    label: 'Al-Idgham',
    arabicLabel: 'الإدغام',
    context: 'noon',
    family: 'idgham',
    shortHint: 'Lettres de يَرْمَلُون',
  },
  {
    id: 'noon_ikhfa',
    label: 'Al-Ikhfa',
    arabicLabel: 'الإخفاء الحقيقي',
    context: 'noon',
    family: 'ikhfa',
    shortHint: '15 lettres restantes',
  },
  {
    id: 'noon_iqlab',
    label: 'Al-Iqlab',
    arabicLabel: 'الإقلاب',
    context: 'noon',
    family: 'iqlab',
    shortHint: 'Devant ب (Ba)',
  },
  {
    id: 'noon_izhar_mutlaq',
    label: 'Al-Izhar Mutlaq',
    arabicLabel: 'الإظهار المطلق',
    context: 'noon',
    family: 'izhar',
    shortHint: 'Exception dans un même mot',
  },
  {
    id: 'meem_izhar_shafawi',
    label: 'Al-Izhar Ash-Shafawi',
    arabicLabel: 'الإظهار الشفوي',
    context: 'meem',
    family: 'izhar',
    shortHint: '26 lettres (sauf م et ب)',
  },
  {
    id: 'meem_idgham_shafawi',
    label: 'Al-Idgham Ash-Shafawi',
    arabicLabel: 'الإدغام الشفوي',
    context: 'meem',
    family: 'idgham',
    shortHint: 'Devant م (Mim)',
  },
  {
    id: 'meem_ikhfa_shafawi',
    label: 'Al-Ikhfa Ash-Shafawi',
    arabicLabel: 'الإخفاء الشفوي',
    context: 'meem',
    family: 'ikhfa',
    shortHint: 'Devant ب (Ba)',
  },
];

export const TAJWID_MODULES: TajwidModule[] = [
  {
    id: 'noon-meem-sakinah',
    number: '01',
    title: 'Noon Sakinah, Tanween & Meem Sakinah',
    arabicTitle: 'أحكام النون الساكنة والتنوين والميم الساكنة',
    subtitle: 'Les fondations de la nasalisation et de la prononciation claire',
    status: 'available',
    summary:
      'Maîtrisez les quatre familles de règles du Noon Sakinah (نْ) et du Tanween (ــًـٍـٌ) en miroir direct avec les trois règles labiales du Meem Sakinah (مْ).',
    topics: [
      'Al-Izhar & Al-Izhar Ash-Shafawi',
      'Al-Idgham (avec et sans ghunna) & Al-Izhar Mutlaq',
      'Al-Ikhfa & Al-Ikhfa Ash-Shafawi',
      'Al-Iqlab devant ب',
    ],
    questionCount: 25,
  },
  {
    id: 'qalqalah',
    number: '02',
    title: 'Al-Qalqalah (Le rebond)',
    arabicTitle: 'أحكام القلقلة',
    subtitle: 'Les cinq lettres de rebond acoustique (قُطْبُ جَدٍّ)',
    status: 'coming_soon',
    summary:
      'Distinguer la Qalqalah mineure en milieu de mot ou de lecture continue de la Qalqalah majeure à l’arrêt, avec ou sans shaddah.',
    topics: [
      'Les 5 lettres : ق ط ب ج د',
      'Qalqalah Sughra (mineure)',
      'Qalqalah Kubra (majeure)',
      'Qalqalah Akbar (à l’arrêt sur shaddah)',
    ],
  },
  {
    id: 'madd',
    number: '03',
    title: 'Al-Madd (Les prolongations)',
    arabicTitle: 'أحكام المدود',
    subtitle: 'Prolongation naturelle et prolongations dérivées (2, 4, 5 ou 6 temps)',
    status: 'coming_soon',
    summary:
      'Apprendre à mesurer avec précision le Madd Tabi‘i (2 temps) ainsi que les prolongations causées par une Hamza ou un Sukun.',
    topics: [
      'Madd Tabi‘i (2 temps)',
      'Madd Muttasil & Munfasil',
      'Madd ‘Arid lis-Sukun',
      'Madd Lazim (6 temps)',
    ],
  },
  {
    id: 'lam-sakinah',
    number: '04',
    title: 'Al-Lam Sakinah & Règles du Ra',
    arabicTitle: 'أحكام اللام الساكنة والراء',
    subtitle: 'Lam solaire, Lam lunaire, emphase (Tafkhim) et finesse (Tarqiq)',
    status: 'coming_soon',
    summary:
      'Identifier l’assimilation de l’article défini (ال) et les cas où la lettre Ra (ر) se prononce emphatique ou fine.',
    topics: [
      'Al-Lam Ash-Shamsiyyah & Al-Qamariyyah',
      'Lam du nom d’Allah (لفظ الجلالة)',
      'Tafkhim et Tarqiq du Ra (ر)',
    ],
  },
];
