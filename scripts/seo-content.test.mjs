import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const data = readFileSync(new URL('../src/data.js', import.meta.url), 'utf8')
const app = readFileSync(new URL('../src/App.jsx', import.meta.url), 'utf8')
const seo = readFileSync(new URL('../src/seo.js', import.meta.url), 'utf8')
const fetcher = readFileSync(new URL('./fetch-crm-prices.mjs', import.meta.url), 'utf8')

assert.ok(!/dzen\.ru|dzenUrl|Дзен/.test(data + app), 'на сайте не должно быть ссылок и логики Дзена')
assert.match(data + app, /в том числе стерилизованным/, 'посадочная должна честно описывать двойную аудиторию')
assert.match(data, /related_products/, 'статьи должны поддерживать связанные товары')
assert.match(app, /case 'post'/, 'маршрут статьи должен отрисовываться')
assert.match(data + app, /related_categories/, 'статья должна ссылаться на связанные разделы')
assert.match(seo, /filter\(Boolean\)/, 'JSON-LD должен удалять пустые свойства')
assert.match(fetcher, /ARTICLES_OUT/, 'сборка должна сохранять статьи из CRM')
console.log('SEO/content source checks passed')
