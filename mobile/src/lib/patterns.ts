export type Difficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type ProblemItem = {
  id: number;
  title: string;
  link: string;
  difficulty: string;
};

export type ProblemListSpec = {
  base: string;
  completed: string;
  notes: string;
  custom: string;
  bookmarks: string;
};

export const DIFFICULTY_TONE: Record<string, 'success' | 'warning' | 'danger' | 'neutral'> = {
  EASY: 'success',
  MEDIUM: 'warning',
  HARD: 'danger',
};

export function patternSpec(key: string): ProblemListSpec {
  return {
    base: key,
    completed: `completed-${key}`,
    notes: `notes-${key}`,
    custom: `${key}-custom-problems`,
    bookmarks: `${key}-bookmarks`,
  };
}

export function striverSpec(key: string): ProblemListSpec {
  return patternSpec(`striver-${key}`);
}

export function questionsSpec(prefix: string): ProblemListSpec {
  return {
    base: prefix,
    completed: `${prefix}-completed`,
    notes: `${prefix}-notes`,
    custom: `${prefix}-custom-questions`,
    bookmarks: `${prefix}-bookmarks`,
  };
}

export function problemSlug(link: string): string {
  const match = link.match(/leetcode\.com\/problems\/([^/?#]+)/i);
  if (match) return match[1];
  return link.replace(/[?#].*$/, '').replace(/\/+$/, '').split('/').pop() ?? '';
}

export function filterProblems(rows: ProblemItem[], search: string): ProblemItem[] {
  const q = search.trim().toLowerCase();
  if (!q) return rows;
  return rows.filter((row) => row.title.toLowerCase().includes(q));
}

export function countSolved(rows: ProblemItem[], done: Set<string>): number {
  return rows.reduce((sum, row) => sum + (done.has(String(row.id)) ? 1 : 0), 0);
}

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
};

export function plainText(html: string): string {
  return html
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/(p|pre|li|div)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;|&#\d+;/gi, (entity) => ENTITIES[entity] ?? ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
