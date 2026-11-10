import axios from 'axios'
import { ElMessage } from 'element-plus'
const baseURL = 'https://big-event-vue-api-t.itheima.net/'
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
      return Promise.reject(res.data)
    } else {
      // 成功，返回数据给调用者
      return res.data
    }
  },
  (error) => {
    ElMessage.error(error.response.data.message || '请求失败')
    return Promise.reject(error)
  }
)
export default service
