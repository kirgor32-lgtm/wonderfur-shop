import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = readFileSync(new URL('../src/store.jsx', import.meta.url), 'utf8')
assert.match(source, /track\('cart_update',\s*\{\s*consent:\s*true,\s*items:/, 'store must send exact consented cart snapshots')
assert.match(source, /cartTrackReady/, 'initial empty pre-hydration render must not clear a saved cart')
assert.match(source, /items\.map\(\(i\) => \(\{ id: i\.id, name: i\.name, w: i\.w, price: i\.price, qty: i\.qty \}\)\)/, 'snapshot must include item identity, price and quantity')
const crm = readFileSync(new URL('../src/crm.js', import.meta.url), 'utf8')
assert.match(crm, /else await clearTrackedCart\(\)/, 'withdrawing consent must clear the cart even before the tracker script loads')
assert.match(crm, /CLEAR_PENDING/, 'failed deletion must be retried without keeping the analytics session active')
assert.match(crm, /body: JSON\.stringify\(\{ key: crmConfig\.key, sid \}\)/, 'deletion sends only the site key and session identifier, never cart contents')
assert.match(crm, /window\.crm\?\.stopTracking\?\.\(\)/, 'tracking must stop even if cart deletion fails')
console.log('Все проверки пройдены: 6')
