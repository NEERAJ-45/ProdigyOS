import assert from 'node:assert/strict';
import test from 'node:test';
import {
  countSolved,
  filterProblems,
  patternSpec,
  plainText,
  problemSlug,
  questionsSpec,
  striverSpec,
} from '../src/lib/patterns.ts';

test('problemSlug extracts the LeetCode title slug', () => {
  assert.equal(
    problemSlug('https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/'),
    'two-sum-ii-input-array-is-sorted',
  );
  assert.equal(problemSlug('https://leetcode.com/problems/3sum/?envType=x'), '3sum');
  assert.equal(problemSlug('https://example.com/foo/bar/'), 'bar');
  assert.equal(problemSlug(''), '');
});

test('pattern and question specs match the web storage keys', () => {
  assert.deepEqual(patternSpec('two-pointers'), {
    base: 'two-pointers',
    completed: 'completed-two-pointers',
    notes: 'notes-two-pointers',
    custom: 'two-pointers-custom-problems',
    bookmarks: 'two-pointers-bookmarks',
  });
  assert.deepEqual(questionsSpec('striver-arrays-1'), {
    base: 'striver-arrays-1',
    completed: 'striver-arrays-1-completed',
    notes: 'striver-arrays-1-notes',
    custom: 'striver-arrays-1-custom-questions',
    bookmarks: 'striver-arrays-1-bookmarks',
  });
});

test('filterProblems matches titles case-insensitively', () => {
  const rows = [
    { id: 1, title: 'Two Sum', link: '', difficulty: 'EASY' },
    { id: 2, title: '3Sum', link: '', difficulty: 'MEDIUM' },
  ];
  assert.equal(filterProblems(rows, '  SUM ').length, 2);
  assert.equal(filterProblems(rows, 'two').length, 1);
  assert.equal(filterProblems(rows, '').length, 2);
  assert.equal(filterProblems(rows, 'nope').length, 0);
});

test('countSolved compares string ids against the completion set', () => {
  const rows = [
    { id: 1, title: 'a', link: '', difficulty: 'EASY' },
    { id: 2, title: 'b', link: '', difficulty: 'MEDIUM' },
    { id: 3, title: 'c', link: '', difficulty: 'HARD' },
  ];
  assert.equal(countSolved(rows, new Set(['1', '3', '99'])), 2);
  assert.equal(countSolved(rows, new Set()), 0);
});

test('plainText strips HTML and decodes common entities', () => {
  assert.equal(
    plainText('<p>Given <code>nums</code>, return&nbsp;<b>true</b>.</p><p>Second</p>'),
    'Given nums, return true.\nSecond',
  );
  assert.equal(plainText('a &amp; b &lt; c'), 'a & b < c');
});

test('striver specs mirror the non-paginated ProblemsTable keys', () => {
  assert.deepEqual(striverSpec('arrays-1'), {
    base: 'striver-arrays-1',
    completed: 'completed-striver-arrays-1',
    notes: 'notes-striver-arrays-1',
    custom: 'striver-arrays-1-custom-problems',
    bookmarks: 'striver-arrays-1-bookmarks',
  });
});
