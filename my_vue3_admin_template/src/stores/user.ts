import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { getUser } from '@/api/user'
// 拉取菜单路由
import { getMenuList, getRoles } from '@/api/menu'
// 生成路由
import { generateRoutes } from '@/utils/router'
export const useUserStore = defineStore(
  'user',
  () => {
    const avatar = ref('/favicon.ico')
    const username = ref('')
    const menuRoutes = ref<RouteRecordRaw[]>([])
    const hasLoadedRoutes = ref(false)
    const roles = ref<string[]>([])
    // 拉取用户信息
    const getUserInfo = async () => {
      const res = await getUser()
      avatar.value = res.data.user_pic || '/favicon.ico'
      username.value = res.data.username
      // 调用 getRoles 函数获取用户角色
      roles.value = await getRoles(username.value)
    }

    // 退出登录时清空用户信息,并重置菜单路由
    // 重置菜单路由
    const resetUserInfo = () => {
      avatar.value = '/favicon.ico'
      username.value = ''
      menuRoutes.value = []
      roles.value = []
      hasLoadedRoutes.value = false
    }
    // 拉取菜单路由
    const loadRoutes = async () => {
      if (!username.value || roles.value.length === 0) await getUserInfo()
      const res = await getMenuList(username.value)
      const result = generateRoutes(res)
      menuRoutes.value = result
      hasLoadedRoutes.value = true
    }

    
    return {
      avatar,
      username,
      getUserInfo,
      resetUserInfo,
      loadRoutes,
      menuRoutes,
      hasLoadedRoutes,
      roles,
      getRoles
    }
  },
  {
    persist: {
      pick: ['avatar', 'username']
    }
  }
)
