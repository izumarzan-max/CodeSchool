# Supabase progress table қосу

Supabase → SQL Editor → New query ашып, төмендегі кодты толық орындаңыз.

```sql
create table if not exists progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  lesson_id text not null,
  completed boolean default false,
  created_at timestamp with time zone default now(),
  unique(user_id, course_id, lesson_id)
);

alter table progress enable row level security;

drop policy if exists "Users can view own progress" on progress;
drop policy if exists "Users can insert own progress" on progress;
drop policy if exists "Users can update own progress" on progress;

create policy "Users can view own progress"
on progress for select
using (auth.uid() = user_id);

create policy "Users can insert own progress"
on progress for insert
with check (auth.uid() = user_id);

create policy "Users can update own progress"
on progress for update
using (auth.uid() = user_id);
```

Осыдан кейін сайтта тапсырманы дұрыс орындағанда прогресс Supabase-та сақталады, ал Profile бетінде аяқталған тапсырма саны көрінеді.
