import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PageHeader, SharedSidebar } from './AppNavigation';
import { Input, Select, Table } from './ui';
import { MOCK_SHIPMENTS } from '../sampleShipments';
import {
  defaultReportFilters, downloadReportCsv, filterReportShipments,
  sampleVehicle, summarizeReportShipments, type ShipmentReportFilters,
} from '../reporting';

export type ReportView = 'operations' | 'logistics' | 'analytics' | 'consolidation' | 'financial';

const labels: Record<ReportView, string> = {
  operations: 'Operations Overview',
  logistics: 'Logistics Overview',
  analytics: 'Analytics Overview',
  consolidation: 'Consolidation Analytics',
  financial: 'Financial Logistics Analytics',
};

const statuses = [
  'Awaiting planning', 'Awaiting pickup', 'Ready for dispatch',
  'In transit', 'Delayed', 'Delivered', 'Failed', 'Cancelled',
] as const;

const destinations = ['All', ...new Set(MOCK_SHIPMENTS.map((item) => item.destination))];
const vehicles = ['All', ...new Set(MOCK_SHIPMENTS.map(sampleVehicle))];

function Metric({ label, value }: { label: string; value: string | number }) {
  return <div className="rounded-xl border border-border bg-card p-5">
    <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
    <p className="mt-2 text-3xl font-heading font-bold text-foreground">{value}</p>
  </div>;
}

export function SampleReportPanel({ view }: { view: ReportView }) {
  const [filters, setFilters] = useState<ShipmentReportFilters>(defaultReportFilters);
  const update = <K extends keyof ShipmentReportFilters>(key: K, value: ShipmentReportFilters[K]) =>
    setFilters((current) => ({ ...current, [key]: value }));
  const rows = useMemo(() => filterReportShipments(filters), [filters]);
  const summary = useMemo(() => summarizeReportShipments(rows), [rows]);
  const consolidated = rows.filter((item) => item.method === 'Consolidated').length;
  const cards: Array<[string, string | number]> = view === 'financial'
    ? [['Shipments', summary.total], ['Charges', 'Unavailable'], ['Operating cost', 'Unavailable'], ['Margin', 'Unavailable']]
    : view === 'consolidation'
      ? [['Shipments', summary.total], ['Consolidated', consolidated], ['Multi-seller', summary.multiSeller], ['Items', summary.items]]
      : view === 'analytics'
        ? [['Shipments', summary.total], ['Delivered', summary.delivered], ['Failed', summary.failed], ['Multi-seller', summary.multiSeller]]
        : [['Shipments', summary.total], ['In transit', summary.inTransit], ['Delayed', summary.delayed], ['Delivered', summary.delivered]];

  return <section className="space-y-6" aria-label={`${labels[view]} filtered sample report`}>
    <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border bg-secondary p-4">
      <p className="max-w-3xl text-sm text-secondary-foreground">
        Record-based sample report. Metrics, charts, table and CSV all use the same filtered shipments from Orders &amp; Shipments, dated 18–24 November 2024.
        {(view === 'operations' || view === 'logistics') && ' Other operational demo widgets on this page have separate illustrative data.'}
      </p>
      <button
        type="button"
        onClick={() => downloadReportCsv(rows, `${view}-shipments.csv`)}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
      >
        <Icon icon="lucide:download" aria-hidden="true" />
        Export {rows.length} rows
      </button>
    </div>

    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="font-heading text-lg font-semibold">Report filters</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <label className="text-sm font-semibold">From
          <Input type="date" value={filters.startDate} onChange={(e) => update('startDate', e.target.value)} className="mt-2 h-11 w-full border border-input bg-background px-3 font-normal" />
        </label>
        <label className="text-sm font-semibold">To
          <Input type="date" value={filters.endDate} onChange={(e) => update('endDate', e.target.value)} className="mt-2 h-11 w-full border border-input bg-background px-3 font-normal" />
        </label>
        <label className="text-sm font-semibold">Destination
          <Select value={filters.destination} onChange={(e) => update('destination', e.target.value)} className="mt-2 h-11 w-full border border-input bg-background px-3 font-normal">
            {destinations.map((value) => <option key={value}>{value}</option>)}
          </Select>
        </label>
        <label className="text-sm font-semibold">Status
          <Select value={filters.status} onChange={(e) => update('status', e.target.value)} className="mt-2 h-11 w-full border border-input bg-background px-3 font-normal">
            <option>All</option>{statuses.map((value) => <option key={value}>{value}</option>)}
          </Select>
        </label>
        <label className="text-sm font-semibold">Vehicle
          <Select value={filters.vehicle} onChange={(e) => update('vehicle', e.target.value)} className="mt-2 h-11 w-full border border-input bg-background px-3 font-normal">
            {vehicles.map((value) => <option key={value}>{value}</option>)}
          </Select>
        </label>
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <label className="min-w-[16rem] flex-1 text-sm font-semibold">Search
          <Input type="search" value={filters.search} onChange={(e) => update('search', e.target.value)} placeholder="Shipment, order, customer, driver…" className="mt-2 h-11 w-full border border-input bg-background px-3 font-normal" />
        </label>
        <button type="button" onClick={() => setFilters(defaultReportFilters)} className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted">Reset filters</button>
      </div>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(([label, value]) => <Metric key={label} label={label} value={value} />)}
    </div>
    {view === 'financial' && <p className="rounded-xl border border-accent/30 bg-accent p-4 text-sm text-accent-foreground">
      The existing shipment samples have no linked charges, subsidies, contributions or costs. Monetary metrics remain unavailable until those records exist.
    </p>}

    <div className="grid gap-6 lg:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-heading text-lg font-semibold">Status breakdown</h2>
        <div className="mt-5 space-y-3">
          {statuses.map((status) => {
            const count = rows.filter((item) => item.status === status).length;
            return <div key={status} className="grid grid-cols-[9rem_1fr_2rem] items-center gap-3 text-sm">
              <span className="text-muted-foreground">{status}</span>
              <div className="h-2 rounded-full bg-secondary"><div className="h-2 rounded-full bg-primary" style={{ width: `${summary.total ? count / summary.total * 100 : 0}%` }} /></div>
              <strong className="text-right">{count}</strong>
            </div>;
          })}
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="font-heading text-lg font-semibold">Destination breakdown</h2>
        <div className="mt-5 space-y-3">
          {destinations.slice(1).map((destination) => <div key={destination} className="flex justify-between border-b border-border pb-2 text-sm">
            <span>{destination}</span><strong>{rows.filter((item) => item.destination === destination).length}</strong>
          </div>)}
        </div>
      </div>
    </div>

    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5">
        <h2 className="font-heading text-lg font-semibold">Filtered shipments</h2>
        <Link to="/orders-&-shipments" className="text-sm font-semibold text-primary hover:underline">Open Orders &amp; Shipments</Link>
      </div>
      <div className="overflow-x-auto">
        <Table className="min-w-[700px]">
          <thead className="bg-muted text-xs uppercase text-muted-foreground"><tr>
            <th className="p-3">Date</th><th className="p-3">Shipment</th><th className="p-3">Customer</th><th className="p-3">Destination</th><th className="p-3">Vehicle</th><th className="p-3">Status</th>
          </tr></thead>
          <tbody>
            {rows.map((item) => <tr key={item.id} className="border-t border-border">
              <td className="p-3">{item.date}</td><td className="p-3 font-mono">{item.id}</td><td className="p-3">{item.customerName}</td><td className="p-3">{item.destination}</td><td className="p-3">{sampleVehicle(item)}</td><td className="p-3">{item.status}</td>
            </tr>)}
            {rows.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No sample shipments match these filters.</td></tr>}
          </tbody>
        </Table>
      </div>
    </div>
  </section>;
}

export function SampleReportPage({ view }: { view: ReportView }) {
  return <div className="min-h-screen bg-background text-foreground">
    <div className="flex min-h-screen">
      <SharedSidebar />
      <main className="min-w-0 flex-1">
        <PageHeader className="min-h-20 px-7 py-4">
          <div><p className="text-xs text-muted-foreground">Illustrative frontend report</p><h1 className="mt-1 text-2xl font-heading font-bold">{labels[view]}</h1></div>
        </PageHeader>
        <div className="mx-auto max-w-[1500px] space-y-6 p-5 md:p-7">
          <nav aria-label="Report pages" className="flex flex-wrap gap-2">
            {([
              ['analytics', 'Analytics Overview', '/analytics-overview'],
              ['consolidation', 'Consolidation Analytics', '/consolidation-analytics'],
              ['financial', 'Financial Logistics Analytics', '/financial-logistics-analytics'],
            ] as const).map(([report, label, path]) => <Link
              key={report}
              to={path}
              aria-current={view === report ? 'page' : undefined}
              className={`rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-secondary ${view === report ? 'border-primary bg-secondary text-secondary-foreground' : 'border-border text-foreground'}`}
            >{label}</Link>)}
          </nav>
          <SampleReportPanel view={view} />
        </div>
      </main>
    </div>
  </div>;
}
