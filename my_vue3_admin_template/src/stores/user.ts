import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getUser } from '@/api/user'

export const useUserStore = defineStore(
  'user',
  () => {
    const avatar = ref('/favicon.ico')
    const username = ref('')

    // 拉取用户信息
    const getUserInfo = async () => {
      const res = await getUser()
      avatar.value = res.data.user_pic || '/favicon.ico'
      username.value = res.data.username
    }

    // 退出登录时清空用户信息
    const resetUserInfo = () => {
      avatar.value = '/favicon.ico'
      username.value = ''
    }

    return { avatar, username, getUserInfo, resetUserInfo }
  },
  {
    persist: true,
  },
)
