import { useEffect, useMemo, useRef, useState } from 'react'
import 'leaflet/dist/leaflet.css'
import { Search, LocateFixed, Loader2, MapPin, Clock, List, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { crmConfig } from './crm.js'
import { pickupPointLabel, pickupPointsUrl, pointsInBounds } from './pickup.js'

try { sessionStorage.removeItem('wf-chunk-reload') } catch {}
const SPB = [59.9386, 30.3141]
const km = (a, b) => {
  const dy = (a[0] - b[0]) * 111.32, dx = (a[1] - b[1]) * 111.32 * Math.cos((a[0] * Math.PI) / 180)
  return Math.hypot(dx, dy)
}
const fmtKm = (d) => (d < 1 ? `${Math.round(d * 100) * 10} м` : `${d.toFixed(1).replace('.', ',')} км`)
export const pointLabel = pickupPointLabel

export default function PickupPicker({ value, onChange, onManual }) {
  const box = useRef(null)
  const map = useRef(null)
  const L = useRef(null)
  const layer = useRef(null)
  const [points, setPoints] = useState(null)
  const [center, setCenter] = useState(SPB)
  const [bounds, setBounds] = useState(null)
  const [q, setQ] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [source, setSource] = useState('loading')
  const [listOpen, setListOpen] = useState(false)

  useEffect(() => {
    let off = false
    const loadPoints = async () => {
      const url = pickupPointsUrl(crmConfig.api, crmConfig.key)
      if (!url) throw new Error('API пунктов 5Post не настроен')
      const response = await fetch(url)
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      const data = await response.json()
      if (!Array.isArray(data.points)) throw new Error('Некорректный ответ API')
      setSource(data.stale ? 'fivepost-stale' : 'fivepost')
      return data.points.map((p) => ({ ...p, source: '5post' }))
    }
    Promise.all([import('leaflet'), loadPoints()]).then(([mod, pts]) => {
      if (off || !box.current) return
      L.current = mod.default || mod
      const m = L.current.map(box.current, { zoomControl: false, renderer: L.current.canvas({ tolerance: 14 }) }).setView(value ? [value.lat, value.lon] : SPB, value ? 15 : 11)
      L.current.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© участники OpenStreetMap' }).addTo(m)
      m.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>')
      const updateView = () => {
        const c = m.getCenter(), b = m.getBounds()
        setCenter([c.lat, c.lng])
        setBounds({ south: b.getSouth(), north: b.getNorth(), west: b.getWest(), east: b.getEast() })
      }
      m.on('moveend zoomend', updateView)
      map.current = m
      updateView()
      setPoints(pts)
    }).catch(() => { if (!off) setMsg('Не удалось загрузить пункты 5Post. Попробуйте позже.') })
    return () => { off = true; map.current?.remove(); map.current = null }
  }, [])

  useEffect(() => {
    if (!points || !map.current) return
    layer.current?.remove()
    const g = L.current.layerGroup()
    for (const p of pointsInBounds(points, bounds)) {
      const selected = value?.id === p.id
      L.current.circleMarker([p.lat, p.lon], { radius: selected ? 12 : 8, color: '#fff', weight: selected ? 3 : 2, fillColor: '#e53935', fillOpacity: 1 })
        .bindTooltip(p.name || '5Post').on('click', () => pick(p)).addTo(g)
    }
    g.addTo(map.current)
    layer.current = g
  }, [points, value, bounds])

  const fly = (lat, lon, zoom = 15) => map.current?.flyTo([lat, lon], zoom, { duration: 0.6 })
  const pick = (p) => { onChange(p); fly(p.lat, p.lon, 16); setListOpen(false) }
  const list = useMemo(() => {
    if (!points) return []
    return points.map((p) => ({ ...p, d: km(center, [p.lat, p.lon]) })).sort((a, b) => a.d - b.d).slice(0, 40)
  }, [points, center])

  const find = async () => {
    const term = q.trim()
    if (term.length < 3) return
    setBusy(true); setMsg('')
    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=ru&countrycodes=ru&viewbox=27.5,61.3,32.3,58.8&bounded=1&q=${encodeURIComponent(term)}`
      const [result] = await (await fetch(url)).json()
      if (result) fly(+result.lat, +result.lon, 15)
      else setMsg('Не нашли такой адрес — попробуйте написать иначе')
    } catch { setMsg('Поиск адреса сейчас недоступен — подвиньте карту вручную') }
    setBusy(false)
  }
  const locate = () => {
    if (!navigator.geolocation) return setMsg('Браузер не умеет определять место')
    setBusy(true); setMsg('')
    navigator.geolocation.getCurrentPosition(
      (pos) => { setBusy(false); fly(pos.coords.latitude, pos.coords.longitude, 15) },
      () => { setBusy(false); setMsg('Не получилось определить, где вы. Введите адрес вручную') },
      { timeout: 8000 },
    )
  }

  return (
    <section aria-label="Карта пунктов 5Post" className="wf-pickup relative isolate h-[calc(50dvh+72px)] min-h-0 overflow-hidden rounded-2xl bg-[#e8edf1] sm:h-[min(74vh,720px)] sm:min-h-[500px] md:h-[600px] md:min-h-0">
      <div ref={box} className="absolute bottom-0 left-0 right-0 top-[72px] z-0 sm:top-0 lg:right-[316px]" aria-label="Карта пунктов выдачи" />
      {!points && !msg && <div className="absolute inset-0 z-[1] flex items-center justify-center bg-white/70" role="status"><Loader2 className="size-7 animate-spin text-[#e53935]" /><span className="sr-only">Загружаем пункты 5Post</span></div>}
      {msg && !points && <div className="absolute inset-0 z-[2] flex items-center justify-center bg-white/90 p-6 text-center" role="alert"><p className="max-w-xs text-sm font-medium text-gray-700">{msg}</p></div>}
      <div className="relative z-[800] flex gap-2 p-3 sm:absolute sm:left-4 sm:right-auto sm:top-3 sm:w-[min(420px,calc(100%-2rem))] sm:p-0">
        <div className="relative min-w-0 flex-1 rounded-xl bg-white shadow-lg"><Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-500" /><input value={q} onChange={(e) => { setQ(e.target.value); setMsg('') }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); find() } }} enterKeyHint="search" placeholder="Улица, дом или метро" aria-label="Адрес" className="h-12 w-full rounded-xl bg-white pl-10 pr-3 text-[16px] outline-none focus:ring-2 focus:ring-[#e53935]" /></div>
        <button type="button" onClick={find} aria-label="Искать адрес" className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#2b2b30] text-white shadow-lg hover:bg-[#4a4a50]" disabled={busy}>{busy ? <Loader2 className="size-5 animate-spin" /> : <Search className="size-5" />}</button>
      </div>
      <div className="absolute right-3 top-[84px] z-[800] flex flex-col gap-2 sm:right-4 sm:top-3 sm:flex-row lg:right-[332px]">
        <button type="button" onClick={locate} aria-label="Моё местоположение" className="flex size-12 items-center justify-center rounded-xl bg-white text-[#27272a] shadow-lg hover:bg-gray-100" disabled={busy}><LocateFixed className="size-5" /></button>
        <button type="button" onClick={() => setListOpen(true)} aria-label="Открыть список пунктов" className="flex size-12 items-center justify-center rounded-xl bg-[#2b2b30] text-white shadow-lg hover:bg-[#4a4a50] lg:hidden"><List className="size-5" /></button>
      </div>
      {msg && points && <p role="status" className="absolute left-3 right-3 top-[132px] z-[800] rounded-xl bg-white px-3 py-2 text-sm shadow-lg sm:left-4 sm:right-auto">{msg}</p>}
      <div className="hidden sm:block absolute bottom-0 left-0 right-0 z-[800] rounded-t-3xl bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,.12)] sm:left-4 sm:right-auto sm:bottom-4 sm:w-[min(420px,calc(100%-2rem))] sm:rounded-2xl sm:p-5">
        <p className="text-base font-semibold text-[#202124]">{value ? 'Пункт выдачи выбран' : 'Выберите пункт выдачи'}</p>
        {value ? <p className="mt-1 line-clamp-2 text-sm text-gray-600">{pickupPointLabel(value)}</p> : <p className="mt-1 text-sm text-gray-500">Найдите ближайший пункт 5Post на карте</p>}
        <button type="button" onClick={() => setListOpen(true)} className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2b2b30] px-4 text-base font-semibold text-white shadow-sm hover:bg-[#4a4a50]" aria-label={value ? 'Изменить пункт выдачи' : 'Выбрать пункт выдачи'}>{value ? 'Изменить пункт' : 'Выбрать пункт'}</button>
      </div>
      <div className="hidden h-full lg:absolute lg:bottom-4 lg:right-4 lg:top-4 lg:flex lg:w-[min(300px,calc(100%-2rem))] lg:flex-col lg:rounded-2xl lg:bg-white lg:shadow-xl">
        <div className="flex items-center justify-between border-b p-4"><div><h2 className="font-semibold">Пункты 5Post</h2><p className="text-xs text-gray-500">{source === 'fivepost-stale' ? 'Сохранённая выгрузка' : 'Актуальные пункты'}</p></div></div>
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">{list.map((p) => <li key={p.id}><button type="button" onClick={() => pick(p)} className={cn('w-full rounded-xl border p-3 text-left text-sm hover:border-[#e53935]', value?.id === p.id ? 'border-[#e53935] bg-red-50' : 'border-gray-200')}><span className="flex items-start justify-between gap-2 font-semibold"><span className="flex min-w-0 gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-[#e53935]" />{p.name || '5Post'}</span><span className="shrink-0 text-xs text-gray-500">{fmtKm(p.d)}</span></span><span className="mt-1 block pl-6 text-gray-600">{p.address}</span>{p.hours && <span className="mt-1 flex items-center gap-1 pl-6 text-xs text-gray-500"><Clock className="size-3" />{p.hours}</span>}</button></li>)}{points && list.length === 0 && <li className="p-4 text-sm text-gray-500">Пункты не найдены</li>}</ul>
      </div>
      {listOpen && <div className="absolute inset-0 z-[1000] bg-black/40 lg:hidden" role="presentation" onClick={() => setListOpen(false)}><section role="dialog" aria-modal="true" aria-label="Список пунктов 5Post" className="absolute inset-x-0 bottom-0 max-h-[78%] rounded-t-3xl bg-white pb-[max(1rem,env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}><header className="flex items-center justify-between border-b px-4 py-3"><div><h2 className="font-semibold">Пункты 5Post</h2><p className="text-xs text-gray-500">{list.length} пунктов поблизости</p></div><button type="button" onClick={() => setListOpen(false)} aria-label="Закрыть список" className="flex size-11 items-center justify-center rounded-full hover:bg-gray-100"><X className="size-5" /></button></header>{onManual && <button type="button" onClick={() => { onManual?.(); setListOpen(false) }} className="mx-3 mt-3 flex h-11 w-[calc(100%-1.5rem)] items-center justify-center rounded-xl border border-[#2b2b30] text-sm font-semibold">Ввести адрес вручную</button>}<ul className="max-h-[calc(78vh-100px)] space-y-2 overflow-y-auto p-3">{list.map((p) => <li key={p.id}><button type="button" onClick={() => pick(p)} className={cn('w-full rounded-xl border p-3 text-left text-sm', value?.id === p.id ? 'border-[#e53935] bg-red-50' : 'border-gray-200')}><span className="flex items-start justify-between gap-2 font-semibold"><span className="flex min-w-0 gap-2"><MapPin className="mt-0.5 size-4 shrink-0 text-[#e53935]" />{p.name || '5Post'}</span><span className="shrink-0 text-xs text-gray-500">{fmtKm(p.d)}</span></span><span className="mt-1 block pl-6 text-gray-600">{p.address}</span>{p.hours && <span className="mt-1 flex items-center gap-1 pl-6 text-xs text-gray-500"><Clock className="size-3" />{p.hours}</span>}</button></li>)}{points && list.length === 0 && <li className="p-4 text-sm text-gray-500">Пункты не найдены</li>}</ul></section></div>}
    </section>
  )
}
