import test from 'node:test';
import assert from 'node:assert/strict';
import { MOCK_SHIPMENTS } from '../src/sampleShipments.ts';
import { defaultReportFilters, filterReportShipments, reportCsv, summarizeReportShipments } from '../src/reporting.ts';

test('default report includes the same shipment records shown in Orders & Shipments', () => {
  const rows = filterReportShipments(defaultReportFilters);
  assert.deepEqual(rows.map((row) => row.id), MOCK_SHIPMENTS.map((row) => row.id));
  const summary = summarizeReportShipments(rows);
  assert.equal(summary.total, rows.length);
  assert.equal(summary.delivered, rows.filter((row) => row.status === 'Delivered').length);
});

test('date, destination, status, vehicle and search filters apply before metrics and CSV', () => {
  const rows = filterReportShipments({
    startDate: '2024-11-18', endDate: '2024-11-24', destination: 'Yaba',
    status: 'Awaiting pickup', vehicle: 'Motorcycle', search: 'Oluwaseun',
  });
  assert.deepEqual(rows.map((row) => row.id), ['CM-LAG-2191']);
  assert.equal(summarizeReportShipments(rows).total, 1);
  const csv = reportCsv(rows);
  assert.match(csv, /CM-LAG-2191/);
  assert.doesNotMatch(csv, /CM-LAG-2184/);
});

test('missing vehicle classification is shown as unspecified', () => {
  const rows = filterReportShipments({ ...defaultReportFilters, vehicle: 'Unspecified' });
  assert.ok(rows.length > 0);
  assert.ok(rows.every((row) => row.method === 'Consolidated'));
});
