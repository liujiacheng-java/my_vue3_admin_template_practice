import type { Directive } from 'vue'
import { useUserStore } from '@/stores/user'
import { storeToRefs } from 'pinia'

export const permission: Directive<HTMLElement, string[]> = {
  mounted(el, binding) {
    const userStore = useUserStore()
    const { roles } = storeToRefs(userStore)
    // 1. 拿当前用户角色
    const userRoles = roles.value

    // 2. 判断 binding.value 里有没有交集
    const hasPermission = userRoles.some((role) => binding.value.includes(role))

    if (!hasPermission) {
      el.remove()
    }
    // 3. 没有就 el.remove()
  }
}
