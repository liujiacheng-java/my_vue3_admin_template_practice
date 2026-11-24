<template>
  <div>
    <!-- element-menu组件 -->

    <template v-for="item in menuList" :key="item.path">
      <!-- 没有孩子 -->
      <template v-if="!item.children && !item.meta?.hidden">
        <el-menu-item :index="item.path">
          <el-icon>
            <component :is="item.meta?.icon || ''" />
          </el-icon>
          <span>{{ item.meta?.title || '' }}</span>
        </el-menu-item>
      </template>
      <!-- 有一个孩子 -->
      <template v-else-if="item?.children?.length === 1 && !item.meta?.hidden">
        <el-menu-item :index="item?.children[0]?.path">
          <el-icon>
            <component :is="item?.children[0]?.meta?.icon || ''" />
          </el-icon>
          <span>{{ item?.children[0]?.meta?.title || '' }}</span>
        </el-menu-item>
      </template>
      <!-- 有多个孩子 -->
      <template v-else>
        <el-sub-menu :index="item.path" v-if="!item.meta?.hidden">
          <template #title>
            <el-icon>
              <component :is="item.meta?.icon || ''" />
            </el-icon>
            <span v-if="!settingStore.isCollapse">{{
              item.meta?.title || ''
            }}</span>
          </template>
          <Menu :menuList="item?.children || []" />
        </el-sub-menu>
      </template>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import type { PropType } from 'vue'
import { useSettingStore } from '@/stores/setting'
import type { RouteRecordRaw } from 'vue-router'
import Menu from './index.vue'

const settingStore = useSettingStore()

const props = defineProps({
  menuList: {
    type: Array as PropType<RouteRecordRaw[]>,
    default: () => []
  }
})

const $route = useRoute()
</script>

<style lang="scss" scoped>
span {
  overflow: hidden;
}
</style>
