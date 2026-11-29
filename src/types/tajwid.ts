export type ActiveTab = 'memo' | 'quiz' | 'explorer' | 'chapters';

export type ContextType = 'noon' | 'meem';

export type RuleFamily = 'izhar' | 'idgham' | 'ikhfa' | 'iqlab';

export type QuizRuleId =
  | 'noon_izhar'
  | 'noon_idgham'
  | 'noon_ikhfa'
  | 'noon_iqlab'
  | 'noon_izhar_mutlaq'
  | 'meem_izhar_shafawi'
  | 'meem_idgham_shafawi'
  | 'meem_ikhfa_shafawi';

export interface QuranicExample {
  arabic: string;
  transliteration: string;
  translation: string;
  surahRef: string;
}

export interface RuleTheme {
  id: RuleFamily;
  labelFr: string;
  labelAr: string;
  shortSubtitle: string;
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
  ruleName: string;
  arabicName: string;
  ghunnaSummary: string;
  hasGhunna: 'yes' | 'no' | 'mixed';
  description: string;
  lettersCountLabel: string;
  letters?: string[];
  subGroups?: {
    title: string;
    ghunna: boolean;
    letters: string[];
    mnemonic?: string;
    example: QuranicExample;
  }[];
  examples?: QuranicExample[];
  callout?: {
    kind: 'alert' | 'exception';
    title: string;
    body: string;
    examplesArabic?: { arabic: string; transliteration: string }[];
  };
  unavailableText?: string;
}

export interface ComparativeRow {
  family: RuleFamily;
  index: string;
  titleFr: string;
  titleAr: string;
  noon: ComparativeColumnEntry;
  meem: ComparativeColumnEntry;
}

export interface LetterRuleDetail {
  family: RuleFamily;
  ruleName: string;
  arabicName: string;
  hasGhunna: boolean;
  ghunnaLabel: string;
  explanation: string;
  articulationTip: string;
  example: QuranicExample;
  specialNote?: {
    kind: 'alert' | 'exception';
    title: string;
    body: string;
  };
}

export interface ArabicLetterEntry {
  id: string;
  char: string;
  displayChar: string;
  nameFr: string;
  nameAr: string;
  makhrajShort: string;
  noon: LetterRuleDetail;
  meem: LetterRuleDetail;
}

export interface QuizQuestion {
  id: string;
  context: ContextType;
  sourceForm: 'Noon Sakinah (نْ)' | 'Tanween (ــًـٍـٌ)' | 'Meem Sakinah (مْ)';
  arabic: string;
  transliteration: string;
  translation: string;
  surahRef: string;
  targetLetter: string;
  targetLetterName: string;
  correctRuleId: QuizRuleId;
  correctFamily: RuleFamily;
  hasGhunna: boolean;
  explanation: string;
  specialNote?: string;
}

export interface TajwidModule {
  id: string;
  number: string;
  title: string;
  arabicTitle: string;
  subtitle: string;
  status: 'available' | 'coming_soon';
  summary: string;
  topics: string[];
  questionCount?: number;
}
