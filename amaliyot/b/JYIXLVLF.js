import{d as r}from"./QB5LUNXU.js";r();function f(o,i=""){let t=`%${i.trim().replace(/[\\%_]/g,"\\$&")}%`;return o.query(`select f.id, f.fio, f.login, f.faol, coalesce((
       select json_agg(json_build_object('rol', r.rol, 'joy', case when r.rol = 'talaba' then g.nomi else coalesce(t.nomi, k.nomi, fk.nomi, o.nomi) end))
       from rol_biriktiruv r left join tashkilot t on t.id = r.doira_id left join kafedra k on k.id = r.doira_id
       left join fakultet fk on fk.id = r.doira_id left join otm o on o.id = r.doira_id
       where r.foydalanuvchi_id = f.id), '[]') rollar
     from foydalanuvchi f left join guruh g on g.id = f.guruh_id
     where f.fio ilike $1 or f.login ilike $1 order by f.fio limit 201`,[t])}async function s(o){let[i,t,a,n,e]=await Promise.all([o.query("select id, nomi, null ota from otm order by nomi"),o.query("select f.id, f.nomi, o.nomi ota from fakultet f join otm o on o.id = f.otm_id order by 3, 2"),o.query("select k.id, k.nomi, f.nomi ota from kafedra k join fakultet f on f.id = k.fakultet_id order by 3, 2"),o.query("select g.id, g.nomi, k.nomi ota from guruh g join kafedra k on k.id = g.kafedra_id order by 3, 2"),o.query("select id, nomi, null ota, qabul_soni, radius_m, kenglik is not null joylashgan from tashkilot order by nomi")]);return{otm:i,fakultet:t,kafedra:a,guruh:n,tashkilot:e}}async function u(o){let[i]=await o.query(`select (select count(*)::int from otm) otm, (select count(*)::int from guruh) guruh, (select count(*)::int from tashkilot) tashkilot,
       (select count(*)::int from foydalanuvchi where faol) kishi,
       (select count(*)::int from foydalanuvchi where faol and guruh_id is not null) talaba`);return i}var d=o=>o.query(`select j.id::text, to_char(j.vaqt at time zone 'Asia/Tashkent', 'DD.MM.YYYY HH24:MI') vaqt, f.fio kim, j.amal, j.tafsilot
   from jurnal j left join foydalanuvchi f on f.id = j.kim_id order by j.id desc limit 200`);export{f as a,s as b,u as c,d};
