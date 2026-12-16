export function setupVisitReport(client) {
  const period = document.getElementById('visit-days');
  const status = document.getElementById('visit-status');
  const report = document.getElementById('visit-data');
  let sequence=0;
  async function load(){
    const current=++sequence;
    if (import.meta.env.PUBLIC_WEB_METRICS_ENABLED !== 'true') {
      status.textContent='Medición desactivada. Los datos se registrarán a partir de su activación.';
      return;
    }
    status.textContent='Consultando visitas…';
    report.hidden=true;
    try {
      const {data:{session}}=await client.auth.getSession();
      const response=await fetch('/api/metrics?days='+period.value,{headers:{Authorization:'Bearer '+session.access_token},cache:'no-store'});
      if(!response.ok) throw new Error();
      const counts=await response.json();
      if(current!==sequence)return;
      for(const label of report.querySelectorAll('[data-metric]')){
        const key=label.dataset.metric;
        label.textContent=key==='conversion' ? (counts.started?(counts.completed/counts.started).toLocaleString('es-CL',{style:'percent',maximumFractionDigits:1}):'—') : counts[key].toLocaleString('es-CL');
      }
      report.hidden=false;
      status.textContent=counts.sessions?'Actividad medida en el sitio público.':'Todavía no hay visitas registradas en este período.';
    } catch {
      if(current===sequence) status.textContent='No se pudo consultar la medición. Revisa la sesión y la configuración de métricas.';
    }
  }
  period.onchange=load;
  document.getElementById('visit-refresh').onclick=load;
  return load;
}
