import { createApp } from 'vue'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia' //引入pinia
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate' //引入持久化插件

import App from './App.vue'
import router from './router'
// import { getMenuRoutes } from './router/routes'
import { generateRoutes } from './utils/router'
import { getMenuList } from './api/menu'
import './permission.ts'
import './style/reset.css'

// main.ts

import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const pinia = createPinia() //创建pinia实例
pinia.use(piniaPluginPersistedstate) //将插件添加到 pinia 实例上
const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
// app.directive('loading', {
//   mounted(el, binding) {
//     binding.value ? el.classList.add('loading') : el.classList.remove('loading')
//   },
//   updated(el, binding) {
//     binding.value ? el.classList.add('loading') : el.classList.remove('loading')
//   }
// })
import { permission } from '@/directive/permission'

app.directive('permission', permission)
export default pinia //导出pinia用于main.js注册
app.use(pinia)
app.use(router)

// pinia 安装后再拉取菜单（内部会使用 userStore）
// getMenuList('admin').then((menus) => {
//   const result = generateRoutes(menus)
//   console.log(result)
//   console.log(result[0]?.component)
//   console.log(result[0]?.children)
// })
// console.log(Object.keys(import.meta.glob('@/page/**/*.vue')))

app.mount('#app')
