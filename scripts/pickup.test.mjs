import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { pickupPointLabel, pickupPointDelivery, pickupPointsUrl, pointsForMap } from '../src/pickup.js'

const pickerSource = await readFile(new URL('../src/PickupPicker.jsx', import.meta.url), 'utf8')
assert.match(pickerSource, /Карта пунктов 5Post/)
assert.match(pickerSource, /Выберите пункт выдачи/)
assert.match(pickerSource, /Не удалось загрузить пункты 5Post/)
assert.match(pickerSource, /bg-\[#2b2b30\]/)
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
const many = Array.from({ length: 200 }, (_, i) => ({ id: String(i), lat: 59.9 + i / 10000, lon: 30.3 }))
assert.equal(pointsForMap(many, [59.9, 30.3]).length, 120)
assert.equal(pointsForMap(many, [59.9, 30.3])[0].id, '0')
console.log('Pickup helpers tests passed')
