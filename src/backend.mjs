import { createHmac } from 'node:crypto';
export function createBackend({url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY,fetcher=fetch}={}) {
 if (!url || !key) throw new Error('Backend not configured');
 const request=async(path,method='GET',body)=>{
  const response=await fetcher(new URL('/rest/v1/'+path,url),{method,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=representation'},body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(8000)});
  if(!response.ok) throw new Error('Storage unavailable');
  return response.status===204?null:response.json();
 };
 return {
  reserve:(bucket,units,limit)=>request('rpc/reserve_usage','POST',{p_bucket:bucket,p_units:units,p_limit:limit}),
  async saveReport(payload){const rows=await request('reports','POST',{payload});return rows[0].id;},
  async getReport(id){if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))return null;const rows=await request('reports?id=eq.'+id+'&select=id,payload');return rows[0]??null;},
  async saveLead({reportId,email,company,role,spendBand}){if(typeof email!=='string'||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Invalid email');return request('leads','POST',{report_id:reportId,email:email.trim().toLowerCase(),company,role,spend_band:spendBand});}
 };
}
// Only pass a trusted platform-derived client IP, never an arbitrary client header.
export async function reserveIntake(backend,ip,{secret=process.env.RATE_LIMIT_SECRET,requestCostMicros,now=new Date()}={}){
 if(!secret||!ip||!Number.isSafeInteger(requestCostMicros)||requestCostMicros<=0)return false;
 const day=now.toISOString().slice(0,10);
 const hash=createHmac('sha256',secret).update(ip).digest('hex');
 if(!await backend.reserve('intake:'+day+':'+hash,1,10))return false;
 return (await backend.reserve('budget:'+day,requestCostMicros,5000000))===true;
}
