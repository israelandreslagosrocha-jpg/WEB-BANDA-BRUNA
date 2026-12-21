import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { featuredAlbum, additionalAlbumPlatforms } from '../src/data/featuredAlbum.js';

assert.equal(additionalAlbumPlatforms.length, 4);
assert.equal(new Set(additionalAlbumPlatforms.map(item => item.key)).size, 4);
for (const item of additionalAlbumPlatforms) {
  assert.equal(new URL(item.url).protocol, 'https:');
  assert.ok(!item.url.includes('/artist/'), 'Los enlaces deben dirigir al álbum, no al artista');
}
assert.match(featuredAlbum.youtubeMusicUrl, /playlist\?list=OLAK5uy_/);
assert.ok(!featuredAlbum.youtubeMusicUrl.includes('yXvWp-3sNuM'), 'No confundir álbum con video de la sesión');
const home = await readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
assert.equal((home.match(/<FeaturedSingle \/>/g) || []).length, 1, 'No duplicar sencillo en portada');
const music = await readFile(new URL('../src/pages/musica.astro', import.meta.url), 'utf8');
assert.ok(music.includes('<FeaturedSingle wide />') && !music.includes('<FeaturedAlbum'));
assert.match(music, /const discographyReleases = \[\s*featuredSingle,\s*featuredAlbum,/);
assert.ok(music.includes('Elegir plataforma'));
const landing = await readFile(new URL('../src/pages/[slug].astro', import.meta.url), 'utf8');
assert.ok(landing.includes('additionalAlbumPlatforms.map'));
console.log('OK: cinco plataformas del álbum, YouTube Music separado del video y destacado sin duplicados.');
