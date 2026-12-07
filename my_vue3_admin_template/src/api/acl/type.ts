// ACL（权限管理）模块的数据类型
// 字段命名尽量贴近真实后端，方便以后换成真接口

// 菜单：用 pid 把扁平数组串成树
export interface MenuItem {
  id: number
  pid: number // 父级 id，0 表示顶层
  name: string // 路由 name，如 'Category'
  path: string // 路由地址，如 '/article/category'
  component?: string // 组件字符串，如 'article/Category'
  title: string // 显示名称
  level: number // 层级：1 / 2 / 3
  type: number // 1 = 菜单，2 = 按钮
  children?: MenuItem[]
  select?: boolean // 给角色分配权限时，是否已勾选
}

// 菜单新增/编辑表单
export interface MenuForm {
  id?: number
  pid: number
  name: string
  path: string
  component?: string
  title: string
  level: number
  type: number
}

// 角色
export interface RoleItem {
  id: number
  roleName: string
  remark: string
  createTime: string
}

export interface RoleForm {
  id?: number
  roleName: string
  remark?: string
}

// 用户
export interface UserItem {
  id: number
  username: string
  name: string
  roleName: string
  createTime: string
}

export interface UserForm {
  id?: number
  username: string
  name: string
  password?: string
}

// 通用分页返回
export interface PageResult<T> {
  records: T[]
  total: number
  size: number
  current: number
  pages: number
}

// 用户角色分配弹窗需要的数据
export interface AssignRolesResult {
  assignRoles: RoleItem[] // 当前用户已拥有的角色
  allRolesList: RoleItem[] // 全部角色
}
