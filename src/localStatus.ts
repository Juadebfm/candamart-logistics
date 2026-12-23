export function requestPlanApproval<T extends { id: string; status: string }>(plans: readonly T[], requestedId: string): T[] {
  return plans.map((plan) =>
    plan.id === requestedId && plan.status === 'Optimized'
      ? { ...plan, status: 'Pending approval' }
      : plan,
  );
}
