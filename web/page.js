// 现成的便签页，在后台安装时由插件管理加载。站点也可以不用它，照 index.js 自己写。
// 不写模板：浏览器当场编译模板要放宽内容安全策略，所以用 h()
import { h, onMounted, reactive } from 'vue'
import { definePlugin } from 'eavekit-web'
import { createNotes, notesPlugin } from './index.js'

const LONGEST = 200

// 样式跟着页面走，站点不用另外引。颜色都用协议第 10 节的变量
const dress = () => {
  const href = new URL('./page.css', import.meta.url).href
  if (![...document.styleSheets].some(s => s.href === href) && !document.querySelector(`link[href="${href}"]`)) document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href }))
}

export const createPage = host => ({
  name: 'EavekitNotes',
  setup() {
    const notes = createNotes(host), s = reactive({ rows: null, text: '', busy: false, wrong: '' })
    const run = async what => {
      s.busy = true
      s.wrong = ''
      try { await what() } catch (e) { s.wrong = e.message }
      s.busy = false
    }
    const load = async () => { s.rows = (await notes.list()).reverse() }
    const add = e => {
      e.preventDefault()
      const text = s.text.trim()
      if (text && !s.busy) run(async () => { await notes.add(text); s.text = ''; await load() })
    }
    onMounted(() => { dress(); run(load) })
    const form = () => h('form', { onSubmit: add }, [
      h('input', { 'aria-label': '写一条', placeholder: '写一条', maxlength: LONGEST, value: s.text, onInput: e => { s.text = e.target.value } }),
      h('button', { disabled: s.busy || !s.text.trim() }, '记下')
    ])
    return () => h('div', { 'data-plugin': 'notes' }, [
      h('h2', '便签'),
      host.can('notes:edit') && form(),
      h('p', { class: 'notes-wrong', role: 'alert' }, s.wrong),
      s.rows && (s.rows.length ? h('ul', s.rows.map(r => h('li', { key: r.id }, r.text))) : h('p', { class: 'notes-none' }, '还没有便签'))
    ])
  }
})

export default host => definePlugin(notesPlugin({ menus: [{ path: '/notes', title: '便签', component: createPage(host) }] }))
