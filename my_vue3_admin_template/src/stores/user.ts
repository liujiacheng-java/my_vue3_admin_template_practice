import { defineStore } from 'pinia'
import { ref } from 'vue'
// 组合式API
export const useUserStore = defineStore('user', () => {
  const avatar = ref<string>(
    'C:\Users\admin\Desktop\前端资料\硅谷甄选\硅谷甄选\代码\vue3_admin_template\my_vue3_admin_template\my_vue3_admin_template\public\favicon.ico'
  )
  const username = ref<string>('刘家成')
  return {
    avatar,
    username
  }
})
