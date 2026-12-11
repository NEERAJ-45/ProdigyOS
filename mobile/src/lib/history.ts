export type ActivityItem = { text: string; createdAt: string };

export type ActivityGroup = { label: string; items: ActivityItem[] };

export function groupActivities(activities: ActivityItem[]): ActivityGroup[] {
  const groups: ActivityGroup[] = [];

  for (const item of activities) {
    const date = new Date(item.createdAt);
    if (Number.isNaN(date.getTime())) continue;
    const label = date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }

  return groups;
}
