import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/store.jsx', import.meta.url), 'utf8')
assert.match(source, /track\('cart_update',\s*\{\s*consent:\s*true,\s*items:/, 'store must send exact consented cart snapshots')
assert.match(source, /cartTrackReady/, 'initial empty pre-hydration render must not clear a saved cart')
assert.match(source, /items\.map\(\(i\) => \(\{ id: i\.id, name: i\.name, w: i\.w, price: i\.price, qty: i\.qty \}\)\)/, 'snapshot must include item identity, price and quantity')
const crm = readFileSync(new URL('../src/crm.js', import.meta.url), 'utf8')
assert.match(crm, /await window\.crm\.clearCart\?\.\(\)/, 'withdrawing consent must await deletion of the stored CRM cart')
assert.match(crm, /finally \{ window\.crm\.stopTracking\?\.\(\) \}/, 'tracking must stop even if cart deletion fails')
console.log('Все проверки пройдены: 4')
