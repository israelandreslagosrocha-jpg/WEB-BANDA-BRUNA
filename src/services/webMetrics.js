export const isVisitId = id => typeof id === 'string' && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(id);

export async function recordVisit(db, sid, action) {
  if (!isVisitId(sid)) return false;
  try {
    const {error} = await db.rpc('record_web_visit', {sid,action}).abortSignal(AbortSignal.timeout(1800));
    return !error;
  } catch {
    return false;
  }
}
