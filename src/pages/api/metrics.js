import { authenticateAdminRequest, createServiceSupabaseClient, jsonResponse } from '../../services/serverAuth.js';
import { allowPublicSubmission, isSameOriginRequest } from '../../services/publicRequestGuards.js';
import { isVisitId, recordVisit } from '../../services/webMetrics.js';
export const prerender = false;
const actions = new Set(['view','booking','seen','start','active','whatsapp']);

export async function POST({request}) {
  if (import.meta.env.PUBLIC_WEB_METRICS_ENABLED !== 'true') return new Response(null,{status:404});
  if (!request.headers.has('origin') || !isSameOriginRequest(request)) return new Response(null,{status:403});
  if (!allowPublicSubmission(request,'metrics',{limit:100,windowMs:60000}).allowed) return new Response(null,{status:429});
  if (!request.headers.get('content-type')?.startsWith('application/json') || Number(request.headers.get('content-length'))>160) return new Response(null,{status:400});
  const {sid,action} = await request.json().catch(()=>null) || {};
  if (!isVisitId(sid) || !actions.has(action)) return new Response(null,{status:400});
  try {
    const ok = await recordVisit(createServiceSupabaseClient(),sid,action);
    return new Response(null,{status:ok?204:503});
  } catch { return new Response(null,{status:503}); }
}

export async function GET({request}) {
  if (!(await authenticateAdminRequest(request)).authorized) return jsonResponse({error:'Acceso restringido.'},401);
  const days=Number(new URL(request.url).searchParams.get('days'));
  if (![1,7,30].includes(days)) return jsonResponse({error:'Período no válido.'},400);
  try {
    const {data,error}=await createServiceSupabaseClient().rpc('web_visit_report',{days});
    if(error || !data) throw new Error();
    return jsonResponse(data);
  } catch { return jsonResponse({error:'Medición pendiente de configuración.'},503); }
}
