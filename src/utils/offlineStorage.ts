import { QUIZ_QUESTIONS } from '../data/noonMeemData';
import { Language, QuizQuestion, ThemeMode } from '../types/tajwid';

const QUESTION_BANK_KEY = 'tajwid_clair_question_bank_v2';
const PROGRESS_KEY = 'tajwid_clair_progress_v1';
const ACTIVE_SESSION_KEY = 'tajwid_clair_active_session_v1';
const LEGACY_MISSED_KEY = 'tajwid_clair_missed_q_v1';
const LANGUAGE_KEY = 'tajwid_clair_lang_v1';
const THEME_KEY = 'tajwid_clair_theme_v1';

export interface StoredProgress {
  totalAnswered: number;
  totalCorrect: number;
  currentStreak: number;
  bestStreak: number;
  missedIds: string[];
  masteredIds: string[];
  lastUpdated: string | null;
}

export interface StoredQuizSession {
  mode: 'all' | 'noon' | 'meem' | 'errors';
  deckIds: string[];
  currentIndex: number;
  sessionScore: number;
  sessionAnswered: number;
  sessionMissedIds: string[];
}

export const DEFAULT_PROGRESS: StoredProgress = {
  totalAnswered: 0,
  totalCorrect: 0,
  currentStreak: 0,
  bestStreak: 0,
  missedIds: [],
  masteredIds: [],
  lastUpdated: null,
};

export function loadStoredLanguage(): Language {
  try {
    const raw = window.localStorage.getItem(LANGUAGE_KEY);
    if (raw === 'ar' || raw === 'fr') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'fr';
}

export function saveStoredLanguage(lang: Language): void {
  try {
    window.localStorage.setItem(LANGUAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
}

export function loadStoredTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (raw === 'dark' || raw === 'light') return raw;
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

export function saveStoredTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

/**
 * Ensures the full bilingual question bank is persisted in localStorage for 100% offline access.
 */
export function syncAndLoadQuestionBank(): QuizQuestion[] {
  try {
    const raw = window.localStorage.getItem(QUESTION_BANK_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as {
        version?: number;
        questions?: QuizQuestion[];
      };
      if (
        parsed &&
        parsed.version === 2 &&
        Array.isArray(parsed.questions) &&
        parsed.questions.length === QUIZ_QUESTIONS.length
      ) {
        return parsed.questions;
      }
    }
    window.localStorage.setItem(
      QUESTION_BANK_KEY,
      JSON.stringify({
        version: 2,
        savedAt: new Date().toISOString(),
        questions: QUIZ_QUESTIONS,
      })
    );
  } catch {
    // Fallback gracefully if storage is unavailable
  }
  return QUIZ_QUESTIONS;
}

export function loadStoredProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredProgress>;
      return {
        totalAnswered:
          typeof parsed.totalAnswered === 'number' ? parsed.totalAnswered : 0,
        totalCorrect:
          typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
        currentStreak:
          typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
        bestStreak:
          typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
        missedIds: Array.isArray(parsed.missedIds)
          ? parsed.missedIds.filter((id): id is string => typeof id === 'string')
          : [],
        masteredIds: Array.isArray(parsed.masteredIds)
          ? parsed.masteredIds.filter((id): id is string => typeof id === 'string')
          : [],
        lastUpdated:
          typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : null,
      };
    }

    const legacyRaw = window.localStorage.getItem(LEGACY_MISSED_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw);
      if (Array.isArray(legacyParsed)) {
        const migrated: StoredProgress = {
          ...DEFAULT_PROGRESS,
          missedIds: legacyParsed.filter(
            (id): id is string => typeof id === 'string'
          ),
          lastUpdated: new Date().toISOString(),
        };
        saveStoredProgress(migrated);
        return migrated;
      }
    }
  } catch {
    // Ignore parse/storage errors
  }
  return DEFAULT_PROGRESS;
}

export function saveStoredProgress(progress: StoredProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadActiveQuizSession(): StoredQuizSession | null {
  try {
    const raw = window.localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredQuizSession>;
    if (
      !parsed ||
      !Array.isArray(parsed.deckIds) ||
      typeof parsed.currentIndex !== 'number' ||
      typeof parsed.sessionScore !== 'number' ||
      typeof parsed.sessionAnswered !== 'number'
    ) {
      return null;
    }
    return {
      mode:
        parsed.mode === 'noon' ||
        parsed.mode === 'meem' ||
        parsed.mode === 'errors'
          ? parsed.mode
          : 'all',
      deckIds: parsed.deckIds.filter(
        (id): id is string => typeof id === 'string'
      ),
      currentIndex: Math.max(0, parsed.currentIndex),
      sessionScore: Math.max(0, parsed.sessionScore),
      sessionAnswered: Math.max(0, parsed.sessionAnswered),
      sessionMissedIds: Array.isArray(parsed.sessionMissedIds)
        ? parsed.sessionMissedIds.filter(
            (id): id is string => typeof id === 'string'
          )
        : [],
    };
  } catch {
    return null;
  }
}

export function saveActiveQuizSession(session: StoredQuizSession | null): void {
  try {
    if (!session) {
      window.localStorage.removeItem(ACTIVE_SESSION_KEY);
    } else {
      window.localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage quota errors
  }
}
