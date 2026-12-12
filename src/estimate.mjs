import { compare } from './cost.mjs';
import { checkedOn, pricing } from './pricing.mjs';
const usage = 'npm run estimate -- <model> <monthly input tokens> <monthly output tokens> [cache fraction] [route model] [route fraction]';
const args = process.argv.slice(2);
if (args.length === 1 && args[0] === '--models') {
  console.table(Object.values(pricing).map(({ source, ...rate }) => rate));
} else if (args.length === 1 && args[0] === '--help') {
  console.log(usage);
} else {
  try {
    if (![3, 4, 6].includes(args.length) || args.some((arg) => !arg.trim())) {
      throw new Error('Supply three, four, or six non-empty arguments.');
    }
    const [modelId, input, output, cached = '0', routeModelId, routed = '0'] = args;
    const result = compare({ modelId, inputTokens: Number(input), outputTokens: Number(output),
      cacheFraction: Number(cached), routeModelId, routeFraction: Number(routed) });
    console.log(JSON.stringify({ currency: 'USD', pricingCheckedOn: checkedOn, ...result },
      (key, value) => typeof value === 'number' ? Number(value.toFixed(8)) : value, 2));
  } catch (error) {
    console.error(error.message + '\n' + usage);
    process.exitCode = 1;
  }
}
