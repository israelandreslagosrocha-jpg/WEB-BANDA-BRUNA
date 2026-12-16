export function validEndpoint(value){
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&(!u.port||u.port==='443')&&['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com'].includes(u.hostname)&&u.pathname.length>1;}catch{return false;}
}
export function validateSubscription(value){
 if(!value||!validEndpoint(value.endpoint))throw new Error('Servicio push no compatible.');
 if(!/^[A-Za-z0-9_-]{87}$/.test(value.keys?.p256dh||'')||!/^[A-Za-z0-9_-]{22}$/.test(value.keys?.auth||''))throw new Error('Suscripción push inválida.');
 return {endpoint:value.endpoint,keys:{p256dh:value.keys.p256dh,auth:value.keys.auth}};
}
export function pushPayload(entry){return JSON.stringify({title:'Banda Bruna · Novedades',body:'Tienes un nuevo aviso en tu intranet. Ingresa para revisarlo.',url:'/admin/personal',tag:`intranet-${entry.id}`});}

// No exponer el endpoint, las claves ni los detalles de Postgres en el navegador.
export function registrationFailure(code) {
 if (code === '23503') return {status:409,error:'Esta cuenta no figura en el registro de músicos. Entra con tu cuenta personal de la banda o avisa a administración.'};
 if (code === '23505' || code === '42501') return {status:409,error:'No se pudo vincular este navegador a tu cuenta. Comprueba que usas tu cuenta personal y vuelve a activar los avisos.'};
 if (code === 'PGRST301' || code === 'PGRST303') return {status:401,error:'Tu sesión expiró. Vuelve a iniciar sesión para activar los avisos.'};
 return {status:503,error:'No pudimos confirmar el registro del dispositivo. Vuelve a intentarlo en unos minutos.'};
}
