import type {
  MenuItem,
  MenuForm,
  RoleItem,
  RoleForm,
  UserItem,
  UserForm,
  PageResult,
  AssignRolesResult
} from './type'

// 模拟网络延迟，保证调用方会走异步流程
const delay = <T>(data: T, ms = 200): Promise<T> =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(data), ms)
  })

// 深拷贝，避免页面直接改到 mock 的原始数据
const clone = <T>(data: T): T => JSON.parse(JSON.stringify(data)) as T

// ==================== 菜单数据（扁平表） ====================
const menus: MenuItem[] = [
  { id: 1, pid: 0, name: 'Layout', path: '/', component: 'Layout', title: '首页', level: 1, type: 1 },
  { id: 11, pid: 1, name: 'Category', path: '/article/category', component: 'article/Category', title: '文章分类', level: 2, type: 1 },
  { id: 12, pid: 1, name: 'Manage', path: '/article/manage', component: 'article/Manage', title: '文章管理', level: 2, type: 1 },
  { id: 2, pid: 0, name: 'User', path: '/user', component: 'Layout', title: '个人中心', level: 1, type: 1 },
  { id: 21, pid: 2, name: 'UserInfo', path: '/user/info', component: 'user/UserInfo', title: '用户信息', level: 2, type: 1 },
  { id: 22, pid: 2, name: 'UserAvatar', path: '/user/avatar', component: 'user/UserAvatar', title: '用户头像', level: 2, type: 1 },
  { id: 23, pid: 2, name: 'UserPassword', path: '/user/password', component: 'user/UserPassword', title: '用户密码', level: 2, type: 1 },
  { id: 3, pid: 0, name: 'Acl', path: '/acl', component: 'Layout', title: '权限管理', level: 1, type: 1 },
  { id: 31, pid: 3, name: 'AclUser', path: '/acl/user', component: 'acl/user', title: '用户管理', level: 2, type: 1 },
  { id: 32, pid: 3, name: 'AclRole', path: '/acl/role', component: 'acl/role', title: '角色管理', level: 2, type: 1 },
  { id: 33, pid: 3, name: 'AclPermission', path: '/acl/permission', component: 'acl/permission', title: '菜单管理', level: 2, type: 1 },
  { id: 311, pid: 31, name: 'AclUserAdd', path: '', title: '添加用户', level: 3, type: 2 },
  { id: 312, pid: 31, name: 'AclUserRemove', path: '', title: '删除用户', level: 3, type: 2 },
  { id: 321, pid: 32, name: 'AclRoleAdd', path: '', title: '添加角色', level: 3, type: 2 }
]

// ==================== 角色数据 ====================
let roleIdSeed = 4
const roles: RoleItem[] = [
  { id: 1, roleName: '超级管理员', remark: '拥有全部权限', createTime: '2026-01-01 10:00:00' },
  { id: 2, roleName: '编辑', remark: '可以看文章并管理分类', createTime: '2026-01-02 10:00:00' },
  { id: 3, roleName: '访客', remark: '只读', createTime: '2026-01-03 10:00:00' }
]

// 角色 → 菜单 id 集合（给角色分配权限就是改这里）
const roleMenuMap: Record<number, number[]> = {
  1: menus.map((m) => m.id),
  2: [1, 11, 12, 2, 21, 22, 23],
  3: [1, 11]
}

// ==================== 用户数据 ====================
let userIdSeed = 5
const baseUsers = [
  { id: 1, username: 'admin', name: '管理员', createTime: '2026-01-01 10:00:00' },
  { id: 2, username: 'zhangsan', name: '张三', createTime: '2026-01-02 10:00:00' },
  { id: 3, username: 'lisi', name: '李四', createTime: '2026-01-03 10:00:00' },
  { id: 4, username: 'wangwu', name: '王五', createTime: '2026-01-04 10:00:00' }
]

// 用户 → 角色 id 集合
const userRoleMap: Record<number, number[]> = {
  1: [1],
  2: [2],
  3: [3],
  4: [2]
}

// ==================== 内部工具 ====================
// 扁平数组 → 树
const buildTree = (list: MenuItem[], pid = 0): MenuItem[] =>
  list
    .filter((item) => item.pid === pid)
    .map((item) => {
      const children = buildTree(list, item.id)
      return children.length ? { ...item, children } : { ...item }
    })

// 找出某个菜单及其所有后代 id
const collectIds = (list: MenuItem[], id: number): number[] => {
  const result = [id]
  list
    .filter((item) => item.pid === id)
    .forEach((child) => {
      result.push(...collectIds(list, child.id))
    })
  return result
}

// 分页
const paginate = <T>(list: T[], page: number, limit: number): PageResult<T> => ({
  records: list.slice((page - 1) * limit, page * limit),
  total: list.length,
  size: limit,
  current: page,
  pages: Math.ceil(list.length / limit)
})

// 把用户关联的角色拼成 roleName 字符串
const toUserItem = (user: (typeof baseUsers)[number]): UserItem => {
  const names = (userRoleMap[user.id] ?? [])
    .map((rid) => roles.find((r) => r.id === rid)?.roleName)
    .filter(Boolean)
  return {
    ...user,
    roleName: names.join('、')
  }
}

// ==================== 菜单接口 ====================
export const getMenuTree = (): Promise<MenuItem[]> => delay(clone(buildTree(menus)))

export const saveMenu = (form: MenuForm): Promise<null> => {
  const id = Math.max(...menus.map((m) => m.id)) + 1
  menus.push({ ...form, id, level: form.pid === 0 ? 1 : 2 })
  return delay(null)
}

export const updateMenu = (form: MenuForm): Promise<null> => {
  const target = menus.find((m) => m.id === form.id)
  if (target) Object.assign(target, form)
  return delay(null)
}

export const deleteMenu = (id: number): Promise<null> => {
  const ids = collectIds(menus, id)
  const remain = menus.filter((m) => !ids.includes(m.id))
  menus.length = 0
  menus.push(...remain)
  // 从角色的权限里一起去掉
  Object.keys(roleMenuMap).forEach((key) => {
    const rid = Number(key)
    const owned = roleMenuMap[rid] ?? []
    roleMenuMap[rid] = owned.filter((mid) => !ids.includes(mid))
  })
  return delay(null)
}

// 角色分配权限时：返回整棵树，并把该角色已有的菜单标记 select = true
export const getMenuByRole = (roleId: number): Promise<MenuItem[]> => {
  const owned = roleMenuMap[roleId] ?? []
  const mark = (list: MenuItem[]): MenuItem[] =>
    list.map((item) => ({
      ...item,
      select: owned.includes(item.id),
      children: item.children ? mark(item.children) : undefined
    }))
  return delay(mark(buildTree(menus)))
}

export const assignMenus = (roleId: number, menuIds: number[]): Promise<null> => {
  roleMenuMap[roleId] = [...menuIds]
  return delay(null)
}

// ==================== 角色接口 ====================
export const getRoleList = (page = 1, limit = 5): Promise<PageResult<RoleItem>> =>
  delay(paginate(clone(roles), page, limit))

export const getAllRoles = (): Promise<RoleItem[]> => delay(clone(roles))

export const saveRole = (form: RoleForm): Promise<null> => {
  roleIdSeed += 1
  roles.push({
    id: roleIdSeed,
    roleName: form.roleName,
    remark: form.remark ?? '',
    createTime: new Date().toLocaleString()
  })
  roleMenuMap[roleIdSeed] = []
  return delay(null)
}

export const updateRole = (form: RoleForm): Promise<null> => {
  const target = roles.find((r) => r.id === form.id)
  if (target) {
    target.roleName = form.roleName
    target.remark = form.remark ?? ''
  }
  return delay(null)
}

export const deleteRole = (id: number): Promise<null> => {
  const index = roles.findIndex((r) => r.id === id)
  if (index > -1) roles.splice(index, 1)
  delete roleMenuMap[id]
  return delay(null)
}

// ==================== 用户接口 ====================
export const getUserList = (
  page = 1,
  limit = 5,
  username = ''
): Promise<PageResult<UserItem>> => {
  const keyword = username.trim()
  const list = baseUsers
    .filter((u) => (keyword ? u.username.includes(keyword) : true))
    .map(toUserItem)
  return delay(paginate(list, page, limit))
}

export const saveUser = (form: UserForm): Promise<null> => {
  userIdSeed += 1
  baseUsers.push({
    id: userIdSeed,
    username: form.username,
    name: form.name,
    createTime: new Date().toLocaleString()
  })
  userRoleMap[userIdSeed] = []
  return delay(null)
}

export const updateUser = (form: UserForm): Promise<null> => {
  const target = baseUsers.find((u) => u.id === form.id)
  if (target) {
    target.username = form.username
    target.name = form.name
  }
  return delay(null)
}

export const deleteUser = (id: number): Promise<null> => {
  const index = baseUsers.findIndex((u) => u.id === id)
  if (index > -1) baseUsers.splice(index, 1)
  delete userRoleMap[id]
  return delay(null)
}

export const batchDeleteUser = (ids: number[]): Promise<null> => {
  const remain = baseUsers.filter((u) => !ids.includes(u.id))
  baseUsers.length = 0
  baseUsers.push(...remain)
  ids.forEach((id) => delete userRoleMap[id])
  return delay(null)
}

export const getAssignRoles = (userId: number): Promise<AssignRolesResult> => {
  const ownedIds = userRoleMap[userId] ?? []
  return delay({
    assignRoles: clone(roles.filter((r) => ownedIds.includes(r.id))),
    allRolesList: clone(roles)
  })
}

export const assignRoles = (userId: number, roleIds: number[]): Promise<null> => {
  userRoleMap[userId] = [...roleIds]
  return delay(null)
}
