-- The authenticated Gamesite route replays a run before it inserts a score.
-- Only daily totals are stored. The first valid submission for a day wins.
begin;
create table if not exists public.wordslay_daily_scores (
  day integer not null,
  player uuid not null references auth.users(id) on delete cascade,
  score integer not null check (score >= 0),
  primary key (day, player)
);
create index if not exists wordslay_daily_rank
  on public.wordslay_daily_scores(day, score desc);
alter table public.wordslay_daily_scores enable row level security;
revoke all privileges on table public.wordslay_daily_scores from anon, authenticated, public;
grant select, insert on public.wordslay_daily_scores to service_role;
commit;
