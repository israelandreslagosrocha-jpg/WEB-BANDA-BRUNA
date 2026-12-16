const windowMs = 30 * 60 * 1000;
export function visitId() {
  if (import.meta.env.PUBLIC_WEB_METRICS_ENABLED !== 'true') return;
  if (/^\/admin(?:\/|$)/.test(location.pathname) || navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  try {
    const key = 'bruna-visit';
    const last = JSON.parse(sessionStorage.getItem(key) || 'null');
    const now = Date.now();
    const id = last && now-last.time < windowMs ? last.id : crypto.randomUUID();
    sessionStorage.setItem(key,JSON.stringify({id,time:now}));
    return id;
  } catch { return; }
}

export function trackVisit() {
  if (!visitId()) return;
  const send = action => {
    const sid = visitId();
    if (!sid) return;
    fetch('/api/metrics',{method:'POST',keepalive:true,credentials:'omit',referrerPolicy:'origin',
      headers:{'Content-Type':'application/json'},body:JSON.stringify({sid,action})}).catch(()=>{});
  };
  send(/^\/contrataciones\/?$/.test(location.pathname)?'booking':'view');
  document.addEventListener('click',e=>{
    const link=e.target.closest?.('a[href]');
    if(link && ['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(link.hostname)) send('whatsapp');
  });
  const form=document.getElementById('quote-form-extended');
  if(!form) return;
  let lastInput=0;
  const onEdit=()=>{
    const now=Date.now();
    if(now-lastInput<60000)return;
    send(now-lastInput>=windowMs?'start':'active');
    lastInput=now;
  };
  form.addEventListener('input',onEdit);
  form.addEventListener('change',onEdit);
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(entries=>{
      if(entries.some(e=>e.isIntersecting)){ send('seen'); observer.disconnect(); }
    },{rootMargin:'-60px 0px -60px 0px'});
    observer.observe(form);
  }
}
