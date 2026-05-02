# Admin Dashboard нұсқаулығы

Бұл ZIP ішінде admin панель production-ға жақын түрде дайындалды.

## Қосылған мүмкіндіктер

- `/admin` бөлек жабық бет.
- Admin email/password жай user аккаунттан бөлек тексеріледі.
- Admin емес адам кірсе, dashboard ашылмайды.
- Жалпы кіру саны көрсетіледі.
- Тіркелген қолданушы саны көрсетіледі.
- Орындалған task саны көрсетіледі.
- Соңғы 7 күн бойынша кіру графигі бар.
- Курстар бойынша прогресс графигі бар.
- Көп қаралған беттер тізімі бар.
- Соңғы тіркелген қолданушылар тізімі бар.
- Соңғы орындалған тапсырмалар тізімі бар.
- Supabase қосылғанда real-time жаңару логикасы бар.

## Supabase-та міндетті жасау керек

1. Supabase проектіңізді ашыңыз.
2. SQL Editor бөліміне кіріңіз.
3. `SUPABASE_TABLES.sql` ішіндегі кодты толық көшіріп, Run басыңыз.
4. Authentication -> Users -> Add user арқылы admin аккаунт жасаңыз.
5. `SUPABASE_TABLES.sql` соңындағы admin insert жолындағы email-ды өз admin email-ыңызға ауыстырып, Run басыңыз.

Мысалы:

```sql
insert into public.admin_users (user_id, email)
select id, email from auth.users where email = 'admin@codeschool.kz'
on conflict (user_id) do update set email = excluded.email;
```

## Real-time қосу

Supabase Dashboard -> Database -> Replication бөліміне кіріп, мына кестелерді қосыңыз:

- visits
- profiles
- progress

Осыдан кейін `/admin` беті жаңа кірулерді, тіркелулерді және прогресті автоматты жаңартады.

## .env.local

Проект түбіндегі `.env.local` файлына өз Supabase деректеріңізді жазыңыз:

```env
NEXT_PUBLIC_SUPABASE_URL=https://сіздің-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=сіздің-anon-key
```

## Іске қосу

```bash
npm install
npm run dev
```

Сайт: `http://localhost:3000`
Admin: `http://localhost:3000/admin`
