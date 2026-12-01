// Связь сайта с CRM: заказы, заявки и события для аналитики.
// Пока api пустой — ничего не отправляется, сайт работает как раньше (демо).
// Когда CRM будет на сервере: впишите её адрес и ключ сайта из «CRM → Настройки → Марки и сайты».
import { contactTopics } from './data.js'
import { cookieChoice } from './privacy-choice.js'

export const crmConfig = {
  api: import.meta.env.VITE_CRM_API || '', // например 'https://crm.wonderfur-spb.ru'
  key: import.meta.env.VITE_CRM_KEY || '', // ключ сайта вида pk_...
}

export const crmEnabled = !!(crmConfig.api && crmConfig.key)
const PENDING = 'wf-crm-pending' // заказы и заявки, которые не удалось отправить, — повторим при следующем заходе

let ready = null
function load() {
  if (!crmEnabled || typeof window === 'undefined') return Promise.resolve(null)
  if (!ready) {
    ready = new Promise((resolve) => {
      const s = document.createElement('script')
      s.src = crmConfig.api.replace(/\/$/, '') + '/tracker.js?privacy=2'
      s.dataset.key = crmConfig.key
      s.dataset.autotrack = '0' // аналитика — только после согласия в баннере cookie
      s.async = true
      s.onload = () => resolve(window.crm || null)
      s.onerror = () => resolve(null)
      document.head.appendChild(s)
    })
  }
  return ready
}

const readPending = () => { try { return JSON.parse(localStorage.getItem(PENDING)) || [] } catch { return [] } }
const writePending = (list) => { try { localStorage.setItem(PENDING, JSON.stringify(list.slice(-20))) } catch { /* пусто */ } }

async function deliver(kind, payload) {
  const crm = await load()
  if (!crm) throw new Error('CRM недоступна')
  return kind === 'order' ? crm.order(payload) : crm.lead(payload)
}
async function sendOrQueue(kind, payload) {
  try { await deliver(kind, payload) } catch (e) {
    // повторяем только если CRM была недоступна; заказ, который CRM отклонила (4xx), повторять бессмысленно
    if (!e?.status || e.status >= 500 || e.status === 429) writePending([...readPending(), { kind, payload }])
  }
}

// Согласие на аналитические cookie: баннер сохраняет { v: 'all' | 'necessary' } в wf-cookies
const analyticsAllowed = () => cookieChoice() === 'all'
const CLEAR_PENDING = 'wf-crm-cart-clear'
const crmNs = () => '_' + crmConfig.key.slice(-10)
async function clearTrackedCart() {
  const ns = crmNs()
  let current = null
  try { current = JSON.parse(localStorage.getItem('crm_sid' + ns) || 'null') } catch { current = null }
  const sid = current?.id || localStorage.getItem(CLEAR_PENDING) || ''
  let cleared = !sid
  try {
    if (sid && window.crm?.clearCart && current?.id === sid) { await window.crm.clearCart(); cleared = true }
    else if (sid) {
      const r = await fetch(crmConfig.api.replace(/\/$/, '') + '/api/public/cart-clear', {
        method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: crmConfig.key, sid }),
      })
      if (!r.ok) throw new Error('CRM не удалила корзину')
      cleared = true
    }
  } catch { if (sid) { try { localStorage.setItem(CLEAR_PENDING, sid) } catch { /* пусто */ } } }
  finally {
    window.crm?.stopTracking?.()
    try {
      localStorage.removeItem('crm_sid' + ns); localStorage.removeItem('crm_cmp' + ns)
      if (cleared) localStorage.removeItem(CLEAR_PENDING)
    } catch { /* пусто */ }
    try { sessionStorage.removeItem('crm_utm' + ns); sessionStorage.removeItem('crm_ref' + ns) } catch { /* пусто */ }
  }
}

export function initCrm() {
  if (!crmEnabled) return
  const syncTracking = async () => {
    if (analyticsAllowed()) {
      if (localStorage.getItem(CLEAR_PENDING)) await clearTrackedCart()
      load().then((crm) => { if (analyticsAllowed()) crm?.startTracking() })
    } else await clearTrackedCart()
  }
  window.addEventListener('wf-consent', syncTracking)
  window.addEventListener('storage', (event) => { if (event.key === 'wf-cookies' || event.key === null) syncTracking() })
  syncTracking()
  if (!readPending().length) return
  load().then(async (crm) => {
    if (!crm) return
    const list = readPending()
    if (!list.length) return
    writePending([])
    for (const it of list) await sendOrQueue(it.kind, it.payload)
  })
}

export const track = (type, data) => { if (crmEnabled && analyticsAllowed()) load().then((crm) => { if (analyticsAllowed()) crm?.track(type, data) }) }

// Проверка промокода в CRM. null — CRM не подключена или недоступна (тогда сайт проверяет сам)
export async function checkPromo(code, phone = '') {
  if (!crmEnabled) return null
  const crm = await load()
  if (!crm?.promo) return null
  try { return await crm.promo(code, phone) } catch { return null }
}

// Скидка клиента и бонусы — только для вошедшего в кабинет (token = сессия входа на сайте)
export async function fetchLoyalty(token) {
  if (!crmEnabled || !token) return null
  try {
    const r = await fetch(crmConfig.api.replace(/\/$/, '') + '/api/public/loyalty', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: crmConfig.key, token }) })
    const b = await r.json()
    return b?.ok ? b : null
  } catch { return null }
}

const orderPayload = (o, awaitingPayment = false) => ({
  number: o.n,
  token: o.token || '',
  bonus: o.bonusSpent || 0,
  paid: !!o.paid,
  awaiting_payment: awaitingPayment,
  items: o.items.map((i) => ({ id: i.id, name: `${i.line} — ${i.name}`, w: i.w, qty: i.qty, price: i.price })),
  discount: o.discount || 0,
  promo: o.promo || '',
  contact: { name: o.contact.name, phone: o.contact.phone, delivery: o.contact.delivery || '' },
})

// Создаём заказ в CRM ДО перехода к оплате. Если CRM недоступна, деньги не принимаем.
export async function reserveOrder(o) {
  if (!crmEnabled) return { ok: true }
  return deliver('order', orderPayload(o, true))
}

export function sendOrder(o) {
  if (!crmEnabled) return
  sendOrQueue('order', orderPayload(o))
}

export function sendLead(l) {
  if (!crmEnabled) return
  const topic = contactTopics.find((t) => t.id === l.topic)?.label || l.topic || '' // в CRM — «Подобрать корм», а не «pick»
  sendOrQueue('lead', { name: l.name, phone: l.phone, topic, msg: l.msg || '', consent: l.consent })
}

// Статус заказа для «Мои заказы» в личном кабинете — подтягивается из CRM,
// меняется автоматически, когда менеджер двигает карточку заказа по этапам
// в канбане CRM. null — CRM не подключена/недоступна (бейдж останется как был).
export async function fetchOrderStatus(number, phone) {
  if (!crmEnabled) return null
  const crm = await load()
  if (!crm?.orderStatus) return null
  try { return await crm.orderStatus(number, phone) } catch { return null }
}
