import { format } from 'date-fns';

// Use the Lagos calendar day even when the browser is in a different time zone.
export function lagosToday(): Date {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date());
  const part = (name: string) => Number(parts.find((entry) => entry.type === name)?.value);
  return new Date(part('year'), part('month') - 1, part('day'));
}

export const dateKey = (date: Date) => format(date, 'yyyy-MM-dd');

export type SampleDay = 'Today' | 'Tomorrow';

// The sample queues use relative days. A Monday starts a new operations week.
export function matchesSampleDay(day: SampleDay, filter: string, weekday: number) {
  if (filter === 'This Week') return day === 'Today' || weekday !== 0;
  return day === filter;
}
