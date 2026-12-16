import { dayKey } from '../modules/intranet/time.js';

// Supabase entrega las fechas en orden ascendente.
export function concertAgenda(rows, now = new Date()) {
  const today = dayKey(now);
  return {
    next: rows.filter(show => !show.fecha || show.fecha >= today),
    past: rows.filter(show => show.fecha && show.fecha < today).reverse()
  };
}
