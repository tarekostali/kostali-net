-- Private catalog and durable order state. Do not expose these tables via anon/authenticated.
create table public.kostali_products (
 sku text primary key check (sku ~ '^[a-z0-9-]+$'),
 book text not null check (book in ('leon','hormiga','danki','erizo')),
 lang text not null check (lang in ('es','en','fr','de','ar')),
 format text not null check (format in ('ebook','audio')),
 title text not null,
 stripe_price text unique not null,
 amount_cents integer not null check (amount_cents > 0),
 currency text not null default 'eur' check (currency='eur'),
 object_path text not null,
 filename text not null,
 enabled boolean not null default false,
 rights_confirmed boolean not null default false,
 unique(book,lang,format)
);
create table public.kostali_orders (
 id uuid primary key default gen_random_uuid(),
 sku text not null references public.kostali_products(sku),
 token_hash text not null,
 title text not null,
 lang text not null,
 stripe_price text not null,
 amount_cents integer not null,
 currency text not null,
 object_path text not null,
 filename text not null,
 stripe_session text unique,
 payment_intent text unique,
 status text not null default 'pending' check(status in ('pending','paid','failed','revoked')),
 email text,
 email_sent_at timestamptz,
 created_at timestamptz not null default now()
);
alter table public.kostali_products enable row level security;
alter table public.kostali_orders enable row level security;
revoke all on public.kostali_products, public.kostali_orders from anon, authenticated;
insert into storage.buckets(id,name,public) values ('kostali-books','kostali-books',false)
on conflict(id) do update set public=false;
-- No storage policy grants anonymous/authenticated reads. Only the server signs URLs.
