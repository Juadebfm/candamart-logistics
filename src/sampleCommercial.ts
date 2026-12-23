// Illustrative frontend fixtures copied from Pricing Rules and Zone Management.
// These are not approved tariffs or persisted service records.
export interface SampleZone {
  id: string;
  name: string;
  locations: string;
  serviceability: 'Serviceable' | 'Conditional';
  vehicles: string[];
  methods: string[];
  hours: string;
  window: string;
  activity: string;
  status: 'Active' | 'Review';
}

export interface SamplePricingRule {
  id: string;
  name: string;
  code: string;
  version: string;
  date: string;
  vehicle: string;
  zone: string;
  baseFee: number;
  perKm: number;
  pickup: number;
  weightRate: string;
  oversized: number;
  handling: number;
  minimum: number;
  status: 'Draft' | 'Approved' | 'Review' | 'Blocked';
  volumetricDivisorCm3PerKg?: number;
  scheduledDiscountPercent?: number;
  consolidationDiscountPerExtraStop?: number;
}

export const sampleZones: SampleZone[] = [
  { id: '1', name: 'Ikeja & Mainland', locations: 'Ikeja, Ogba, Maryland, Gbagada', serviceability: 'Serviceable', vehicles: ['Bike', 'Car', 'Van'], methods: ['Express', 'Scheduled'], hours: '08:00–18:00', window: 'Same day est.', activity: '48 sellers · 112 shipments', status: 'Active' },
  { id: '2', name: 'Yaba & Surulere', locations: 'Yaba, Sabo, Tejuosho, Ojuelegba', serviceability: 'Serviceable', vehicles: ['Bike', 'Car', 'Van'], methods: ['Scheduled', 'Consolidated'], hours: '08:00–19:00', window: '1–2 day est.', activity: '35 sellers · 74 shipments', status: 'Active' },
  { id: '3', name: 'Lekki & Victoria Island', locations: 'Lekki Phase 1, VI, Ikoyi', serviceability: 'Serviceable', vehicles: ['Bike', 'Car', 'Van', 'Pickup'], methods: ['All configured methods'], hours: '09:00–20:00', window: 'Same day est.', activity: '52 sellers · 138 shipments', status: 'Active' },
  { id: '4', name: 'Ajah & Ibeju-Lekki', locations: 'Ajah, Sangotedo, Awoyaya', serviceability: 'Conditional', vehicles: ['Car', 'Van'], methods: ['Scheduled only'], hours: '09:00–17:00', window: '1–2 day est.', activity: '17 sellers · 29 shipments', status: 'Review' },
];

export const samplePricingRules: SamplePricingRule[] = [
  { id: '1', name: 'Lekki van scheduled', code: 'PR-LEK-011', version: 'v3', date: '01 Dec 2025', vehicle: 'Van', zone: 'Lekki & Victoria Island', baseFee: 4500, perKm: 220, pickup: 800, weightRate: '85/kg', oversized: 2000, handling: 1250, minimum: 5000, status: 'Draft', volumetricDivisorCm3PerKg: 5000, scheduledDiscountPercent: 10, consolidationDiscountPerExtraStop: 700 },
  { id: '2', name: 'Mainland motorcycle express', code: 'PR-MAI-007', version: 'v5', date: '20 Nov 2025', vehicle: 'Motorcycle', zone: 'Ikeja & Mainland', baseFee: 2100, perKm: 140, pickup: 500, weightRate: '60/kg', oversized: 0, handling: 450, minimum: 2500, status: 'Approved' },
  { id: '3', name: 'Yaba consolidated van', code: 'PR-YAB-014', version: 'v2', date: '01 Dec 2025', vehicle: 'Van', zone: 'Yaba & Surulere', baseFee: 3800, perKm: 190, pickup: 700, weightRate: '75/kg', oversized: 1800, handling: 950, minimum: 4200, status: 'Review' },
  { id: '4', name: 'Ajah scheduled delivery', code: 'PR-AJAH-004', version: 'v2', date: 'proposed', vehicle: 'Car', zone: 'Ajah & Ibeju-Lekki', baseFee: 5000, perKm: 240, pickup: 900, weightRate: '95/kg', oversized: 2500, handling: 1500, minimum: 5800, status: 'Blocked' },
];

export const vehicleCategory = (vehicle: string) =>
  vehicle === 'Motorcycle' ? 'Bike' : vehicle.includes('van') ? 'Van' : vehicle.includes('truck') ? 'Truck' : vehicle;
