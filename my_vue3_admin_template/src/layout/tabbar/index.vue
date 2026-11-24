<template>
  <div class="tabbar">
    <div class="tabbar-left">
      <!-- 折叠/展开按钮 -->
      <el-icon
        style="color: #000"
        @click="settingStore.isCollapse = !settingStore.isCollapse"
      >
        <Expand v-if="settingStore.isCollapse" />
        <Fold v-else />
      </el-icon>
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item
          v-for="item in $route.matched"
          :key="item.path"
          :to="item.path"
        >
          {{ item.meta?.title || '' }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="user-info">
      <!-- 用户名 -->
      <span>{{ username }}</span>
      <!-- 头像 -->
      <el-dropdown trigger="click">
        <!-- 默认插槽：点击区域 -->
        <el-avatar :src="avatar" size="medium" />

        <!-- 名为 dropdown 的插槽：弹出的菜单 -->
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>个人中心</el-dropdown-item>
            <el-dropdown-item @click="handleLogout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, Expand, Fold } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useSettingStore } from '@/stores/setting'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
const $route = useRoute()
const settingStore = useSettingStore()
const userStore = useUserStore()
// 状态用 storeToRefs 解构保持响应式；action 直接从 store 上解构
const { avatar, username } = storeToRefs(userStore)
const { resetUserInfo } = userStore
// 退出登录
const handleLogout = () => {
  localStorage.removeItem('token')
  // 清空仓库中的用户信息（持久化数据会同步更新）
  resetUserInfo()
  // 刷新页面，跳回登录页
  window.location.reload()
}
</script>

<style lang="scss" scoped>
.tabbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding-left: 10px;
  color: #fff;
  cursor: pointer;
  .user-info {
    display: flex;
    align-items: center;
  }
  .tabbar-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }
}
</style>
