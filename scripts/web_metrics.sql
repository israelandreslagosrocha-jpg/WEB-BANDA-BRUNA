begin;
create table if not exists public.web_visits (
  session_id uuid primary key,
  started_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  views integer not null default 0,
  booking boolean not null default false,
  form_seen boolean not null default false,
  form_started boolean not null default false,
  sent integer not null default 0,
  whatsapp boolean not null default false
);
create index if not exists web_visits_started on public.web_visits(started_at);
alter table public.web_visits enable row level security;
revoke all on public.web_visits from public, anon, authenticated;
grant select, insert, update, delete on public.web_visits to service_role;

create or replace function public.record_web_visit(sid uuid, action text)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  if action is null or action not in ('view','booking','seen','start','sent','whatsapp','active') then
    raise exception 'Invalid action';
  end if;
  insert into public.web_visits as v(session_id,views,booking,form_seen,form_started,sent,whatsapp)
  values (sid,(action in ('view','booking'))::int,action='booking',action in ('seen','start','sent'),
          action in ('start','sent'),(action='sent')::int,action='whatsapp')
  on conflict(session_id) do update set last_seen=greatest(v.last_seen,now()),
    views=v.views+excluded.views,booking=v.booking or excluded.booking,
    form_seen=v.form_seen or excluded.form_seen,form_started=v.form_started or excluded.form_started,
    sent=v.sent+excluded.sent,whatsapp=v.whatsapp or excluded.whatsapp;
  if action in ('view','booking') then
    delete from public.web_visits where started_at < now()-interval '31 days';
  end if;
end $$;

create or replace function public.web_visit_report(days integer)
returns jsonb language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'sessions',count(*),'views',coalesce(sum(views),0),
    'booking',count(*) filter(where booking),
    'seen',count(*) filter(where form_seen),
    'started',count(*) filter(where form_started),
    'completed',count(*) filter(where sent>0),
    'sent',coalesce(sum(sent),0),
    'whatsapp',count(*) filter(where whatsapp),
    'abandoned',count(*) filter(where form_started and sent=0 and not whatsapp and last_seen <= now()-interval '30 minutes'),
    'switched',count(*) filter(where form_started and sent=0 and whatsapp),
    'pending',count(*) filter(where form_started and sent=0 and not whatsapp and last_seen > now()-interval '30 minutes')
  ) from public.web_visits
  where days in (1,7,30) and started_at >= (((now() at time zone 'America/Santiago')::date-(days-1))::timestamp at time zone 'America/Santiago');
$$;
revoke all on function public.record_web_visit(uuid,text),public.web_visit_report(integer) from public,anon,authenticated;
grant execute on function public.record_web_visit(uuid,text),public.web_visit_report(integer) to service_role;
commit;
