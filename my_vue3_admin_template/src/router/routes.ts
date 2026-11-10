import type { RouteRecordRaw } from 'vue-router'
import Layout from '@/layout/index.vue'
import Category from '@/page/article/Category.vue'
import Manage from '@/page/article/Manage.vue'
import UserInfo from '@/page/user/UserInfo.vue'
import UserAvatar from '@/page/user/UserAvatar.vue'
import UserPassword from '@/page/user/UserPassword.vue'
export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/page/login/UserLogin.vue'),
    meta: {
      hidden: true,
      title: '登录',
      icon: 'Login'
    }
  },
  {
    path: '/',
    name: 'Layout',
    component: Layout,
    redirect: '/article/category',
    meta: {
      hidden: false,
      title: '首页',
      icon: 'Home'
    },
    children: [
      {
        path: '/article/category',
        name: 'Category',
        component: Category,
        meta: {
          hidden: false,
          title: '文章分类',
          icon: 'Folder'
        }
      },
      {
        path: '/article/manage',
        name: 'Manage',
        component: Manage,
        meta: {
          hidden: false,
          title: '文章管理',
          icon: 'Document'
        }
      }
    ]
  },
  {
    path: '/user',
    name: 'User',
    component: Layout,
    redirect: '/user/info',
    meta: {
      hidden: false,
      title: '个人中心',
      icon: 'User'
    },
    children: [
      {
        path: '/user/info',
        name: 'UserInfo',
        component: UserInfo,
        meta: {
          hidden: false,
          title: '用户信息',
          icon: 'User'
        }
      },
      {
        path: '/user/avatar',
        name: 'UserAvatar',
        component: UserAvatar,
        meta: {
          hidden: false,
          title: '用户头像',
          icon: 'Avatar'
        }
      },
      {
        path: '/user/password',
        name: 'UserPassword',
        component: UserPassword,
        meta: {
          hidden: false,
          title: '用户密码',
          icon: 'Lock'
        }
      }
    ]
  },
  // {
  //   path: '/user/avatar',
  //   name: 'UserAvatar',
  //   component: UserAvatar,
  //   meta: {
  //     title: '用户头像',
  //     icon: 'Avatar'
  //   }
  // },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]
