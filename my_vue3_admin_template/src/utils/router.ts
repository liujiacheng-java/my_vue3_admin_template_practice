import type { RouteRecordRaw } from 'vue-router'
import type { MenuRoute } from '@/api/menu/type'
import Layout from '@/layout/index.vue'

// 1. 登记表：把 page 下所有 .vue 收集起来（写死，不能拼变量）
const pages = import.meta.glob('@/page/**/*.vue')

// 2. 字符串 → 组件加载函数
// 从登记表中根据字符串加载组件
// 例如：resolveComponent('page/index/index.vue')
// 返回：import('@/page/index/index.vue')
const resolveComponent = (name: string) => {
  if (name === 'Layout') {
    return Layout
  }
  const component = '/src/page/' + name + '.vue'
  return pages[component]
}
//  {
//       path: '/user',
//       name: 'User',
//       component: 'Layout',
//       redirect: '/user/info',
//       meta: {
//         title: '个人中心',
//         icon: 'User'
//       },
//       children: userChildren
//     }
// 3. 单个菜单节点 → 单条路由
const toRoute = (item: MenuRoute): RouteRecordRaw => {
  return {
    path: item.path,
    name: item.name,
    component: resolveComponent(item.component || ''),
    redirect: item.redirect,
    meta: item.meta,
    children: item.children?.map(toRoute)
  } as RouteRecordRaw
}
// const toRoute = (item: MenuRoute): RouteRecordRaw => {
// 直接 改掉了接口返回的原始菜单数据
//   item.component = resolveComponent(item.component || '') as any
//  return item as RouteRecordRaw
// }
//// 4. 对外入口：整个数组
// 例如：[
//   { path: '/index', component: () => import('@/page/index/index.vue') },
//   { path: '/article/category', component: () => import('@/page/article/category/index.vue') }
// ]
export const generateRoutes = (menuList: MenuRoute[]): RouteRecordRaw[] =>
  menuList.map(toRoute)
