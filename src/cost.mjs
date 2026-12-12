import { pricing } from './pricing.mjs';

function tokens(value, label) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(label + ' must be a non-negative safe integer');
  }
}
function fraction(value, label) {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new RangeError(label + ' must be between 0 and 1');
  }
}
function model(id) {
  if (typeof id !== 'string' || !Object.hasOwn(pricing, id)) {
    throw new RangeError('Unknown model: ' + id);
  }
  return pricing[id];
}

export function estimate({ modelId, inputTokens, outputTokens, cacheFraction = 0 }) {
  const price = model(modelId);
  tokens(inputTokens, 'inputTokens');
  tokens(outputTokens, 'outputTokens');
  fraction(cacheFraction, 'cacheFraction');
  if (cacheFraction && price.cachedInput === null) {
    throw new RangeError('No verified cache-read rate for ' + modelId);
  }
  const cachedTokens = inputTokens * cacheFraction;
  const usd = ((inputTokens - cachedTokens) * price.input +
    cachedTokens * (price.cachedInput ?? 0) + outputTokens * price.output) / 1e6;
  return { monthlyUsd: usd, yearlyUsd: usd * 12 };
}

export function compare({ modelId, inputTokens, outputTokens, cacheFraction = 0,
  routeModelId, routeFraction = 0 }) {
  fraction(routeFraction, 'routeFraction');
  if (routeFraction > 0 && (!routeModelId || routeModelId === modelId)) {
    throw new RangeError('Choose a different model for routed requests');
  }
  const base = { modelId, inputTokens, outputTokens };
  const baseline = estimate(base);
  const primary = estimate({ ...base, cacheFraction });
  const secondary = routeFraction ? estimate({ ...base, modelId: routeModelId }) : null;
  // Cache fraction applies to traffic kept on the primary model only.
  // The routed workload is assumed to have the same input/output mix.
  const monthlyUsd = primary.monthlyUsd * (1 - routeFraction) +
    (secondary?.monthlyUsd ?? 0) * routeFraction;
  const monthlyDeltaUsd = baseline.monthlyUsd - monthlyUsd;
  return { baseline, scenario: { monthlyUsd, yearlyUsd: monthlyUsd * 12 },
    monthlyDeltaUsd, yearlyDeltaUsd: monthlyDeltaUsd * 12,
    deltaPercent: baseline.monthlyUsd ? monthlyDeltaUsd / baseline.monthlyUsd * 100 : null };
}
