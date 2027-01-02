// 现成的便签页，在后台安装时由插件管理加载。站点也可以不用它，照 index.js 自己写
import { h } from 'vue'
import { createNotes, notesPlugin } from './index.js'
import { inZone, page } from './parts.js'
import { words } from './text.js'

const LONGEST = 200

export const createPage = host => {
  inZone(host)
  const t = words(host)
  const notes = createNotes(host), load = async ({ s }) => { s.rows = (await notes.list()).reverse() }
  const add = k => e => {
    e.preventDefault()
    const text = k.s.text.trim()
    if (text) k.run(async () => { await notes.add(text); k.s.text = ''; await load(k); k.say(t('saved')) })
  }
  return page('notes', () => t('page.title'), {
    state: { rows: [], text: '' }, load,
    view: k => [
      host.can('notes:edit') && h('form', { onSubmit: add(k) }, [
        h('input', { 'aria-label': t('write'), placeholder: t('write'), maxlength: LONGEST, value: k.s.text, onInput: e => { k.s.text = e.target.value } }),
        h('button', { class: 'main', disabled: k.s.busy || !k.s.text.trim() }, t('save'))
      ]),
      k.s.rows.length ? h('ul', k.s.rows.map(r => h('li', { key: r.id }, h('div', { class: 'what' }, r.text)))) : k.none(t('none'))
    ]
  })
}

// title 给旧版框架看，新版用 label，跟着语言变
export default host => notesPlugin({ blocks: [{ id: 'all', path: '/notes', title: '便签', label: () => words(host)('page.title'), // i18n: 旧版框架只认 title
  perm: 'notes:edit', component: createPage(host), fits: ['page'] }] })
