import raw from '../data/leetcode-by-pattern.json';
import { companies, companyQuestions } from '../data/company-dsa';
import { striverSheet } from '../data/striver-sheet';

import type { ProblemItem } from './patterns';

type RawProblem = { id: number; title: string; link: string };
type RawPattern = {
  name: string;
  description?: string;
  easy: RawProblem[];
  medium: RawProblem[];
  hard: RawProblem[];
};

const PATTERNS = (raw as { patterns: Record<string, RawPattern> }).patterns;

export type PatternSummary = {
  key: string;
  name: string;
  description: string;
  easy: number;
  medium: number;
  hard: number;
  total: number;
};

export const patternSummaries: PatternSummary[] = Object.entries(PATTERNS).map(
  ([key, pattern]) => ({
    key,
    name: pattern.name,
    description: pattern.description ?? '',
    easy: pattern.easy.length,
    medium: pattern.medium.length,
    hard: pattern.hard.length,
    total: pattern.easy.length + pattern.medium.length + pattern.hard.length,
  }),
);

function withDifficulty(problems: RawProblem[], difficulty: string): ProblemItem[] {
  return problems.map((problem) => ({ ...problem, difficulty }));
}

export function patternProblems(key: string): ProblemItem[] {
  const pattern = PATTERNS[key];
  if (!pattern) return [];
  return [
    ...withDifficulty(pattern.easy, 'EASY'),
    ...withDifficulty(pattern.medium, 'MEDIUM'),
    ...withDifficulty(pattern.hard, 'HARD'),
  ];
}

export const striverDays = striverSheet;

export function striverProblems(dayKey: string): ProblemItem[] {
  const day = striverSheet.find((entry) => entry.key === dayKey);
  if (!day) return [];
  return [
    ...withDifficulty(day.problems.easy, 'EASY'),
    ...withDifficulty(day.problems.medium, 'MEDIUM'),
    ...withDifficulty(day.problems.hard, 'HARD'),
  ];
}

export const companyList = companies;

export const companyProblemItems: ProblemItem[] = companyQuestions.map((question) => ({
  id: question.id,
  title: question.title,
  link: question.link,
  difficulty: question.platform,
}));
