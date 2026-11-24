// src/api/article/type.ts
export interface CategoryItem {
  id?: number
  cate_name: string
  cate_alias: string
}

export interface ApiResponse<T> {
  code: number
  message: string
  data?: T
}

export type CategoryListResponse = ApiResponse<CategoryItem[]>
