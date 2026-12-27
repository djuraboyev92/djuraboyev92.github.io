import{d as e}from"./QB5LUNXU.js";e();var u={talaba:{nomi:"Talaba",yol:"/talaba",doiralar:["ozi"]},tashkilot_rahbari:{nomi:"Tashkilot rahbari",yol:"/tashkilot",doiralar:["tashkilot"]},otm_rahbari:{nomi:"OTM rahbari",yol:"/rahbar",doiralar:["kafedra"]},kafedra:{nomi:"Kafedra",yol:"/kafedra",doiralar:["kafedra"]},nazoratchi:{nomi:"Nazoratchi",yol:"/nazorat",doiralar:["fakultet","otm"]},universitet:{nomi:"Universitet vakili",yol:"/shartnomalar",doiralar:["otm"]},admin:{nomi:"Administrator",yol:"/admin",doiralar:["tizim"]}},f=i=>/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(i),t=`exists (select 1 from rol_biriktiruv r where r.foydalanuvchi_id = $1 and r.rol = $2 and (
  (r.doira_turi = 'kafedra' and r.doira_id = k.id) or
  (r.doira_turi = 'fakultet' and r.doira_id = fk.id) or
  (r.doira_turi = 'otm' and r.doira_id = fk.otm_id)))`;function k(i,a,r){return i.query(`select k.id, k.nomi, fk.nomi fakultet, o.nomi otm,
       (select count(*)::int from guruh g where g.kafedra_id = k.id) guruh_soni,
       (select count(*)::int from foydalanuvchi f join guruh g on g.id = f.guruh_id where g.kafedra_id = k.id and f.faol) talaba_soni
     from kafedra k join fakultet fk on fk.id = k.fakultet_id join otm o on o.id = fk.otm_id
     where ${t} order by o.nomi, fk.nomi, k.nomi`,[a,r])}function s(i,a,r){return i.query(`select g.id, g.nomi, k.nomi kafedra, k.id kafedra_id, g.tadqiqot,
       (select count(*)::int from foydalanuvchi f where f.guruh_id = g.id and f.faol) talaba_soni
     from guruh g join kafedra k on k.id = g.kafedra_id join fakultet fk on fk.id = k.fakultet_id
     where ${t} order by k.nomi, g.nomi`,[a,r])}async function g(i,a,r,o){if(!f(o))return null;let[n]=await i.query(`select g.id, g.nomi, k.nomi kafedra, g.tadqiqot from guruh g join kafedra k on k.id = g.kafedra_id
     join fakultet fk on fk.id = k.fakultet_id where ${t} and g.id = $3`,[a,r,o]);if(!n)return null;let d=await i.query("select id, fio, login from foydalanuvchi where guruh_id = $1 and faol order by fio",[o]);return{...n,talabalar:d}}async function m(i,a){let[r]=await i.query(`select g.nomi guruh, k.nomi kafedra, fk.nomi fakultet, o.nomi otm from foydalanuvchi f
     join guruh g on g.id = f.guruh_id join kafedra k on k.id = g.kafedra_id
     join fakultet fk on fk.id = k.fakultet_id join otm o on o.id = fk.otm_id where f.id = $1`,[a]);return r??null}function h(i,a){return i.query(`select t.id, t.nomi, t.radius_m, t.qabul_soni, t.kenglik is not null joylashgan from tashkilot t
     join rol_biriktiruv r on r.doira_id = t.id and r.doira_turi = 'tashkilot' and r.rol = 'tashkilot_rahbari'
     where r.foydalanuvchi_id = $1 order by t.nomi`,[a])}export{u as a,f as b,t as c,k as d,s as e,g as f,m as g,h};
