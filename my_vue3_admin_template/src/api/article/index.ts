import request from '@/utils/request'
import type { CategoryItem, CategoryListResponse, ApiResponse } from './type'
enum API {
  // 获取-文章分类
  // https://big-event-vue-api-t.itheima.net/my/cate/list
  GET_CATE_LIST = '/my/cate/list',
  ADD_CATE = '/my/cate/add',
  // 获取-文章分类详情
  // https://big-event-vue-api-t.itheima.net/my/cate/info
  GET_CATE_DETAIL = '/my/cate/info',
  //  https://big-event-vue-api-t.itheima.net/my/cate/info
  UPDATE_CATE = '/my/cate/info',
  // https://big-event-vue-api-t.itheima.net/my/cate/del
  DELETE_CATE = '/my/cate/del'
}

export const getCategoryList = () => {
  return request<CategoryListResponse, CategoryListResponse>({
    url: API.GET_CATE_LIST,
    method: 'GET'
  })
}

export const addCategory = (data: CategoryItem) => {
  return request<ApiResponse<unknown>, ApiResponse<unknown>>({
    url: API.ADD_CATE,
    method: 'POST',
    data
  })
}
// 获取-文章分类详情
export const getCategoryDetail = (id: number) => {
  return request<ApiResponse<CategoryItem>, ApiResponse<CategoryItem>>({
    url: API.GET_CATE_DETAIL,
    method: 'GET',
    params: {
      id
    }
  })
}

// 更新-文章分类
export const updateCategory = (data: CategoryItem) => {
  return request<ApiResponse<unknown>, ApiResponse<unknown>>({
    url: API.UPDATE_CATE,
    method: 'PUT',
    data
  })
}
// 删除-文章分类
export const deleteCategory = (id: number) => {
  return request<ApiResponse<unknown>, ApiResponse<unknown>>({
    url: API.DELETE_CATE,
    method: 'DELETE',
    params: {
      id
    }
  })
}
