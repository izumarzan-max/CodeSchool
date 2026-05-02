# CodeSchool финал нұсқа: Supabase, admin және нақты progress

## Не түзетілді

- Жеке кабинеттегі `Орындалған`, `Ұпай`, `Басталған курс` енді ойдан алынбайды.
- Python, C++ және C# ішіндегі орындалған тапсырмалар қосылып есептеледі.
- Ұпай әр тапсырманың нақты `points` мәнінен есептеледі.
- Әр курс бойынша бөлек нәтиже көрсетіледі: Python, C++, C#.
- Басты бетте бөлек `Админ` батырмасы жоқ.
- Admin кәдімгі `Кіру` беті арқылы кіреді.
- `Жауапты көру` тек `Іске қосу` басылғаннан кейін ашылады.

## .env.local

`package.json` тұрған негізгі папкаға `.env.local` файлын жасаңыз:

```env
NEXT_PUBLIC_SUPABASE_URL=https://cvrjqgmsersjllgcxsmh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_9EkZmvrwYqhdHvsYDLrBug_MO2Z0o8n

# Supabase қосылмай тұрған кезде ғана local admin үшін fallback:
NEXT_PUBLIC_ADMIN_EMAIL=admin@codeschool.kz
NEXT_PUBLIC_ADMIN_PASSWORD=admin12345
```

`/rest/v1/` жазылмайды.

## Admin логин/пароль

Егер Supabase әлі қосылмаса, уақытша local admin:

- Email: `admin@codeschool.kz`
- Password: `admin12345`

Егер Supabase қосылған болса, нақты admin логин/парольді өзіңіз Supabase-та жасайсыз:

1. Supabase → Authentication → Users → Add user.
2. Email және password жазыңыз.
3. SQL Editor-де `SUPABASE_TABLES.sql` файлын орындаңыз.
4. Соңындағы admin қосу SQL-індегі email-ды өз admin email-ыңызға ауыстырып Run басыңыз.

Мысалы:

```sql
insert into public.admin_users (user_id, email)
select id, email from auth.users where email = 'admin@codeschool.kz'
on conflict (user_id) do update set email = excluded.email;
```

## Іске қосу

```bash
npm install
npm run dev
```
