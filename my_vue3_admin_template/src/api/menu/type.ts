// 菜单 meta：只放渲染菜单和路由需要的展示信息
export interface MenuMeta {
  title: string
  icon?: string
  hidden?: boolean
}

// 后端/mock 返回的菜单节点：component 暂时是字符串，后面再映射成真正组件
export interface MenuRoute {
  path: string
  name?: string
  component?: string
  redirect?: string
  meta?: MenuMeta
  children?: MenuRoute[]
}
