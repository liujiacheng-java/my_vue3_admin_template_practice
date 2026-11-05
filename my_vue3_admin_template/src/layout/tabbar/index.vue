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
      <span>{{ userStore.username }}</span>
      <!-- 头像 -->
      <el-avatar :src="userStore.avatar" size="medium" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight } from '@element-plus/icons-vue'
import { useUserStore } from '@/stores/user'
import { useSettingStore } from '@/stores/setting'
import { useRoute } from 'vue-router'
const $route = useRoute()
console.log($route.matched)
const settingStore = useSettingStore()
const userStore = useUserStore()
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
