import { createApp } from 'vue'
import 'element-plus/dist/index.css'
import { createPinia } from 'pinia' //引入pinia
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate' //引入持久化插件

import App from './App.vue'
import router from './router'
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
export default pinia //导出pinia用于main.js注册
app.use(pinia)
app.use(router)

app.mount('#app')
