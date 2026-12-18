type Greeting = { name: string; instagram?: ReturnType<typeof instagramPost> } & (
  | { instagram: ReturnType<typeof instagramPost>; youtubeId?: never; videoUrl?: never }
  | { youtubeId: string; videoUrl?: never }
  | { youtubeId?: never; videoUrl: string }
);

interface Update {
  title: string;
  published?: { date: string; label: string };
  description?: string;
  instagramEmbedUrl?: string;
  link?: { url: string; label: string };
}

function instagramPost(id: string, firstSlide = false) {
  const url = 'https://www.instagram.com/p/' + id + '/';
  return {
    instagramEmbedUrl: url + 'embed/',
    link: { url: firstSlide ? url + '?img_index=1' : url, label: 'Ver publicación en Instagram' },
  };
}

export const anniversary = {
  slug: 'fiesta-aniversario-banda-bruna',
  title: 'Fiesta Aniversario Banda Bruna',
  date: '2026-12-19',
  dateLabel: '19 de diciembre',
  timeZone: 'America/Santiago',
  countdownTo: '2026-12-19T00:00:00-03:00',
  photo: '/assets/images/hero/hero_1.webp',
  flyer: '',
  ticketUrl: 'https://www.passline.com/eventos/aniversario-banda-bruna',
  ticketLabel: 'Ver entradas en Passline',
  offer: instagramPost('DgxdjWEsNsA'),
  tvn: instagramPost('DhElsEisxEY'),
  greetings: [
    { name: 'Rancherito del Pueblo', instagram: instagramPost('Dg-lIGpsXFX') },
    { name: 'Fa.De.Lua', instagram: instagramPost('DgGFjKmx2QD') },
    {
      name: 'Bernabé Cuevas',
      videoUrl: 'https://res.cloudinary.com/dhgifjpkh/video/upload/v1796169721/Saludo_Bernabe_Cuevas_xsjtoq.mp4',
    },
    {
      name: 'Mago Thomas',
      videoUrl: 'https://res.cloudinary.com/dhgifjpkh/video/upload/v1796169721/Saludo_Mago_Thomas_nhnkoz.mp4',
    },
    {
      name: 'Vicente Baeza',
      videoUrl: 'https://res.cloudinary.com/dhgifjpkh/video/upload/v1796482354/Saludo_Vicente_Baeza_jlppqv.mp4',
    },
  ] as Greeting[],
  updates: [
    { title: 'Aniversario · 07', ...instagramPost('Dg_x2bfBve6') },
    { title: 'Aniversario · 06', ...instagramPost('Dg2z-HvPaGq') },
    { title: 'Aniversario · 05', ...instagramPost('DgSl3-sB96n') },
    { title: 'Aniversario · 04', ...instagramPost('DgLkckRiX2d', true) },
    { title: 'Aniversario · 03', link: instagramPost('DgLjXmbCb8F', true).link, description: 'Abre esta publicación directamente en Instagram.' },
    {
      title: 'Anuncio oficial de la Fiesta Aniversario',
      description: 'Banda Bruna anuncia su fiesta aniversario del 19 de diciembre.',
      ...instagramPost('Df8Dm1FiXKF', true),
    },
  ] as Update[],
};
