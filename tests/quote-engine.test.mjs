import test from 'node:test';
import assert from 'node:assert/strict';
import { samplePricingRules, sampleZones } from '../src/sampleCommercial.ts';
import { calculateQuote, quoteEligibility } from '../src/quoteEngine.ts';

const lekki = samplePricingRules[0];
const defaultInput = {
  pickupStops: 3,
  serviceLevel: 'Scheduled consolidated',
  packedKg: 136,
  volumeM3: 1.04,
  distanceKm: 38.6,
  specialHandling: true,
  oversized: false,
  estimatedOperatingCostNaira: 21394.40,
};

test('sample quote follows tariff, discounts, payer split and margin equation', () => {
  const quote = calculateQuote(lekki, defaultInput);
  assert.equal(quote.volumetricKg, 208);
  assert.equal(quote.chargeableKg, 208);
  assert.equal(quote.rawKobo, 3_432_200);
  assert.equal(quote.tariffKobo, 3_432_200);
  assert.equal(quote.scheduledDiscountKobo, 343_220);
  assert.equal(quote.consolidationDiscountKobo, 140_000);
  assert.equal(quote.customerFeeKobo, 2_948_980);
  assert.equal(quote.estimatedMarginKobo, 809_540);
  assert.equal(
    quote.customerFeeKobo + quote.sellerContributionKobo + quote.platformSubsidyKobo,
    quote.discountedKobo,
  );
});

test('minimum applies before discounts and proposed payers cannot make the fee negative', () => {
  const rule = { ...lekki, baseFee: 0, perKm: 0, pickup: 0, weightRate: '0/kg', minimum: 5000 };
  const quote = calculateQuote(rule, {
    ...defaultInput, pickupStops: 1, packedKg: 0, volumeM3: 0,
    distanceKm: 0, specialHandling: false, estimatedOperatingCostNaira: undefined,
    proposedSellerContributionNaira: 10_000, proposedPlatformSubsidyNaira: 10_000,
  });
  assert.equal(quote.minimumAdjustmentKobo, 500_000);
  assert.equal(quote.tariffKobo, 500_000);
  assert.equal(quote.discountedKobo, 450_000);
  assert.equal(quote.sellerContributionKobo, 450_000);
  assert.equal(quote.platformSubsidyKobo, 0);
  assert.equal(quote.customerFeeKobo, 0);
  assert.equal(quote.estimatedMarginKobo, null);
});

test('a direct service does not receive scheduled or consolidation discounts', () => {
  const quote = calculateQuote(lekki, { ...defaultInput, serviceLevel: 'Express direct' });
  assert.equal(quote.scheduledDiscountKobo, 0);
  assert.equal(quote.consolidationDiscountKobo, 0);
  assert.equal(quote.customerFeeKobo, quote.tariffKobo);
});

test('unavailable and incomplete samples do not produce a quote', () => {
  assert.equal(quoteEligibility(sampleZones[2], lekki, '1.5T panel van', 'Scheduled consolidated'), null);
  assert.match(quoteEligibility(sampleZones[3], samplePricingRules[3], 'Car', 'Scheduled consolidated'), /approval/);
  assert.match(quoteEligibility(sampleZones[0], samplePricingRules[1], 'Motorcycle', 'Scheduled consolidated'), /Consolidation/);
  assert.match(quoteEligibility(sampleZones[0], samplePricingRules[1], 'Motorcycle', 'Express direct'), /divisor/);
  assert.match(quoteEligibility(sampleZones[2], lekki, '3T truck', 'Scheduled consolidated'), /vehicle/);
});

test('invalid quantities and missing divisor fail closed', () => {
  assert.throws(() => calculateQuote(lekki, { ...defaultInput, pickupStops: 1.5 }), /whole pickup/);
  assert.throws(() => calculateQuote(lekki, { ...defaultInput, packedKg: -1 }), /non-negative/);
  assert.throws(() => calculateQuote({ ...lekki, volumetricDivisorCm3PerKg: undefined }, defaultInput), /divisor/);
});
