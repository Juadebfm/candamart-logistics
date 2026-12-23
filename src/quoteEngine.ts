import { vehicleCategory, type SamplePricingRule, type SampleZone } from './sampleCommercial.ts';

export type ServiceLevel = 'Scheduled consolidated' | 'Express direct';

export interface QuoteInput {
  pickupStops: number;
  serviceLevel: ServiceLevel;
  packedKg: number;
  volumeM3: number;
  distanceKm: number;
  oversized: boolean;
  specialHandling: boolean;
  estimatedOperatingCostNaira?: number;
  proposedSellerContributionNaira?: number;
  proposedPlatformSubsidyNaira?: number;
}

export interface QuoteBreakdown {
  volumetricKg: number;
  chargeableKg: number;
  baseKobo: number;
  distanceKobo: number;
  weightKobo: number;
  pickupKobo: number;
  oversizedKobo: number;
  handlingKobo: number;
  rawKobo: number;
  minimumAdjustmentKobo: number;
  tariffKobo: number;
  scheduledDiscountKobo: number;
  consolidationDiscountKobo: number;
  discountedKobo: number;
  sellerContributionKobo: number;
  platformSubsidyKobo: number;
  customerFeeKobo: number;
  estimatedOperatingCostKobo: number | null;
  estimatedMarginKobo: number | null;
}

export const formatKobo = (kobo: number) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(kobo / 100);

const toKobo = (naira: number) => Math.round(naira * 100);

export function quoteEligibility(
  zone: SampleZone | undefined,
  rule: SamplePricingRule | undefined,
  vehicle: string,
  service: ServiceLevel,
): string | null {
  if (!zone) return 'Select a configured zone.';
  if (zone.status !== 'Active' || zone.serviceability !== 'Serviceable') {
    return 'This zone needs operational approval before a quote can be shown.';
  }
  const category = vehicleCategory(vehicle);
  if (!zone.vehicles.includes(category)) return 'The selected vehicle is not supported in this zone.';
  const method = service === 'Express direct' ? 'Express' : 'Scheduled';
  if (!zone.methods.includes('All configured methods') && !zone.methods.some((value) => value.includes(method))) {
    return 'The selected service is not configured in this zone.';
  }
  if (service === 'Scheduled consolidated' &&
      !zone.methods.includes('All configured methods') &&
      !zone.methods.some((value) => value.includes('Consolidated'))) {
    return 'Consolidation is not configured in this zone.';
  }
  if (!rule || rule.zone !== zone.name || rule.vehicle !== (category === 'Bike' ? 'Motorcycle' : category)) {
    return 'No illustrative pricing rule matches this zone and vehicle.';
  }
  if (rule.status === 'Blocked') return 'This pricing rule is blocked.';
  if (!rule.volumetricDivisorCm3PerKg) return 'The sample rule has no volumetric divisor; a quote cannot be calculated.';
  return null;
}

export function calculateQuote(rule: SamplePricingRule, input: QuoteInput): QuoteBreakdown {
  const values = [input.pickupStops, input.packedKg, input.volumeM3, input.distanceKm];
  if (values.some((value) => !Number.isFinite(value) || value < 0) ||
      !Number.isInteger(input.pickupStops) || input.pickupStops < 1) {
    throw new Error('Enter non-negative measurements and at least one whole pickup stop.');
  }
  const divisor = rule.volumetricDivisorCm3PerKg;
  if (!divisor || !Number.isFinite(divisor) || divisor <= 0) {
    throw new Error('This pricing rule needs a valid volumetric divisor.');
  }
  for (const value of [input.estimatedOperatingCostNaira, input.proposedSellerContributionNaira, input.proposedPlatformSubsidyNaira]) {
    if (value !== undefined && (!Number.isFinite(value) || value < 0)) {
      throw new Error('Cost and payer amounts must be non-negative numbers.');
    }
  }
  const weightRate = Number.parseFloat(rule.weightRate);
  if (!Number.isFinite(weightRate) || weightRate < 0) throw new Error('This pricing rule needs a valid weight rate.');

  const volumetricKg = input.volumeM3 * 1_000_000 / divisor;
  const chargeableKg = Math.max(input.packedKg, volumetricKg);
  const baseKobo = toKobo(rule.baseFee);
  const distanceKobo = toKobo(rule.perKm * input.distanceKm);
  const weightKobo = toKobo(weightRate * chargeableKg);
  const pickupKobo = toKobo(rule.pickup * input.pickupStops);
  const oversizedKobo = input.oversized ? toKobo(rule.oversized) : 0;
  const handlingKobo = input.specialHandling ? toKobo(rule.handling) : 0;
  const rawKobo = baseKobo + distanceKobo + weightKobo + pickupKobo + oversizedKobo + handlingKobo;
  const tariffKobo = Math.max(toKobo(rule.minimum), rawKobo);
  const minimumAdjustmentKobo = tariffKobo - rawKobo;
  const scheduledDiscountKobo = input.serviceLevel === 'Scheduled consolidated'
    ? Math.min(tariffKobo, Math.round(tariffKobo * (rule.scheduledDiscountPercent ?? 0) / 100))
    : 0;
  const consolidationDiscountKobo = input.serviceLevel === 'Scheduled consolidated'
    ? Math.min(tariffKobo - scheduledDiscountKobo, toKobo((rule.consolidationDiscountPerExtraStop ?? 0) * (input.pickupStops - 1)))
    : 0;
  const discountedKobo = tariffKobo - scheduledDiscountKobo - consolidationDiscountKobo;
  const sellerContributionKobo = Math.min(discountedKobo, toKobo(input.proposedSellerContributionNaira ?? 0));
  const platformSubsidyKobo = Math.min(discountedKobo - sellerContributionKobo, toKobo(input.proposedPlatformSubsidyNaira ?? 0));
  const customerFeeKobo = discountedKobo - sellerContributionKobo - platformSubsidyKobo;
  const estimatedOperatingCostKobo = input.estimatedOperatingCostNaira === undefined
    ? null : toKobo(input.estimatedOperatingCostNaira);
  const estimatedMarginKobo = estimatedOperatingCostKobo === null
    ? null : customerFeeKobo + sellerContributionKobo - estimatedOperatingCostKobo;

  return {
    volumetricKg, chargeableKg, baseKobo, distanceKobo, weightKobo, pickupKobo,
    oversizedKobo, handlingKobo, rawKobo, minimumAdjustmentKobo, tariffKobo,
    scheduledDiscountKobo, consolidationDiscountKobo, discountedKobo,
    sellerContributionKobo, platformSubsidyKobo, customerFeeKobo,
    estimatedOperatingCostKobo, estimatedMarginKobo,
  };
}
