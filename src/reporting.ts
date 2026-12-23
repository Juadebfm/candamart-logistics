import { MOCK_SHIPMENTS, type Shipment } from './sampleShipments.ts';

export interface ShipmentReportFilters {
  startDate: string;
  endDate: string;
  destination: string;
  status: string;
  vehicle: string;
  search: string;
}

export const reportDateBounds = {
  startDate: MOCK_SHIPMENTS.reduce((earliest, shipment) => shipment.date < earliest ? shipment.date : earliest, MOCK_SHIPMENTS[0].date),
  endDate: MOCK_SHIPMENTS.reduce((latest, shipment) => shipment.date > latest ? shipment.date : latest, MOCK_SHIPMENTS[0].date),
};

export const defaultReportFilters: ShipmentReportFilters = {
  ...reportDateBounds,
  destination: 'All',
  status: 'All',
  vehicle: 'All',
  search: '',
};

export const sampleVehicle = (shipment: Shipment) =>
  shipment.method === 'Bike express' ? 'Motorcycle' :
  shipment.method === 'Scheduled van' ? 'Van' : 'Unspecified';

export function filterReportShipments(
  filters: ShipmentReportFilters,
  shipments: readonly Shipment[] = MOCK_SHIPMENTS,
): Shipment[] {
  const search = filters.search.trim().toLowerCase();
  return shipments.filter((shipment) =>
    shipment.date >= filters.startDate &&
    shipment.date <= filters.endDate &&
    (filters.destination === 'All' || shipment.destination === filters.destination) &&
    (filters.status === 'All' || shipment.status === filters.status) &&
    (filters.vehicle === 'All' || sampleVehicle(shipment) === filters.vehicle) &&
    (!search || [shipment.id, shipment.orderId, shipment.customerName, shipment.driver, shipment.destination]
      .some((value) => value.toLowerCase().includes(search))),
  );
}

export function summarizeReportShipments(shipments: readonly Shipment[]) {
  const count = (status: Shipment['status']) => shipments.filter((item) => item.status === status).length;
  return {
    total: shipments.length,
    delivered: count('Delivered'),
    failed: count('Failed'),
    delayed: count('Delayed'),
    inTransit: count('In transit'),
    awaitingPickup: count('Awaiting pickup'),
    awaitingPlanning: count('Awaiting planning'),
    readyForDispatch: count('Ready for dispatch'),
    cancelled: count('Cancelled'),
    multiSeller: shipments.filter((item) => item.multiSeller).length,
    assigned: shipments.filter((item) => item.driver !== 'Unassigned').length,
    items: shipments.reduce((sum, item) => sum + item.itemsCount, 0),
  };
}

const csvCell = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;

export function reportCsv(shipments: readonly Shipment[]): string {
  const headers = ['Date', 'Shipment', 'Order', 'Customer', 'Destination', 'Method', 'Vehicle', 'Status', 'Driver', 'Items', 'Sellers'];
  const rows = shipments.map((item) => [
    item.date, item.id, item.orderId, item.customerName, item.destination,
    item.method, sampleVehicle(item), item.status, item.driver, item.itemsCount, item.sellersCount,
  ]);
  return [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
}

export function downloadReportCsv(shipments: readonly Shipment[], filename: string) {
  const csv = reportCsv(shipments);
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
