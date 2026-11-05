<template>
    <div>
        <h1>UserList</h1>
        <p>这是一个用户列表页面</p>
        <button @click="router.push('/')">跳转首页</button>
    </div>
</template>

<script setup lang='ts'>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

</script>

<style lang='scss' scoped></style>