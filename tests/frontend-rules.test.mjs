import test from 'node:test';
import assert from 'node:assert/strict';
import { assessCapacity } from '../src/capacityRules.ts';
import { calendarWeek, reschedulePickup } from '../src/pickupSchedule.ts';
import { dateKey } from '../src/operatingDate.ts';
import { requestPlanApproval } from '../src/localStatus.ts';

test('capacity accepts exact limits and blocks either kind of overload', () => {
  const limits = { maxWeight: 100, maxVolume: 0.3 };
  const exact = assessCapacity([{ weight: 40, volume: 0.1 }, { weight: 60, volume: 0.2 }], limits);
  assert.equal(exact.overloaded, false);
  assert.equal(exact.weightExceeded, false);
  assert.equal(exact.volumeExceeded, false);
  assert.deepEqual(
    [assessCapacity([{ weight: 101, volume: 0.1 }], limits).weightExceeded,
      assessCapacity([{ weight: 50, volume: 0.31 }], limits).volumeExceeded],
    [true, true],
  );
});

test('calendar week crosses month and year boundaries from Monday through Sunday', () => {
  assert.deepEqual(calendarWeek(new Date(2025, 0, 1)).map(dateKey), [
    '2024-12-30', '2024-12-31', '2025-01-01', '2025-01-02',
    '2025-01-03', '2025-01-04', '2025-01-05',
  ]);
});

test('rescheduling preserves the pickup identity and route unless a route is selected', () => {
  const pickups = [
    { id: 'PU-1', date: '2025-11-18', routeId: 'R-1', startHour: 9, durationHours: 1,
      time: '9:00–10:00', status: 'ready' },
    { id: 'PU-2', date: '2025-11-18', routeId: 'R-2', startHour: 10, durationHours: 1,
      time: '10:00–11:00', status: 'ready' },
  ];
  const moved = reschedulePickup(pickups, 'PU-1', '2025-11-19', 13.5);
  assert.deepEqual(moved[0], { ...pickups[0], date: '2025-11-19', startHour: 13.5, time: '13:30–14:30' });
  assert.equal(moved[1], pickups[1]);
  assert.equal(reschedulePickup(moved, 'PU-1', '2025-11-20', 8, 'R-3')[0].routeId, 'R-3');
});

test('approval requests affect only the selected optimized plan', () => {
  const plans = [
    { id: 'P-1', status: 'Optimized', notes: ['keep'] },
    { id: 'P-2', status: 'Optimized', notes: ['other'] },
    { id: 'P-3', status: 'Approved', notes: ['approved'] },
  ];
  const result = requestPlanApproval(plans, 'P-1');
  assert.equal(result[0].status, 'Pending approval');
  assert.equal(result[0].notes, plans[0].notes);
  assert.equal(result[1], plans[1]);
  assert.equal(result[2], plans[2]);
  assert.deepEqual(requestPlanApproval(result, 'P-3'), result);
});
