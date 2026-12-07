import type { MenuRoute } from './type'

// 所有用户都有的文章分类页面
const baseArticleChildren: MenuRoute[] = [
  {
    path: '/article/category',
    name: 'Category',
    component: 'article/Category',
    meta: {
      title: '文章分类',
      icon: 'Folder'
    }
  }
]

// 只有 admin 才多出来的文章管理页面
const adminArticleChildren: MenuRoute[] = [
  ...baseArticleChildren,
  {
    path: '/article/manage',
    name: 'Manage',
    component: 'article/Manage',
    meta: {
      title: '文章管理',
      icon: 'Document'
    }
  }
]

// 个人中心暂时所有登录用户都能访问
const userChildren: MenuRoute[] = [
  {
    path: '/user/info',
    name: 'UserInfo',
    component: 'user/UserInfo',
    meta: {
      title: '用户信息',
      icon: 'User'
    }
  },
  {
    path: '/user/avatar',
    name: 'UserAvatar',
    component: 'user/UserAvatar',
    meta: {
      title: '用户头像',
      icon: 'Avatar'
    }
  },
  {
    path: '/user/password',
    name: 'UserPassword',
    component: 'user/UserPassword',
    meta: {
      title: '用户密码',
      icon: 'Lock'
    }
  }
]

const createMenuRoutes = (username: string): MenuRoute[] => {
  const isAdmin = username === 'admin'

  return [
    {
      path: '/',
      name: 'Layout',
      component: 'Layout',
      redirect: '/article/category',
      meta: {
        title: '首页',
        icon: 'Home'
      },
      children: isAdmin ? adminArticleChildren : baseArticleChildren
    },
    {
      path: '/user',
      name: 'User',
      component: 'Layout',
      redirect: '/user/info',
      meta: {
        title: '个人中心',
        icon: 'User'
      },
      children: userChildren
    },
    ...(isAdmin
      ? [
          {
            path: '/acl',
            name: 'Acl',
            component: 'Layout',
            redirect: '/acl/user',
            meta: { title: '权限管理', icon: 'Lock' },
            children: [
              {
                path: '/acl/user',
                name: 'AclUser',
                component: 'acl/user/index',
                meta: { title: '用户管理' }
              },
              {
                path: '/acl/role',
                name: 'AclRole',
                component: 'acl/role/index',
                meta: { title: '角色管理' }
              },
              {
                path: '/acl/permission',
                name: 'AclPermission',
                component: 'acl/permission/index',
                meta: { title: '菜单管理' }
              }
            ]
          }
        ]
      : [])
  ]
}

// 模拟后端菜单接口：延迟 200ms 返回当前用户菜单树
export const getMenuList = (username: string): Promise<MenuRoute[]> => {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(createMenuRoutes(username))
    }, 200)
  })
}
export const getRoles = async (username: string): Promise<string[]> => {
  // 假装是后端返回的
  // `admin` 返回`['admin']` ，其他人返回`['user']`
  return username === 'admin' ? ['admin'] : ['user']
}
