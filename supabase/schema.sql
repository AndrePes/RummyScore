-- RummyScore Datenbankschema

create table if not exists tracks (
  id uuid primary key default gen_random_uuid(),
  track text not null unique,
  players text[] not null,
  created_at timestamptz not null default now()
);

create table if not exists scores (
  id uuid primary key default gen_random_uuid(),
  track text not null references tracks (track) on delete cascade,
  date date not null,
  entries jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists scores_track_idx on scores (track);
