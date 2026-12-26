'use strict'
// Online ko'rish nusxasi: sahifalar oldindan yig'ilgan, server va baza yo'q.
const VERSIYA = new URL(document.currentScript.src).search
const PAROL = 'amaliyot'
const ROLLAR = [
  ['talaba3', 'Talaba, bugun amaliyot kuni'], ['talaba', 'Talaba, ikki haftalik ishlari bor'], ['talaba5', 'Talaba, amaliyoti tugagan'], ['talaba2', 'Talaba, arizasi kutilmoqda'], ['talaba4', 'Talaba, boshqa kafedra'],
  ['tashkilot', 'Tashkilot rahbari, birinchi tasdiq'], ['rahbar', 'OTM rahbari, ikkinchi tasdiq va baho'], ['kafedra', 'Kafedra: ariza, davr, yakunlash'],
  ['nazorat', 'Rektorat va o‘quv bo‘limi'], ['dekanat', 'Dekanat, faqat o‘z fakulteti'], ['admin', 'Administrator'],
]
const ekran = document.getElementById('ekran'), xabar = document.getElementById('xabar'), rol = document.getElementById('rol')
const xotira = {
  ol: k => { try { return sessionStorage.getItem(k) } catch { return null } },
  qoy: (k, v) => { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v) } catch {} },
}
let joriy = null, kabinet = null, vaqt = 0, navbat = 0
const mavjud = l => ROLLAR.some(r => r[0] === l)

function ayt(m) { xabar.textContent = m; xabar.hidden = false; clearTimeout(vaqt); vaqt = setTimeout(() => { xabar.hidden = true }, 4500) }
async function yukla(nom) { const r = await fetch(nom); if (!r.ok) throw Error(nom); return r.json() }
function xatoKorsat() {
  ekran.innerHTML = '<div class="yuk"><p>Sahifa yuklanmadi. Internetni tekshiring.</p><br><button class="tugma" type="button" data-qayta>Qayta urinish</button></div>'
}

function kirishKorsat() {
  navbat++
  joriy = kabinet = null; rol.parentElement.hidden = true
  ekran.innerHTML = document.getElementById('kirish').innerHTML; document.title = 'Kirish · Amaliyot OTM'
  const izoh = ekran.querySelector('.kirish .izoh'); if (izoh) izoh.textContent = 'Pastdan birini tanlang yoki login va parolni yozing.'
  const s = document.createElement('section'); s.className = 'sinov'
  s.innerHTML = '<h2>Sinov loginlari</h2><p>Hammasining paroli: <code>' + PAROL + '</code></p><ul>' + ROLLAR.map(([l, n]) => `<li><button type="button" data-kir="${l}"><b>${l}</b><span>${n}</span></button></li>`).join('') + '</ul>'
  ekran.querySelector('form').closest('main > div').append(s)
}

async function chiz() {
  xabar.hidden = true
  const [login, ...q] = decodeURIComponent(location.hash.slice(1)).split('/'), yol = '/' + q.join('/')
  try {
    if (!mavjud(login)) return kirishKorsat()
    // Havola bilan to'g'ridan-to'g'ri kirilsa ham, avval kirish sahifasi so'raladi.
    if (xotira.ol('kirgan') !== 'ha') return location.replace('#')
    if (joriy !== login) {
      const men = ++navbat; ekran.innerHTML = '<p class="yuk">Kabinet yuklanmoqda…</p>'
      const k = await yukla(`rol-${login}.json` + VERSIYA); if (men !== navbat) return
      kabinet = k; joriy = login
    } else navbat++
    const s = kabinet.s[yol]
    if (!s) return location.replace(`#${login}${kabinet.bosh}`)
    // Rasm manzili sahifaga qo'yilishidan oldin almashtiriladi: ortiqcha 404 so'rov ketmaydi.
    ekran.innerHTML = s.h.replace(/ src="(\/fayl\/[^"]+)"/g, (_, u) => ` src="${kabinet.f[u]?.u ?? ''}"`)
    document.title = s.t; rol.parentElement.hidden = false; rol.value = login
    for (const a of ekran.querySelectorAll('a[href^="/"]')) {
      const h = a.getAttribute('href'), f = kabinet.f[h]
      if (f) { a.href = f.u; a.download = f.yuk || 'fayl.' + f.ken } // brauzer data: havolani yangi oynada ochmaydi, shuning uchun yuklab olinadi
      else a.href = `#${login}${h === '/' ? kabinet.bosh : h}`
    }
    scrollTo(0, 0)
  } catch { joriy = null; xatoKorsat() }
}

const kir = l => { xotira.qoy('kirgan', 'ha'); const h = '#' + l; if (location.hash === h) chiz(); else location.hash = h }
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target
  if (f.elements.login && f.elements.parol && !joriy) {
    const l = f.elements.login.value.trim().toLowerCase()
    return mavjud(l) && f.elements.parol.value === PAROL ? kir(l) : ayt('Login yoki parol noto‘g‘ri. Pastdagi ro‘yxatdan tanlang.')
  }
  if (e.submitter?.textContent.trim() === 'Chiqish') { xotira.qoy('kirgan', null); location.hash = ''; return }
  ayt('Bu ko‘rish nusxasi: hech narsa saqlanmaydi. To‘liq saytda bu tugma ishlaydi.')
})
document.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return
  if (t.dataset.kir) return kir(t.dataset.kir)
  if ('qayta' in t.dataset) return chiz()
  if (t.classList.contains('mavzu')) {
    const h = document.documentElement, y = h.dataset.mavzu !== 'yorug'
    if (y) h.dataset.mavzu = 'yorug'; else delete h.dataset.mavzu
    try { localStorage.setItem('mavzu', y ? 'yorug' : 'tun') } catch {}
  } else if (t.textContent.startsWith('Chop etish')) print()
  else if (!t.closest('form')) ayt('Bu ko‘rish nusxasi: hech narsa saqlanmaydi. To‘liq saytda bu tugma ishlaydi.')
})
rol.innerHTML = ROLLAR.map(([l, n]) => `<option value="${l}">${n.split(':')[0]}</option>`).join('')
rol.addEventListener('change', () => kir(rol.value))
addEventListener('hashchange', chiz)
chiz()
