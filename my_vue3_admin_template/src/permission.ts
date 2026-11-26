import router from '@/router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'
NProgress.configure({ showSpinner: false })

router.beforeEach(async (to, _from, next) => {
  const userStore = useUserStore()
  NProgress.start()
  const token = localStorage.getItem('token')

  if (token) {
    // 已登录还访问登录页 → 回首页
    if (to.path === '/login') {
      next({ path: '/' })
    } else {
      try {
        if (!userStore.hasLoadedRoutes) {
          await userStore.loadRoutes()

          // 1. 一条条注册进 router
          userStore.menuRoutes.forEach((route) => {
            router.addRoute(route)
          })

          // 2. 404 必须最后注册
          router.addRoute({
            path: '/:pathMatch(.*)*',
            redirect: '/'
          })

          // 3. 重新匹配当前地址
          next({ ...to, replace: true })
          return
        }

        next()
      } catch (error) {
        next({ path: '/login', query: { redirect: to.fullPath } })
        ElMessage.error((error as Error).message || '加载菜单失败')
        userStore.resetUserInfo()
        localStorage.removeItem('token')
      }
    }
  } else {
    // 未登录：登录页直接放行，其余带 redirect 回登录页
    if (to.path === '/login') {
      next()
    } else {
      next({ path: '/login', query: { redirect: to.fullPath } })
    }
  }
})

router.afterEach(() => {
  NProgress.done()
})
