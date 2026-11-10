import request from '@/utils/request'

enum API {
  LOGIN_URL = 'api/login',
  // https://big-event-vue-api-t.itheima.net/api/reg
  REGISTER_URL = 'api/reg'
}
import type { LoginForm, LoginResponse } from './type'

// 登录接口
// 注意：拦截器已经把返回值从 AxiosResponse 解包成 res.data（即后端原始结构），
// 所以这里声明返回 Promise<LoginResponse> 而不是 Promise<AxiosResponse<LoginResponse>>
export const login = (data: LoginForm) => {
  return request<LoginResponse, LoginResponse>({
    url: API.LOGIN_URL,
    method: 'POST',
    data
  })
}
// 注册接口
export const register = (data: LoginForm) => {
  return request<LoginResponse, LoginResponse>({
    url: API.REGISTER_URL,
    method: 'POST',
    data
  })
}
