import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { PageHeader, SharedSidebar } from '../components/AppNavigation';
import { Input, Select } from '../components/ui';
import { samplePricingRules, sampleZones, vehicleCategory } from '../sampleCommercial';
import { calculateQuote, formatKobo, quoteEligibility, type ServiceLevel } from '../quoteEngine';

const defaults = {
  zoneId: '3',
  vehicle: '1.5T panel van',
  serviceLevel: 'Scheduled consolidated' as ServiceLevel,
  pickupStops: '3',
  packedKg: '136',
  volumeM3: '1.04',
  distanceKm: '38.6',
  specialHandling: true,
  oversized: false,
  // Derived from the previous prototype's default illustrative cost estimate.
  estimatedOperatingCostNaira: '21394.40',
  proposedSellerContributionNaira: '0',
  proposedPlatformSubsidyNaira: '0',
};

type Scenario = typeof defaults;

const amount = (value: string) => value.trim() === '' ? undefined : Number(value);

export default function DeliveryQuoteSimulator() {
  const [scenario, setScenario] = useState<Scenario>(defaults);
  const update = <K extends keyof Scenario>(key: K, value: Scenario[K]) =>
    setScenario((current) => ({ ...current, [key]: value }));

  const zone = sampleZones.find((item) => item.id === scenario.zoneId);
  const category = vehicleCategory(scenario.vehicle);
  const rule = samplePricingRules.find((item) =>
    item.zone === zone?.name && item.vehicle === (category === 'Bike' ? 'Motorcycle' : category),
  );
  const ineligible = quoteEligibility(zone, rule, scenario.vehicle, scenario.serviceLevel);
  let calculationError = ineligible;
  let quote: ReturnType<typeof calculateQuote> | null = null;
  if (!calculationError && rule) {
    try {
      quote = calculateQuote(rule, {
        pickupStops: Number(scenario.pickupStops),
        serviceLevel: scenario.serviceLevel,
        packedKg: Number(scenario.packedKg),
        volumeM3: Number(scenario.volumeM3),
        distanceKm: Number(scenario.distanceKm),
        specialHandling: scenario.specialHandling,
        oversized: scenario.oversized,
        estimatedOperatingCostNaira: amount(scenario.estimatedOperatingCostNaira),
        proposedSellerContributionNaira: amount(scenario.proposedSellerContributionNaira),
        proposedPlatformSubsidyNaira: amount(scenario.proposedPlatformSubsidyNaira),
      });
    } catch (error) {
      calculationError = error instanceof Error ? error.message : 'The scenario could not be calculated.';
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <SharedSidebar />
        <main className="min-w-0 flex-1">
          <PageHeader className="min-h-20 justify-between gap-4 px-7 py-4">
            <div>
              <p className="text-xs text-muted-foreground">Configuration / Delivery pricing / Test scenario</p>
              <h1 className="mt-1 text-2xl font-heading font-bold">Delivery Quote Simulator</h1>
            </div>
            <button
              type="button"
              onClick={() => setScenario(defaults)}
              className="min-h-11 rounded-lg border border-border px-4 text-sm font-semibold hover:bg-muted"
            >
              Reset sample
            </button>
          </PageHeader>

          <div className="mx-auto max-w-[1500px] space-y-6 p-5 md:p-7">
            <div className="flex gap-3 rounded-xl border border-accent/30 bg-accent p-4 text-sm text-accent-foreground">
              <Icon icon="lucide:circle-alert" className="mt-0.5 shrink-0 text-lg" />
              <p>All zones, tariffs, costs and payer amounts here are illustrative local samples. A draft or review rule is not an approved customer quote.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              <section className="space-y-5" aria-label="Quote inputs">
                <div className="rounded-xl border border-border bg-card p-5">
                  <h2 className="text-lg font-heading font-semibold">Route and shipment</h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-semibold">
                      Destination zone
                      <Select value={scenario.zoneId} onChange={(e) => update('zoneId', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal">
                        {sampleZones.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.status}</option>)}
                      </Select>
                    </label>
                    <label className="text-sm font-semibold">
                      Vehicle
                      <Select value={scenario.vehicle} onChange={(e) => update('vehicle', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal">
                        <option>1.5T panel van</option>
                        <option>Motorcycle</option>
                        <option>Car</option>
                        <option>3T truck</option>
                      </Select>
                    </label>
                    <label className="text-sm font-semibold">
                      Service level
                      <Select value={scenario.serviceLevel} onChange={(e) => update('serviceLevel', e.target.value as ServiceLevel)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal">
                        <option>Scheduled consolidated</option>
                        <option>Express direct</option>
                      </Select>
                    </label>
                    <label className="text-sm font-semibold">
                      Seller pickup stops
                      <Input type="number" min="1" step="1" value={scenario.pickupStops} onChange={(e) => update('pickupStops', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal" />
                    </label>
                    <label className="text-sm font-semibold">
                      Packed weight (kg)
                      <Input type="number" min="0" step="any" value={scenario.packedKg} onChange={(e) => update('packedKg', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal" />
                    </label>
                    <label className="text-sm font-semibold">
                      Package volume (m³)
                      <Input type="number" min="0" step="any" value={scenario.volumeM3} onChange={(e) => update('volumeM3', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal" />
                    </label>
                    <label className="text-sm font-semibold">
                      Estimated road distance (km)
                      <Input type="number" min="0" step="any" value={scenario.distanceKm} onChange={(e) => update('distanceKm', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal" />
                    </label>
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                  <h2 className="text-lg font-heading font-semibold">Handling and payer assumptions</h2>
                  <div className="mt-4 space-y-3">
                    <label className="flex items-center gap-3 text-sm"><Input type="checkbox" checked={scenario.specialHandling} onChange={(e) => update('specialHandling', e.target.checked)} /> Special handling</label>
                    <label className="flex items-center gap-3 text-sm"><Input type="checkbox" checked={scenario.oversized} onChange={(e) => update('oversized', e.target.checked)} /> Oversized item</label>
                  </div>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <label className="text-sm font-semibold">Estimated operating cost (₦)
                      <Input type="number" min="0" step="0.01" value={scenario.estimatedOperatingCostNaira} onChange={(e) => update('estimatedOperatingCostNaira', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal" />
                    </label>
                    <label className="text-sm font-semibold">Proposed seller contribution (₦)
                      <Input type="number" min="0" step="0.01" value={scenario.proposedSellerContributionNaira} onChange={(e) => update('proposedSellerContributionNaira', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal" />
                    </label>
                    <label className="text-sm font-semibold">Proposed platform subsidy (₦)
                      <Input type="number" min="0" step="0.01" value={scenario.proposedPlatformSubsidyNaira} onChange={(e) => update('proposedPlatformSubsidyNaira', e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-input bg-background px-3 font-normal" />
                    </label>
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">Cost is a user-editable estimate. Contribution and subsidy are proposed amounts only; approval is not simulated.</p>
                </div>
              </section>

              <section className="space-y-5" aria-label="Quote results">
                <div className="rounded-xl border border-border bg-card p-5">
                  <h2 className="text-lg font-heading font-semibold">Applicable sample rule</h2>
                  <p className="mt-2 font-semibold">{rule ? `${rule.code} · ${rule.version} · ${rule.name}` : 'No matching rule'}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{rule ? `${rule.status} · ${rule.zone} · ${rule.vehicle}` : 'Select a configured zone and vehicle.'}</p>
                  <p className="mt-3 text-xs text-muted-foreground">{zone?.locations} · {zone?.hours}</p>
                </div>

                {calculationError && <div role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 p-5 text-sm text-destructive">{calculationError}</div>}

                {quote && (
                  <>
                    <div className="rounded-xl bg-primary p-6 text-primary-foreground shadow-theme">
                      <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Illustrative customer fee</p>
                      <p className="mt-2 text-3xl font-heading font-bold">{formatKobo(quote.customerFeeKobo)}</p>
                      <div className="mt-5 grid gap-4 border-t border-primary-foreground/20 pt-4 sm:grid-cols-3">
                        <div><p className="text-xs opacity-80">Undiscounted tariff</p><p className="font-semibold">{formatKobo(quote.tariffKobo)}</p></div>
                        <div><p className="text-xs opacity-80">Customer reduction</p><p className="font-semibold">{formatKobo(quote.tariffKobo - quote.customerFeeKobo)}</p></div>
                        <div><p className="text-xs opacity-80">Estimated margin</p><p className="font-semibold">{quote.estimatedMarginKobo === null ? 'Enter cost estimate' : formatKobo(quote.estimatedMarginKobo)}</p></div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-5">
                      <h2 className="text-lg font-heading font-semibold">Transparent calculation</h2>
                      <p className="mt-1 text-xs text-muted-foreground">Chargeable weight {quote.chargeableKg.toFixed(2)} kg = max(packed {Number(scenario.packedKg).toFixed(2)} kg, volumetric {quote.volumetricKg.toFixed(2)} kg).</p>
                      <dl className="mt-5 space-y-2 text-sm">
                        {[
                          ['Base fee', quote.baseKobo],
                          ['Distance', quote.distanceKobo],
                          ['Chargeable weight', quote.weightKobo],
                          ['Pickup stops', quote.pickupKobo],
                          ['Oversized', quote.oversizedKobo],
                          ['Special handling', quote.handlingKobo],
                          ['Minimum adjustment', quote.minimumAdjustmentKobo],
                          ['Scheduled discount', -quote.scheduledDiscountKobo],
                          ['Consolidation discount', -quote.consolidationDiscountKobo],
                          ['Seller contribution', -quote.sellerContributionKobo],
                          ['Platform subsidy', -quote.platformSubsidyKobo],
                        ].map(([label, value]) => (
                          <div key={label} className="flex justify-between gap-4"><dt className="text-muted-foreground">{label}</dt><dd className="font-medium">{formatKobo(value as number)}</dd></div>
                        ))}
                      </dl>
                      <div className="mt-4 flex justify-between border-t border-border pt-4 font-bold"><span>Customer fee</span><span>{formatKobo(quote.customerFeeKobo)}</span></div>
                      <p className="mt-3 text-xs text-muted-foreground">
                        Estimated margin = customer fee + seller contribution − estimated operating cost.
                        {quote.estimatedOperatingCostKobo !== null && ` Cost: ${formatKobo(quote.estimatedOperatingCostKobo)}.`}
                      </p>
                    </div>
                  </>
                )}
                <Link to="/pricing-rules" className="inline-flex min-h-11 items-center rounded-lg border border-border bg-card px-4 text-sm font-semibold hover:bg-muted">Review sample pricing rules</Link>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
