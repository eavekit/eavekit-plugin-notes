// 便签的前端：只有逻辑，页面由站点写。菜单由站点传进来
export const notesPlugin = ({ menus = [] } = {}) => ({ name: 'notes', protocol: '0.1', requires: [], menus })

// host.api 见协议第 10 节
export const createNotes = (host) => ({
  list: async () => (await host.api.get('/notes')).rows,
  add: (text) => host.api.post(`/notes?text=${encodeURIComponent(text)}`)
})
