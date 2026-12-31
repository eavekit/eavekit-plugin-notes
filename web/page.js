// 现成的便签页，在后台安装时由插件管理加载。站点也可以不用它，照 index.js 自己写
import { h } from 'vue'
import { createNotes, notesPlugin } from './index.js'
import { inZone, page } from './parts.js'

const LONGEST = 200

export const createPage = host => {
  inZone(host)
  const notes = createNotes(host), load = async ({ s }) => { s.rows = (await notes.list()).reverse() }
  const add = k => e => {
    e.preventDefault()
    const text = k.s.text.trim()
    if (text) k.run(async () => { await notes.add(text); k.s.text = ''; await load(k); k.say('已保存') })
  }
  return page('notes', '便签', {
    state: { rows: [], text: '' }, load,
    view: k => [
      host.can('notes:edit') && h('form', { onSubmit: add(k) }, [
        h('input', { 'aria-label': '输入便签内容', placeholder: '输入便签内容', maxlength: LONGEST, value: k.s.text, onInput: e => { k.s.text = e.target.value } }),
        h('button', { class: 'main', disabled: k.s.busy || !k.s.text.trim() }, '保存')
      ]),
      k.s.rows.length ? h('ul', k.s.rows.map(r => h('li', { key: r.id }, h('div', { class: 'what' }, r.text)))) : k.none('暂无便签')
    ]
  })
}

export default host => notesPlugin({ blocks: [{ id: 'all', path: '/notes', title: '便签', perm: 'notes:edit', component: createPage(host), fits: ['page'] }] })
