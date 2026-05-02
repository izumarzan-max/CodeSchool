# CodeSchool жобасын Supabase-ке толық қосу

## 1) Supabase-тен URL және anon key алу
Supabase → өз project → Settings → API.

Керегі:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
```

## 2) .env.local файлына жазу
Жоба папкасындағы `.env.local` файлын ашып, өз мәндеріңізді қойыңыз:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxxxx
```

Осыдан кейін терминалды тоқтатып, қайта іске қосыңыз:

```bash
npm run dev
```

## 3) Database кестелерін жасау
Supabase → SQL Editor → New query.

`SUPABASE_TABLES.sql` файлының ішіндегі SQL кодты толық көшіріп, Run басыңыз.

## 4) Auth баптауы
Supabase → Authentication → Providers → Email.

Сессияда оңай көрсету үшін “Confirm email” өшіріп қойған дұрыс. Егер қосулы тұрса, тіркелгеннен кейін email растау керек болады.

## 5) Не жұмыс істейді
Тіркелу және кіру Supabase Auth арқылы істейді.

Қолданушы профилі `profiles` кестесіне сақталады.

Тапсырма орындалғанда прогресс `progress` кестесіне сақталады.

Сайтқа кіру саны `visits` кестесіне сақталады.

`/admin` бетінде жалпы кіру саны, қолданушы саны, орындалған тапсырмалар саны шығады.

Supabase кілттері жазылмаса, сайт localStorage арқылы жұмысын жалғастырады. Яғни дизайн бұзылмайды және сайт тоқтап қалмайды.
