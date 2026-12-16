begin;
alter table public.equipo_tecnico add column if not exists instagram_secundario text;
update public.equipo_tecnico set instagram='https://www.instagram.com/zam_phoenix_/',
 instagram_secundario='https://www.instagram.com/zpx_studio/', activo=true
 where lower(trim(nombre))='samuel vega';
update public.equipo_tecnico set instagram='https://www.instagram.com/matimunoz922/',
 cargo='Apoyo Técnico', activo=true
 where lower(trim(nombre)) in ('matías muñoz','matias muñoz');
insert into public.equipo_tecnico(nombre,cargo,instagram,foto,activo)
 select 'Matías Muñoz','Apoyo Técnico','https://www.instagram.com/matimunoz922/','',true
 where not exists(select 1 from public.equipo_tecnico where lower(trim(nombre)) in ('matías muñoz','matias muñoz'));
commit;
