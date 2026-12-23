export interface CargoLoad {
  weight: number;
  volume: number;
}

export interface CapacityLimits {
  maxWeight: number;
  maxVolume: number;
}

export function assessCapacity(loads: readonly CargoLoad[], limits: CapacityLimits) {
  const totalWeight = loads.reduce((sum, load) => sum + load.weight, 0);
  const totalVolume = loads.reduce((sum, load) => sum + load.volume, 0);
  // Ignore only binary floating-point noise when a decimal total equals its limit.
  const exceeds = (total: number, limit: number) =>
    total > limit + Number.EPSILON * Math.max(1, Math.abs(total), Math.abs(limit)) * loads.length;
  const weightExceeded = exceeds(totalWeight, limits.maxWeight);
  const volumeExceeded = exceeds(totalVolume, limits.maxVolume);
  return {
    totalWeight,
    totalVolume,
    weightExceeded,
    volumeExceeded,
    overloaded: weightExceeded || volumeExceeded,
  };
}
