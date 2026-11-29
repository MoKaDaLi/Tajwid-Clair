export type Language = 'fr' | 'ar';

export type ThemeMode = 'light' | 'dark';

export type ActiveTab = 'memo' | 'quiz' | 'explorer' | 'chapters';

export type ModuleId =
  | 'noon-meem-sakinah'
  | 'qalqalah'
  | 'madd'
  | 'lam-sakinah';

export type QuizScope = ModuleId | 'mock-exam' | 'errors';

export type Module1Subset = 'all' | 'noon' | 'meem';

export type ContextType = 'noon' | 'meem';

export type RuleFamily = 'izhar' | 'idgham' | 'ikhfa' | 'iqlab';

export type ExtendedRuleColor =
  | RuleFamily
  | 'qalqalah'
  | 'madd'
  | 'tafkhim'
  | 'tarqiq';

export type QuizStepGroupId =
  | 'm1_rules'
  | 'm1_ghunna_rank'
  | 'm1_ghunna_bool'
  | 'm2_letters'
  | 'm2_degree'
  | 'm3_types'
  | 'm3_duration'
  | 'm4_target'
  | 'm4_effect';

export interface LocalizedText {
  fr: string;
  ar: string;
}

export interface QuranicExample {
  arabic: string;
  transliteration: string;
  translation: LocalizedText;
  surahRef: LocalizedText;
}

export interface RuleTheme {
  id: ExtendedRuleColor;
  label: LocalizedText;
  labelAr: string;
  shortSubtitle: LocalizedText;
  text: string;
  textStrong: string;
  bgSoft: string;
  bgSubtle: string;
  hoverBg: string;
  border: string;
  borderTop: string;
  swatch: string;
  activeRing: string;
}

export interface ComparativeColumnEntry {
  available: boolean;
  ruleName: LocalizedText;
  arabicName: string;
  ghunnaSummary: LocalizedText;
  hasGhunna: 'yes' | 'no' | 'mixed';
  description: LocalizedText;
  lettersCountLabel: LocalizedText;
  letters?: string[];
  subGroups?: {
    title: LocalizedText;
    ghunna: boolean;
    letters: string[];
    mnemonic?: string;
    example: QuranicExample;
  }[];
  examples?: QuranicExample[];
  callout?: {
    kind: 'alert' | 'exception';
    title: LocalizedText;
    body: LocalizedText;
    examplesArabic?: { arabic: string; transliteration: string }[];
  };
  unavailableText?: LocalizedText;
}

export interface ComparativeRow {
  family: RuleFamily;
  index: string;
  title: LocalizedText;
  titleAr: string;
  noon: ComparativeColumnEntry;
  meem: ComparativeColumnEntry;
}

export interface GhunnaRank {
  rank: string;
  arabicTitle: string;
  titleFr: string;
  color: RuleFamily;
  durationLabel: LocalizedText;
  condition: LocalizedText;
  details: LocalizedText;
  examples: { arabic: string; transliteration: string; note: LocalizedText }[];
}

export interface ExtraModuleSection {
  id: string;
  index: string;
  color: ExtendedRuleColor;
  title: LocalizedText;
  arabicTitle: string;
  measureLabel: LocalizedText;
  description: LocalizedText;
  letters?: string[];
  examples: QuranicExample[];
  note?: LocalizedText;
}

export interface ExtraModuleMemo {
  moduleId: Exclude<ModuleId, 'noon-meem-sakinah'>;
  heading: LocalizedText;
  intro: LocalizedText;
  sections: ExtraModuleSection[];
}

export interface LetterRuleDetail {
  family: RuleFamily;
  ruleName: LocalizedText;
  arabicName: string;
  hasGhunna: boolean;
  ghunnaLabel: LocalizedText;
  explanation: LocalizedText;
  articulationTip: LocalizedText;
  example: QuranicExample;
  specialNote?: {
    kind: 'alert' | 'exception';
    title: LocalizedText;
    body: LocalizedText;
  };
}

export interface ArabicLetterEntry {
  id: string;
  char: string;
  displayChar: string;
  nameFr: string;
  nameAr: string;
  makhrajShort: LocalizedText;
  noon: LetterRuleDetail;
  meem: LetterRuleDetail;
}

export interface QuizChoiceOption {
  id: string;
  label: LocalizedText;
  arabicSub?: string;
  group?: 'noon' | 'meem';
  isArabicLetter?: boolean;
}

export interface QuizQuestion {
  id: string;
  moduleId: ModuleId;
  subContext?: ContextType;
  arabic: string;
  transliteration: string;
  translation: LocalizedText;
  surahRef: LocalizedText;
  focusLabel?: LocalizedText;
  stepAGroup: QuizStepGroupId;
  stepBGroup: QuizStepGroupId;
  correctStepA: string;
  correctStepB: string;
  colorFamily: ExtendedRuleColor;
  explanation: LocalizedText;
  specialNote?: LocalizedText;
  explorerLink?: {
    context: ContextType;
    letter: string;
  };
}

export interface TajwidModule {
  id: ModuleId;
  number: string;
  title: LocalizedText;
  arabicTitle: string;
  subtitle: LocalizedText;
  status: 'available' | 'coming_soon';
  summary: LocalizedText;
  topics: LocalizedText[];
  questionCount: number;
}
