// Título verificado en Spotify; portada de Cloudinary proporcionada por el propietario.
export const featuredAlbum = Object.freeze({
  title: 'Sesión Fiestas Patrias',
  year: '2026',
  type: 'Álbum en vivo',
  cover: 'https://res.cloudinary.com/dhgifjpkh/image/upload/v1793245673/compressed_portada_sesion_en_vivo_uvx8ma.webp',
  link: '/sesion-fiestas-patrias',
  spotifyUrl: 'https://open.spotify.com/intl-es/album/0NiNk9a9cYn3SnK43lcR0x',
  appleMusicUrl: 'https://music.apple.com/cl/album/sesi%C3%B3n-fiestas-patrias/6828256096',
  deezerUrl: 'https://www.deezer.com/album/1133445221',
  youtubeMusicUrl: 'https://music.youtube.com/playlist?list=OLAK5uy_mYi1j3d-jnVzMAUKS2IDj6nJX8bW1gNXc',
  tidalUrl: 'https://tidal.com/album/574135373',
  embedUrl: 'https://open.spotify.com/embed/album/0NiNk9a9cYn3SnK43lcR0x'
});

// Solo destinos verificados del álbum; YouTube Music no es el video de la sesión.
export const additionalAlbumPlatforms = Object.freeze([
  { key: 'apple_music', name: 'Apple Music', url: featuredAlbum.appleMusicUrl },
  { key: 'deezer', name: 'Deezer', url: featuredAlbum.deezerUrl },
  { key: 'youtube_music', name: 'YouTube Music', url: featuredAlbum.youtubeMusicUrl },
  { key: 'tidal', name: 'TIDAL', url: featuredAlbum.tidalUrl }
]);
