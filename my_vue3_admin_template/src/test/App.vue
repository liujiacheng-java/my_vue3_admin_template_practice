<template>
  <Counter :num="num" @update:num="num = $event" />
  <input ref="inputRef" type="text" v-model="arr">
  <ul>
    <li v-for="(item, index) in str" :key="index">{{ item }}
      <button @click="delItem(index)">
        删除我
      </button>
    </li>
  </ul>
  <ul>
    <li v-if="arr.length === 0">列表为空时显示暂无数据</li>
    <li v-else>列表长度：{{ arrLength }}</li>
    <li v-for="(item, index) in arr" :key="index">{{ item }}
      <button @click="delArrItem(index)">
        删除我
      </button>
    </li>
  </ul>
</template>

<script setup lang='ts'>
import { ref, reactive, computed, onMounted, watch } from 'vue'
// import Counter from './component/Counter.vue'
const num = ref(0)
const str = ref('hello')
const arr = ref(['a', 'b', 'c', 'd', 'e'])
const inputRef = ref<HTMLInputElement>()
const delItem = (index: number) => {
  str.value = str.value.slice(0, index) + str.value.slice(index + 1);
}

const delArrItem = (index: number) => {
  arr.value.splice(index, 1)
}
// 用 `computed` 算出列表长度并显示
const arrLength = computed(() => arr.value.length)
watch(arrLength, (newVal) => {
  if (newVal > 10 && inputRef.value) {
    inputRef.value.style.borderColor = 'red'
  } else {
    inputRef.value!.style.borderColor = ''
  }
})

</script>

<style lang='scss' scoped></style>
