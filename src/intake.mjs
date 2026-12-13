import { validateIntake, responseSchema, intakePrompt } from './intake-schema.mjs';
// Server-only. Fail closed until an atomic, durable budget reservation is configured.
export async function extractWorkload(description, { reserve, apiKey = process.env.GEMINI_API_KEY, model = process.env.GEMINI_MODEL, fetcher = fetch } = {}) {
  const fallback = {ok:false,message:'AI intake unavailable. Enter your workload manually.'};
  if (typeof description !== 'string' || !description.trim() || description.length > 2000) return {...fallback,message:'Enter 1–2000 characters or use manual entry.'};
  if (!apiKey || !model || typeof reserve !== 'function') return fallback;
  try {
    if (!await reserve()) return fallback;
    const response = await fetcher('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent', {
      method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':apiKey},
      signal:AbortSignal.timeout(10000),
      body:JSON.stringify({systemInstruction:{parts:[{text:intakePrompt}]},contents:[{parts:[{text:description}]}],generationConfig:{responseMimeType:'application/json',responseSchema,maxOutputTokens:2048}})
    });
    if (!response.ok) return fallback;
    const data = await response.json();
    const raw = data.candidates?.[0]?.content?.parts?.map(p=>p.text??'').join('');
    return {ok:true,lines:validateIntake(JSON.parse(raw)),requiresReview:true};
  } catch { return fallback; }
}
