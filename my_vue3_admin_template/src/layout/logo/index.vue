<template>
    <div class="layout-logo">
        <!-- 引入一个在线图标 -->
        <img src="/assets/logo.png" alt="logo" />
    </div>
</template>

<script setup lang='ts'>
import { ref, reactive } from 'vue'
import { Icon } from '@iconify/vue'
</script>

<style lang='scss' scoped>
.layout-logo {
    height: 100px;
    line-height: 100px;
    text-align: center;

    font-size: 70px;
    color: #745252;
}
</style>