// USD per million tokens. Standard, short context (OpenAI) or global (Mistral).
export const checkedOn = '2026-12-12';
const openai = 'https://developers.openai.com/api/docs/pricing';
const mistral = 'https://docs.mistral.ai/inference/pricing';
const rates = [
  ['gpt-6.3-astra', 'OpenAI', 8, 40, .40, 'Standard · short context', openai],
  ['gpt-6.2-sol', 'OpenAI', 2, 10, .10, 'Standard · short context', openai],
  ['gpt-6.1-terra', 'OpenAI', 1, 5, .05, 'Standard · short context', openai],
  ['gpt-6-luna', 'OpenAI', .10, .50, .01, 'Standard · short context', openai],
  ['mistral-large-4-0', 'Mistral', .70, 2.10, .07, 'Standard · global', mistral],
  ['mistral-small-2603', 'Mistral', .15, .60, null, 'Standard · global', mistral],
  ['ministral-3b-2512', 'Mistral', .10, .10, null, 'Standard · global', mistral],
];
export const pricing = Object.freeze(Object.fromEntries(rates.map(
  ([id, provider, input, output, cachedInput, tier, source]) =>
    [id, Object.freeze({ id, provider, input, output, cachedInput, tier, source })],
)));
