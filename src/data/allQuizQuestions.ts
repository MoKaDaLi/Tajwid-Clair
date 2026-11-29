import { ModuleId, QuizQuestion } from '../types/tajwid';
import { QUIZ_MODULE_1 } from './quizModule1';
import { QUIZ_MODULE_2 } from './quizModule2';
import { QUIZ_MODULE_3 } from './quizModule3';
import { QUIZ_MODULE_4 } from './quizModule4';

export const ALL_QUIZ_QUESTIONS: QuizQuestion[] = [
  ...QUIZ_MODULE_1,
  ...QUIZ_MODULE_2,
  ...QUIZ_MODULE_3,
  ...QUIZ_MODULE_4,
];

export const QUIZ_BY_MODULE: Record<ModuleId, QuizQuestion[]> = {
  'noon-meem-sakinah': QUIZ_MODULE_1,
  qalqalah: QUIZ_MODULE_2,
  madd: QUIZ_MODULE_3,
  'lam-sakinah': QUIZ_MODULE_4,
};

export const TOTAL_QUIZ_COUNT = ALL_QUIZ_QUESTIONS.length;
