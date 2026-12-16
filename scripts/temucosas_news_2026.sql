-- Carga única. No ejecutar al iniciar la web ni al abrir el panel.
insert into public.noticias (slug,titulo,resumen,contenido,imagen_principal,created_at,publicado)
select n.*,true from (values
('banda-bruna-sexto-lugar-premios-temucosas-2026',
'Banda Bruna obtiene el sexto lugar entre 35 artistas nominados',
'Con 648 votos del público, quedamos sextos en los Premios Temucosas 2026. Gracias por darle este impulso a nuestra cumbia sureña.',
'¡648 veces gracias! Con sus votos alcanzamos el sexto lugar entre los 35 nominados en la categoría «Artista, músico o banda» de los Premios Temucosas 2026.

En la gala compartimos con artistas y con quienes están detrás de distintos emprendimientos y negocios de La Araucanía. Entre tanta gente que le da vida a nuestra región, también nos sacamos una foto con el personaje de Temucosas. La dejamos junto a los demás recuerdos de esa noche en el álbum de la gala.

Esta vez nos tocó a nosotros aplaudirlos a ustedes. Gracias a quienes votaron por Banda Bruna, compartieron la nominación y se dieron el tiempo de invitar a otros a apoyarnos.

¡Qué buen aventón para lo que viene en 2027! Nos vamos con las pilas cargadas y con ganas de volver a encontrarnos donde más nos gusta, con ustedes bailando y nosotros tocando.',
'https://res.cloudinary.com/dhgifjpkh/image/upload/v1797299622/compressed_IMG_5593_wape6n.webp',
timestamptz '2026-12-15 16:00:00-03'),
('banda-bruna-premios-temucosas-2026',
'Banda Bruna está nominada a los Premios Temucosas 2026',
'Somos la opción #10 en «Artista, músico o banda». Celebramos un año de estrenos y encuentros en La Araucanía y te invitamos a nuestro aniversario en Club Olimpo.',
'¡Estamos nominados a los Premios Temucosas 2026! Banda Bruna aparece como la opción #10 en «Artista, músico o banda», una categoría que reúne a 34 propuestas. Nos alegra compartir la papeleta con tantos artistas y bandas de la escena local. La votación es del público y los ganadores se anunciarán el lunes 7 de diciembre en Black Boss Club, Temuco.

Gracias a quienes han estado con nosotros desde el primer show y a quienes recién nos descubrieron este año. Cada vez que alguien comparte un video, llega a bailar o se acerca a conversar después de un concierto, nos recuerda cuánto vale el trabajo que hay detrás de cada presentación.

Un año de estrenos y encuentros en La Araucanía

Este año estrenamos el videoclip de «Ahogado en un Bar», una canción nuestra que filmamos en Padre Las Casas, en Cervecería Maquehue y el Centro de Eventos Araucaria. También lanzamos «Sesión Fiestas Patrias», un álbum en vivo para volver a escuchar lo que pasa cuando tocamos juntos y las canciones se encuentran con el público.

En Temuco nos vimos en Expo Familia, en el Estadio Germán Becker, y también en Club Olimpo, Boca de Lobos y SOFO. Celebramos Fiestas Patrias en la Plaza de Armas de Victoria, tocamos en Campo Viejo Restobar en Villarrica y nos sumamos a las jornadas en apoyo a la Teletón en Barros Arana, comuna de Teodoro Schmidt, y en Temuco. Gracias por hacernos espacio en sus fiestas, por cantar con nosotros y por quedarse a saludar cuando termina el show.

Lo que estamos preparando para el verano

Estamos ensayando nuevos shows, escribiendo más canciones originales y preparando videoclips y nuevos mixes con canciones que dan ganas de cantar entre todos. Detrás de cada estreno hay horas de ensayo, arreglos, grabación y coordinación de todo el equipo para que cada presentación suene y se sienta mejor.

Queremos que nuestra cumbia sureña llegue a los hogares de todo Chile y que cada fecha sea una oportunidad para conocernos, bailar juntos y conversar. Soñamos con llevar ese encuentro a grandes festivales de Chile y del mundo, incluido el Festival de Viña del Mar. Ese sueño empieza en cada escenario donde hoy nos reciben.

Nos vemos el 19 de diciembre en Club Olimpo

El sábado 19 de diciembre celebramos nuestro tercer aniversario a las 21:00 en Club Olimpo, en Av. San Martín 697, Temuco. Estamos preparando un show especial para celebrar con ustedes y las entradas ya están a la venta en Passline. Si nos acompañaste este año o todavía tienes pendiente vernos en vivo, nos encantaría encontrarnos contigo esa noche.',
'/assets/images/noticias/banda-bruna-temucosas-atardecer.webp',timestamptz '2026-11-29 12:00:00+00')
) as n(slug,titulo,resumen,contenido,imagen_principal,created_at)
where not exists (select 1 from public.noticias existing where existing.slug=n.slug)
returning slug;
