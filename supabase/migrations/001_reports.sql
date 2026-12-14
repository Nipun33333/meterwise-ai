-- Apply through Supabase SQL editor. Server service role only.
create table if not exists public.reports (
 id uuid primary key default gen_random_uuid(),
 payload jsonb not null check (octet_length(payload::text) <= 65536),
 created_at timestamptz not null default now()
);
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(),
 report_id uuid not null references public.reports(id),
 email text not null check (length(email) <= 254),
 company text check (length(company) <= 120),
 role text check (length(role) <= 120),
 spend_band text check (length(spend_band) <= 40),
 created_at timestamptz not null default now(),
 unique(report_id,email)
);
create table if not exists public.usage_limits (
 bucket text primary key,
 used integer not null check (used >= 0)
);
alter table public.reports enable row level security;
alter table public.leads enable row level security;
alter table public.usage_limits enable row level security;
revoke all on public.reports, public.leads, public.usage_limits from anon, authenticated;
create or replace function public.reserve_usage(p_bucket text,p_units integer,p_limit integer)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare accepted integer;
begin
 if p_units <= 0 or p_limit < p_units then return false; end if;
 insert into public.usage_limits as u(bucket,used) values(p_bucket,p_units)
 on conflict(bucket) do update set used=u.used+excluded.used
 where u.used <= p_limit-excluded.used
 returning used into accepted;
 return accepted is not null;
end;
$$;
revoke all on function public.reserve_usage(text,integer,integer) from public,anon,authenticated;
grant execute on function public.reserve_usage(text,integer,integer) to service_role;
