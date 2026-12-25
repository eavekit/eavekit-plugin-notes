import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createNotes, notesPlugin } from './index.js'

test('报名字、版本和菜单', () => {
  assert.deepEqual(notesPlugin({ menus: [{ path: '/notes' }] }), { name: 'notes', protocol: '0.1', requires: [], menus: [{ path: '/notes' }] })
})
test('写的内容放在请求体里', async () => {
  const asked = [], host = { api: { get: async () => ({ rows: [1] }), post: async (...x) => asked.push(x) } }
  const it = createNotes(host)
  await it.add('a&b')
  assert.deepEqual([await it.list(), asked], [[1], [['/notes', { text: 'a&b' }]]])
})
