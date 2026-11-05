<template>
    <div class="layout-logo">
        <!-- 引入一个在线图标 -->
        <img src="C:\Users\admin\Desktop\前端资料\硅谷甄选\硅谷甄选\代码\vue3_admin_template\my_vue3_admin_template\my_vue3_admin_template\public\assets\logo.png"
            alt="logo" />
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