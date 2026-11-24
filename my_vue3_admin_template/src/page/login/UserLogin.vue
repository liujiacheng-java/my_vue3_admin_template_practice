<template>
  <div>
    <!-- :model="form" 要绑定的表单数据对象 -->
    <el-form ref="formRef" :model="form" :rules="rules" label-width="auto">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" placeholder="请输入用户名"></el-input>
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input
          v-model="form.password"
          placeholder="请输入密码"
          type="text"
        ></el-input>
      </el-form-item>
      <el-form-item v-if="!isLogin" label="确认密码" prop="repassword">
        <el-input
          v-model="form.repassword"
          placeholder="请确认密码"
          type="text"
        ></el-input>
      </el-form-item>
      <el-form-item>
        <el-button :loading="loadingSubmit" type="primary" @click="submitForm">
          {{ isLogin ? '登录' : '注册' }}
        </el-button>
      </el-form-item>
    </el-form>
    <el-button type="primary" @click="isLogin = !isLogin"
      >切换登录/注册</el-button
    >
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { login, register } from '@/api/user'

const route = useRoute()
const router = useRouter()
// 加载状态
const loadingSubmit = ref(false)
//登录or注册
const isLogin = ref(true)
const formRef = ref<FormInstance>()
// 和后端约定一致：
//   username: 1-10 位大小写字母和数字
//   password: 6-15 位非空格字符
//   repassword: 和 password 一致
const rules = reactive<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: ['blur', 'change'] },
    {
      pattern: /^[A-Za-z0-9]{1,10}$/,
      message: '用户名需为 1-10 位大小写字母或数字',
      trigger: ['blur', 'change']
    }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: ['blur', 'change'] },
    {
      pattern: /^[\S]{6,15}$/,
      message: '密码需为 6-15 位，且不能包含空格',
      trigger: ['blur', 'change']
    }
  ],
  repassword: [
    {
      required: true,
      // 注意参数顺序：rule, value, callback
      validator: (_rule, value, callback) => {
        if (!value) {
          callback(new Error('请确认密码'))
        } else if (value !== form.password) {
          callback(new Error('两次密码不一致'))
        } else {
          callback()
        }
      },
      trigger: ['blur', 'change']
    }
  ]
})
// 定义表单数据对象
const form = reactive({
  username: '',
  password: '',
  repassword: ''
})

// 定义提交表单的方法
const submitForm = async () => {
  // 表单不存在，直接返回，避免报错
  if (!formRef.value) return
  // 验证表单数据是否符合规则
  const valid = await formRef.value.validate().catch(() => false)
  // 验证失败，直接返回
  if (!valid) return

  if (isLogin.value) {
    // 登录逻辑
    try {
      loadingSubmit.value = true
      // 业务层不用再判断 code —— 拦截器已经做完了：
      //   code !== 0 时拦截器弹 ElMessage + reject，这里会进入 catch
      //   code === 0 时拦截器 return res.data，这里直接拿到 { code, message, token }
      const res = await login(form)
      console.log(res)
      // 走到这里 = 业务成功（code === 0），拦截器已经放行
      // 存 token
      const token = res.token
      if (token) {
        localStorage.setItem('token', token)
      }
      ElMessage.success('登录成功')
      loadingSubmit.value = false
      // 优先跳回登录前访问的页面，否则跳首页
      const redirect = route.query.redirect
      router.push(typeof redirect === 'string' ? redirect : '/')
    } catch (e) {
      // 业务失败（code !== 0 被拦截器 reject）或 HTTP 层失败
      // 拦截器已经弹过 ElMessage.error 了，这里只需要兜底 console
      console.warn('请求失败：', e)
      loadingSubmit.value = false
    }
  } else {
    // 注册逻辑
    try {
      loadingSubmit.value = true
      await register(form)
      ElMessage.success('注册成功，请登录')
      // 注册完切到登录模式，后端不返回 token，让用户再输一次密码登录
      isLogin.value = true
      form.username = ''
      form.password = ''
      form.repassword = ''
    } catch (e) {
      console.warn('请求失败：', e)
      loadingSubmit.value = false
    }
  }
}
</script>

<style lang="scss" scoped></style>
