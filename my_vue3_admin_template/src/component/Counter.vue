<template>
    <div>
        <h1>{{ num }}</h1>
        <button @click="$emit('update:num', num + 1)">增加</button>
        <button @click="$emit('update:num', num - 1)">减少</button>
    </div>
</template>

<script setup lang='ts'>
import { ref, reactive, computed, onMounted, watch } from 'vue'
defineProps<{ num: number }>()

</script>

<style lang='scss' scoped></style>