<template>
  <div
    class="layout-container"
    :class="{ 'is-collapsed': settingStore.isCollapse }"
  >
    <div class="layout-slide">
      <Logo v-show="!settingStore.isCollapse" />
      <el-menu
        router
        :default-active="$route.path"
        active-text-color="#409eff"
        background-color="#232323"
        text-color="#fff"
        mode="vertical"
        :collapse="settingStore.isCollapse"
      >
        <Menu :menuList="menuList" />
      </el-menu>
    </div>
    <div class="layout-tabbar">
      <Tabbar />
    </div>
    <div class="layout-content">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Logo from './logo/index.vue'
import Menu from './menu/index.vue'
import Tabbar from './tabbar/index.vue'
import { routes } from '@/router/routes'
import { useSettingStore } from '@/stores/setting'

const settingStore = useSettingStore()
const menuList = ref(routes)
</script>

<style lang="scss" scoped>
.layout-container {
  --slide-width: #{$sidebar-width};

  height: 100vh;
  width: 100%;
  position: relative;
  background-image: linear-gradient(180deg, #869fe1 0%, #72a1f1 100%);

  &.is-collapsed {
    --slide-width: #{$sidebar-collapsed-width};
  }
}

.layout-slide {
  position: fixed;
  top: 0;
  left: 0;
  width: var(--slide-width);
  height: 100%;
  background-color: #232323;
  transition: width 0.3s;

  // 折叠时隐藏 sub-menu 右侧箭头，避免和图标重叠
  :deep(.el-menu--collapse .el-sub-menu__icon-arrow) {
    display: none;
  }
}

.layout-tabbar {
  position: fixed;
  top: 0;
  left: var(--slide-width);
  width: calc(100% - var(--slide-width));
  height: 50px;
  background-color: #ffffff;
  z-index: 3;
  transition:
    left 0.3s,
    width 0.3s;
}

.layout-content {
  position: absolute;
  top: 50px;
  left: var(--slide-width);
  width: calc(100% - var(--slide-width));
  height: 10000px;
  background-color: #ccb5b8;
  transition:
    left 0.3s,
    width 0.3s;
}
</style>
