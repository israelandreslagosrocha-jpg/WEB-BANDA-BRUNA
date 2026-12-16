import { getBandMembers, getCustomRole, getMemberVideo } from '../services/socialApi.js';
import { safeWebUrl } from './escapeHtml.js';

export function instagramUrl(value) {
  const input = String(value || '').trim();
  const match = input.match(/^(?:https?:\/\/(?:www\.)?instagram\.com\/|@)?([\w.]{1,30})\/?(?:[?#].*)?$/i);
  if (!match || /^\.|\.$|\.\./.test(match[1])) return '';
  return 'https://www.instagram.com/' + match[1] + '/';
}

export function teamProfile(row, staff = false) {
  const name = row.nombre || '';
  const image = safeWebUrl(row.foto)
    .replace(/^\/assets\/images\/members\//, '/assets/images/banda/')
    .replace('/banda/jaime_cardenas.webp', '/banda/jaime_sanhueza.webp');
  const profiles = [...new Set([row.instagram,row.instagram_secundario].map(instagramUrl).filter(Boolean))];
  return {
    id: row.id, name, image, profiles, instagram: profiles[0] || '',
    initials: name.split(/\s+/).slice(0,2).map(s=>s[0]).join(''),
    role: staff || (row.cargo && row.cargo !== 'Músico') ? row.cargo : getCustomRole(name,row.cargo),
    video: staff ? '' : getMemberVideo(name,'integrantes'),
    bio: row.biografia || 'Integrante oficial de Banda Bruna.'
  };
}

export async function publicMembers(db) {
  const { data, error } = await db.from('integrantes').select('*').eq('activo',true).order('orden');
  if (error) return getBandMembers().map(m=>({...m, video:getMemberVideo(m.name,'integrantes')}));
  return data.map(row=>teamProfile(row));
}
