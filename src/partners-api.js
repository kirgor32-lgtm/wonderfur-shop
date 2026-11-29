import { crmConfig } from './crm.js'

// CRM contract: GET /api/public/partners?key=...; isolate response mapping here.
export async function fetchPartners(signal) {
  if (!crmConfig.api || !crmConfig.key) return []
  const url = new URL(`${crmConfig.api.replace(/\/$/, '')}/api/public/partners`)
  url.searchParams.set('key', crmConfig.key)
  const response = await fetch(url, { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`Partners endpoint returned ${response.status}`)
  const body = await response.json()
  const rows = Array.isArray(body) ? body : body?.partners
  if (!Array.isArray(rows)) return []
  return rows.map((item, index) => {
    const image = item.image || item.photo || item.logo || ''
    return {
      id: String(item.id ?? item.slug ?? index),
      name: String(item.name || item.title || '').trim(),
      category: String(item.category || '').trim(),
      description: String(item.description || item.text || '').trim(),
      url: safeUrl(item.url || item.link),
      image: safeImage(image),
    }
  }).filter((item) => item.name)
}

function safeUrl(value) {
  try {
    const url = new URL(value)
    return ['http:', 'https:'].includes(url.protocol) ? url.href : ''
  } catch { return '' }
}

function safeImage(value) {
  if (typeof value !== 'string' || !value.trim()) return ''
  const image = value.trim()
  if (/^data:image\/(?:png|jpeg|webp|gif|svg\+xml);base64,/i.test(image)) return image
  return safeUrl(image)
}
