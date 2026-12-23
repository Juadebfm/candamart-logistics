import { addDays, startOfWeek } from 'date-fns';

export function calendarWeek(date: Date) {
  const monday = startOfWeek(date, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

interface MovablePickup {
  id: string;
  date: string;
  routeId: string;
  startHour: number;
  durationHours: number;
  time: string;
}

const formatTime = (hour: number) => `${Math.floor(hour)}:${hour % 1 === 0 ? '00' : '30'}`;

export function reschedulePickup<T extends MovablePickup>(
  pickups: readonly T[], pickupId: string, date: string, hour: number, routeId?: string,
): T[] {
  return pickups.map((pickup) => pickup.id === pickupId ? {
    ...pickup,
    date,
    routeId: routeId ?? pickup.routeId,
    startHour: hour,
    time: `${formatTime(hour)}–${formatTime(hour + pickup.durationHours)}`,
  } : pickup);
}
