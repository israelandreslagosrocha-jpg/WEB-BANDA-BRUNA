import { featuredSingle } from './featuredSingle.js';

const slug = 'banda-bruna-estrena-hoy-te-extrano';
export const singleNewsDraft = {
  id: slug,
  slug,
  title: 'Banda Bruna estrena «Hoy te extraño», una cumbia para quienes todavía esperan volver',
  summary: 'Cada músico de la formación actual grabó su instrumento en ZPX Studios para dar vida a una historia de amor que cuesta soltar.',
  category: 'Lanzamiento',
  image: featuredSingle.cover,
  imageAlt: 'Portada del sencillo Hoy te extraño de Banda Bruna',
  sections: [
    {
      paragraphs: [
        '¿Cuánto dura una relación después de que termina? El protagonista de «Hoy te extraño», nuestro nuevo sencillo, todavía busca entre la gente a la persona que ama. Y cuando no la encuentra, vuelve a los momentos en que los dos eran felices.',
        'Se ilusionó tanto con un futuro juntos que puso todo lo que tenía para que la relación funcionara. Le dedicó tiempo, energía y dinero. Aunque la historia terminó, hay una pregunta que no lo deja tranquilo. Si hubo tanto cariño, ¿no quedará algo que puedan recuperar?',
        'Quisimos llevar a la cumbia esa sensación de darle vueltas a una historia que ya terminó. En la memoria, los momentos bonitos se repiten tanto que por un rato parece posible volver a empezar.',
      ],
    },
    {
      heading: 'Así grabamos «Hoy te extraño»',
      paragraphs: [
        'En ZPX Studios trabajamos junto a Samuel Vega en la introducción y los arreglos instrumentales del tema. Cada músico de la formación actual de Banda Bruna grabó su propio instrumento. Así, desde los primeros compases, en esta canción se escucha a la banda que hoy se sube al escenario.',
        'Por ahora, «Hoy te extraño» solo tiene versión de estudio. Estamos preparando material en video con nuestras canciones propias y nos gustaría grabar un videoclip para este tema más adelante.',
      ],
    },
    {
      heading: 'Escucha el sencillo',
      paragraphs: ['«Hoy te extraño» ya está disponible en todas las plataformas digitales.'],
      links: featuredSingle.platforms.map(({name,url}) => ({label:name,href:url})),
    },
  ],
  posts: ['DgcXROgvMhC','DglS1gDvup7','DgpPaWUGyBY'].map(id => 'https://www.instagram.com/p/' + id + '/'),
};

export const singleContent = singleNewsDraft.sections
  .flatMap(section => [section.heading, ...section.paragraphs])
  .filter(Boolean).join('\n\n');
