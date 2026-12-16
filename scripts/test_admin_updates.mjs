import assert from 'node:assert/strict';
import { concertAgenda } from '../src/utils/concertAgenda.js';
import { teamProfile, instagramUrl } from '../src/utils/team.js';
import { recordVisit } from '../src/services/webMetrics.js';
import { featuredSingle } from '../src/data/featuredSingle.js';

const rows=[13,14,15,16].map(d=>({fecha:'2026-12-'+d}));
const {next,past}=concertAgenda(rows,new Date('2026-12-16T02:59:59Z'));
assert.deepEqual(next,rows.slice(2));
assert.deepEqual(past,[rows[1],rows[0]]);
assert.deepEqual(concertAgenda(rows,new Date('2026-12-16T03:00:00Z')).next,[rows[3]]);
const [samuel,matias]=[{nombre:'Samuel Vega',instagram:'@zam_phoenix_',instagram_secundario:'@zpx_studio'},{nombre:'Matías Muñoz',cargo:'Apoyo Técnico',instagram:'@matimunoz922'}].map(row=>teamProfile(row,true));
assert.equal(samuel.profiles.length,2);
assert.equal(matias.role,'Apoyo Técnico');
assert.equal(matias.instagram,'https://www.instagram.com/matimunoz922/');
assert.equal(instagramUrl('https://instagram.com.ejemplo.cl/user'),'');
assert.equal(featuredSingle.platforms.length,3);
assert.equal(await recordVisit({},crypto.randomUUID(),'sent'),false);
console.log('OK agenda, equipo, sencillo y aislamiento de errores de medición');
