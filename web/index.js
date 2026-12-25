// 便签的前端：只有逻辑。现成的页面在 page.js，站点也可以自己写。菜单由站点传进来
export const notesPlugin = ({ menus = [] } = {}) => ({ name: 'notes', protocol: '0.1', requires: [], menus })

// host.api 见协议第 10 节
export const createNotes = (host) => ({
  list: async () => (await host.api.get('/notes')).rows,
  add: (text) => host.api.post('/notes', { text })
})
