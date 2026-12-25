import assert from 'node:assert/strict'
import { register } from 'node:module'
import { test } from 'node:test'

// 检查时不装 eavekit-web，给最小的替身。认不认得由框架那边拿真的再查一遍
const stub = 'data:text/javascript,' + encodeURIComponent('export const definePlugin = x => x')
register('data:text/javascript,' + encodeURIComponent(`export const resolve = (name, at, next) => name === 'eavekit-web' ? { url: ${JSON.stringify(stub)}, shortCircuit: true } : next(name, at)`))
const { createNotes, notesPlugin } = await import('./index.js')

test('报名字、版本和菜单', () => {
  assert.deepEqual(notesPlugin({ blocks: [{ path: '/notes' }] }), { name: 'notes', protocol: '0.1', blocks: [{ path: '/notes' }] })
})
test('写的内容放在请求体里', async () => {
  const asked = [], host = { api: { get: async () => ({ rows: [1] }), post: async (...x) => asked.push(x) } }
  const it = createNotes(host)
  await it.add('a&b')
  assert.deepEqual([await it.list(), asked], [[1], [['/notes', { text: 'a&b' }]]])
})
