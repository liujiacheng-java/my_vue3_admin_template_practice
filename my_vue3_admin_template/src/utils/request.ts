import axios from 'axios'
import { ElMessage } from 'element-plus'
// 读取 .env.development / .env.production 中的接口地址
const baseURL = import.meta.env.VITE_BASE_URL
const service = axios.create({
  baseURL,
  // 超时时间
  timeout: 5000
})
// 请求拦截器：发请求前统一处理
service.interceptors.request.use(
  (config) => {
    // 从 localStorage 读登录时存下的 token，注入请求头
    const token = localStorage.getItem('token')
    if (token) {
      // token 本身已带 "Bearer " 前缀，直接赋值即可
      config.headers.Authorization = token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)
// 响应拦截器
service.interceptors.response.use(
  (res) => {
    // console.log(res)

    if (res.data.code !== 0) {
      ElMessage.error(res.data.message || '请求失败')
      // 失败，返回错误信息给调用者
      return Promise.reject(res.data)
    } else {
      // 成功，返回数据给调用者
      // console.log('111', res)
      return res.data
    }
  },
  (error) => {
    // HTTP 状态码处理
    if (error.response) {
      const { status, data } = error.response
      // 401：token 失效或未登录
      if (status === 401) {
        ElMessage.error(data?.message || '登录已过期，请重新登录')
        // 清掉失效 token，强制跳登录页
        localStorage.removeItem('token')
        // 用 router 跳（动态 import 避免循环依赖）
        import('@/router').then(({ router }) => {
          router.push('/login')
        })
      } else {
        ElMessage.error(data?.message || '请求失败')
      }
    } else {
      // 网络错误（断网、超时）
      ElMessage.error(error.message || '网络异常')
    }
    return Promise.reject(error)
  }
)
export default service
