export type CompletionRow = {
  storagePrefix: string;
  itemId: string;
  completedAt?: string;
};

export function completionKey(row: { storagePrefix: string; itemId: string }): string {
  return `${row.storagePrefix}::${row.itemId}`;
}

export function mergeCompletions(
  server: CompletionRow[],
  local: CompletionRow[],
): CompletionRow[] {
  const map = new Map<string, CompletionRow>();
  for (const row of local) map.set(completionKey(row), row);
  for (const row of server) {
    if (row.completedAt) map.set(completionKey(row), row);
  }
  return [...map.values()];
}

export function applyToggle(
  rows: CompletionRow[],
  input: { storagePrefix: string; itemId: string; completedAt?: string },
): CompletionRow[] {
  const key = completionKey(input);
  const rest = rows.filter((row) => completionKey(row) !== key);
  return input.completedAt
    ? [
        ...rest,
        {
          storagePrefix: input.storagePrefix,
          itemId: input.itemId,
          completedAt: input.completedAt,
        },
      ]
    : rest;
}

export function completionDates(rows: CompletionRow[]): string[] {
  return rows.flatMap((row) => (row.completedAt ? [row.completedAt] : []));
}
