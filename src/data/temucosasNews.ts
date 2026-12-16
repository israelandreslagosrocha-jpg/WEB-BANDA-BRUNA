import { anniversary } from './anniversary';
import { featuredAlbum } from './featuredAlbum.js';

export const temucosasNews = {
  id: 'banda-bruna-premios-temucosas-2026',
  slug: 'banda-bruna-premios-temucosas-2026',
  title: 'Banda Bruna está nominada a los Premios Temucosas 2026',
  summary: 'Somos la opción #10 en «Artista, músico o banda». Celebramos un año de estrenos y encuentros en La Araucanía y te invitamos a nuestro aniversario en Club Olimpo.',
  image: '/assets/images/noticias/banda-bruna-temucosas-atardecer.webp',
  imageAlt: 'Ilustración de Banda Bruna con trajes azules junto al mar al atardecer',
  category: 'Nominación',
  voting: {
    url: 'https://www.temucosas.cl/premios',
    logo: 'https://www.temucosas.cl/LOGO%20TEMUCOSAS.png',
  },
  publishedAt: '29 nov 2026',
  sections: [
    {
      paragraphs: [
        '¡Estamos nominados a los Premios Temucosas 2026! Banda Bruna aparece como la opción #10 en «Artista, músico o banda», una categoría que reúne a 34 propuestas. Nos alegra compartir la papeleta con tantos artistas y bandas de la escena local. La votación es del público y los ganadores se anunciarán el lunes 7 de diciembre en Black Boss Club, Temuco.',
        'Gracias a quienes han estado con nosotros desde el primer show y a quienes recién nos descubrieron este año. Cada vez que alguien comparte un video, llega a bailar o se acerca a conversar después de un concierto, nos recuerda cuánto vale el trabajo que hay detrás de cada presentación.',
      ],
    },
    {
      heading: 'Un año de estrenos y encuentros en La Araucanía',
      paragraphs: [
        'Este año estrenamos el videoclip de «Ahogado en un Bar», una canción nuestra que filmamos en Padre Las Casas, en Cervecería Maquehue y el Centro de Eventos Araucaria. También lanzamos «Sesión Fiestas Patrias», un álbum en vivo para volver a escuchar lo que pasa cuando tocamos juntos y las canciones se encuentran con el público.',
        'En Temuco nos vimos en Expo Familia, en el Estadio Germán Becker, y también en Club Olimpo, Boca de Lobos y SOFO. Celebramos Fiestas Patrias en la Plaza de Armas de Victoria, tocamos en Campo Viejo Restobar en Villarrica y nos sumamos a las jornadas en apoyo a la Teletón en Barros Arana, comuna de Teodoro Schmidt, y en Temuco. Gracias por hacernos espacio en sus fiestas, por cantar con nosotros y por quedarse a saludar cuando termina el show.',
      ],
      links: [
        { href: 'https://www.youtube.com/watch?v=mZhYl60ENAs', label: 'Ver el videoclip de «Ahogado en un Bar»' },
        { href: featuredAlbum.link, label: 'Revive la Sesión Fiestas Patrias' },
        { href: '/agenda', label: 'Ver nuestra agenda de shows' },
      ],
    },
    {
      heading: 'Lo que estamos preparando para el verano',
      image: {
        src: '/assets/images/noticias/banda-bruna-temucosas-ocaso-urbano.webp',
        alt: 'Ilustración de Banda Bruna con vestuario de mezclilla en un paisaje urbano al atardecer',
      },
      paragraphs: [
        'Estamos ensayando nuevos shows, escribiendo más canciones originales y preparando videoclips y nuevos mixes con canciones que dan ganas de cantar entre todos. Detrás de cada estreno hay horas de ensayo, arreglos, grabación y coordinación de todo el equipo para que cada presentación suene y se sienta mejor.',
        'Queremos que nuestra cumbia sureña llegue a los hogares de todo Chile y que cada fecha sea una oportunidad para conocernos, bailar juntos y conversar. Soñamos con llevar ese encuentro a grandes festivales de Chile y del mundo, incluido el Festival de Viña del Mar. Ese sueño empieza en cada escenario donde hoy nos reciben.',
      ],
    },
    {
      heading: 'Nos vemos el 19 de diciembre en Club Olimpo',
      paragraphs: [
        'El sábado 19 de diciembre celebramos nuestro tercer aniversario a las 21:00 en Club Olimpo, en Av. San Martín 697, Temuco. Estamos preparando un show especial para celebrar con ustedes y las entradas ya están a la venta en Passline. Si nos acompañaste este año o todavía tienes pendiente vernos en vivo, nos encantaría encontrarnos contigo esa noche.',
      ],
      links: [
        { href: `/${anniversary.slug}`, label: 'Conoce la fiesta aniversario' },
        { href: anniversary.ticketUrl, label: 'Comprar entradas en Passline' },
      ],
    },
  ],
  nominees: [
    'Crotch-Rot Fungery', '123 Yavel', 'BANDA ZONA 80', 'Hannah ZQ',
    'Barrio De Perros, Tributo a Los Bunkers', 'Domi Martínez', 'Victor Troncoso', 'Sin Leyes',
    'Keikillah', 'Banda Bruna', 'Nina Altamirano', 'Negrosepu', 'Yiliane Flandez', 'Ángelie',
    'Criss D’Wartt', 'Jotaoselagos', 'El RANCHERITO del pueblo', 'Talismanchile', 'SARIBOSS',
    'OnlyFunk', 'Jeeico', 'Los blanc', 'El Combosobrenatural', 'Darkness',
    'San Miguel Los Prisioneros Tributo', 'Tributo Los Vásquez Chile', 'ConyBaby', 'JRBBY',
    'El Proeza', 'Dikkzer', 'IKIMACA', 'Nayz', 'Remember tributo la oreja de van Gogh',
    'Novena rumbera',
  ],
};

export const temucosasNewsDraft = {
  titulo: temucosasNews.title,
  slug: temucosasNews.slug,
  resumen: temucosasNews.summary,
  contenido: temucosasNews.sections
    .flatMap(({ heading, paragraphs }) => heading ? [heading, ...paragraphs] : paragraphs)
    .join('\n\n'),
  imagen_principal: temucosasNews.image,
};

export const galaResult = {
  slug: 'banda-bruna-sexto-lugar-premios-temucosas-2026',
  album: '/galeria#album-section-gala-temucosas-2026',
  image: 'https://res.cloudinary.com/dhgifjpkh/image/upload/v1797299622/compressed_IMG_5593_wape6n.webp',
  imageAlt: 'Banda Bruna junto al personaje de Temucosas en la gala de 2026',
};
