import assert from 'node:assert/strict'
import { bonusLimitForPromo } from '../src/promo-bonus.mjs'

assert.equal(bonusLimitForPromo({ bonus: 300, total: 1000, discount: 100, minPay: 1, promo: { bonusCompatible: false } }), 0)
assert.equal(bonusLimitForPromo({ bonus: 300, total: 1000, discount: 100, minPay: 1, promo: { bonusCompatible: true } }), 300)
assert.equal(bonusLimitForPromo({ bonus: 300, total: 1000, discount: 899, minPay: 1, promo: null }), 100)
console.log('Совместимость промокода с бонусами: 3 проверки пройдены')
