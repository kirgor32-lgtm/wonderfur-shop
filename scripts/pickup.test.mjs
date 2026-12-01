import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { pickupPointLabel, pickupPointDelivery, pickupPointsUrl, pointsInBounds } from '../src/pickup.js'

const pickerSource = await readFile(new URL('../src/PickupPicker.jsx', import.meta.url), 'utf8')
assert.match(pickerSource, /Карта пунктов 5Post/)
assert.match(pickerSource, /Выберите пункт выдачи/)
assert.match(pickerSource, /Не удалось загрузить пункты 5Post/)
assert.match(pickerSource, /bg-\[#2b2b30\]/)
assert.match(pickerSource, /aria-label="Моё местоположение"[^>]+bg-white text-\[#27272a\]/)
assert.match(pickerSource, /sm:top-3/)
assert.match(pickerSource, /placeholder="Улица, дом или метро"[^>]+text-\[16px\]/)
assert.ok((pickerSource.match(/z-\[800\]/g) || []).length >= 4, 'mobile controls must stay above Leaflet panes in Safari')
assert.doesNotMatch(pickerSource, /points\.filter\(\(p\) => !term/)
assert.match(pickerSource, /lg:right-\[316px\][^>]+aria-label="Карта пунктов выдачи"/)
assert.doesNotMatch(pickerSource, /md:right-\[376px\]/)
assert.doesNotMatch(pickerSource, /bg-\[#e53935\]/)
assert.doesNotMatch(pickerSource, /pickup-points\.json|Пятёрочка|Перекрёсток/)
const appSource = await readFile(new URL('../src/App.jsx', import.meta.url), 'utf8')
assert.match(appSource, /Вернуться к карте 5Post/)
assert.match(appSource, /manual \? 'bg-ink text-white/)

const fp = { source: '5post', name: 'Постамат 5Post', address: 'Ленинградская область, Всеволожск, Колтушское шоссе, 5', type: 'POSTAMAT' }
assert.equal(pickupPointLabel(fp), 'Постамат 5Post, Ленинградская область, Всеволожск, Колтушское шоссе, 5')
assert.equal(pickupPointDelivery(fp), 'Постамат 5Post, Ленинградская область, Всеволожск, Колтушское шоссе, 5')
assert.equal(pickupPointsUrl('https://crm.example/', 'pk_test'), 'https://crm.example/api/public/pickup-points?key=pk_test')
assert.equal(pickupPointsUrl('', 'pk_test'), '')
assert.equal(pickupPointLabel({ name: 'Постамат', address: 'Невский проспект, 1' }), 'Постамат, Невский проспект, 1')
const many = Array.from({ length: 200 }, (_, i) => ({ id: String(i), lat: 59.9 + (i % 20) / 1000, lon: 30.3 + Math.floor(i / 20) / 1000 }))
many.push({ id: 'visible-edge', lat: 60.09, lon: 30.49 })
assert.equal(pointsInBounds(many, { south: 59.8, north: 60.1, west: 30.2, east: 30.5 }).length, 201)
assert.ok(pointsInBounds(many, { south: 59.8, north: 60.1, west: 30.2, east: 30.5 }).some((p) => p.id === 'visible-edge'))
console.log('Pickup helpers tests passed')
