# Admin аккаунтты бөлек қосу

Бұл нұсқада `/admin` беті енді кез келген адамға ашылмайды. Ол тек арнайы admin аккаунтпен кіреді.

## 1-қадам. Supabase-та admin user жасау

Supabase Dashboard → Authentication → Users → Add user.

Мысалы:

Email: `admin@codeschool.kz`
Password: өзіңіз білетін құпия пароль

Бұл аккаунт жай қолданушы аккаунттарынан бөлек болады.

## 2-қадам. SQL іске қосу

Supabase → SQL Editor ішіне `SUPABASE_TABLES.sql` файлының ішін толық көшіріп Run басыңыз.

Соңында мына жол бар:

```sql
insert into public.admin_users (user_id, email)
select id, email from auth.users where email = 'admin@codeschool.kz'
on conflict (user_id) do update set email = excluded.email;
```

Осы жерде `admin@codeschool.kz` орнына өз admin email-ыңызды жазыңыз да, бөлек Run басыңыз.

## 3-қадам. Admin панельге кіру

Сайтта `/admin` бетіне кіріңіз.

Admin email және password енгізіңіз. Егер бұл email `admin_users` кестесінде болса ғана dashboard ашылады.

## Маңызды

Жай қолданушы `/admin` бетіне кірсе, тек admin login формасын көреді. Ол статистиканы, қолданушыларды, прогресті көре алмайды.

Supabase қосылмаған local режимде уақытша admin:

Email: `admin@codeschool.kz`
Password: `admin12345`

Оны өзгерту үшін `.env.local` файлына мынаны қосуға болады:

```env
NEXT_PUBLIC_ADMIN_EMAIL=сіздің_admin_email
NEXT_PUBLIC_ADMIN_PASSWORD=сіздің_admin_password
```

Нақты қорғау үшін Supabase режимін қолданыңыз.
