import type { RouteRecordRaw } from 'vue-router'
import { getMenuList } from '@/api/menu'
import { useUserStore } from '@/stores/user'
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/page/login/UserLogin.vue'),
    meta: {
      hidden: true,
      title: '登录',
      icon: 'Login'
    }
  }
  // {
  //   path: '/',
  //   name: 'Layout',
  //   component: Layout,
  //   redirect: '/article/category',
  //   meta: {
  //     hidden: false,
  //     title: '首页',
  //     icon: 'Home'
  //   },
  //   children: [
  //     {
  //       path: '/article/category',
  //       name: 'Category',
  //       component: Category,
  //       meta: {
  //         hidden: false,
  //         title: '文章分类',
  //         icon: 'Folder'
  //       }
  //     },
  //     {
  //       path: '/article/manage',
  //       name: 'Manage',
  //       component: Manage,
  //       meta: {
  //         hidden: false,
  //         title: '文章管理',
  //         icon: 'Document'
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/user',
  //   name: 'User',
  //   component: Layout,
  //   redirect: '/user/info',
  //   meta: {
  //     hidden: false,
  //     title: '个人中心',
  //     icon: 'User'
  //   },
  //   children: [
  //     {
  //       path: '/user/info',
  //       name: 'UserInfo',
  //       component: UserInfo,
  //       meta: {
  //         hidden: false,
  //         title: '用户信息',
  //         icon: 'User'
  //       }
  //     },
  //     {
  //       path: '/user/avatar',
  //       name: 'UserAvatar',
  //       component: UserAvatar,
  //       meta: {
  //         hidden: false,
  //         title: '用户头像',
  //         icon: 'Avatar'
  //       }
  //     },
  //     {
  //       path: '/user/password',
  //       name: 'UserPassword',
  //       component: UserPassword,
  //       meta: {
  //         hidden: false,
  //         title: '用户密码',
  //         icon: 'Lock'
  //       }
  //     }
  //   ]
  // },
  // {
  //   path: '/:pathMatch(.*)*',
  //   redirect: '/'
  // }
]

export const routes = constantRoutes

let menuList= {}
export const getMenuRoutes = async () => {
  // store 必须在 pinia 安装之后才能使用，所以放在函数内部懒加载
  const userStore = useUserStore()
  const res = await getMenuList(userStore.username)
  menuList = res
  console.log(menuList)
  return menuList
}
