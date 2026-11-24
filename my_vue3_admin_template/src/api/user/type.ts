// {
//     "username": "lidongxu",
//     "password": "111111",
//     "repassword": "111111"
// }
export interface LoginForm {
  username: string
  password: string
  repassword?: string
}

// 后端统一返回结构：
//   成功: { code: 0, message: "登录成功！", token: "Bearer eyJ..." }
//   失败: { code: 2, message: "...", token 不存在 }
// 拦截器会在 code !== 0 时 reject，所以业务层 await 拿到的一定是 token 存在的版本
export interface LoginResponse {
  code: number
  message: string
  token?: string
}

export interface UserInfoResponse {
  code: number
  message: string
  data: {
    username: string
    nickname: string | null
    user_pic: string | null
  }
}

