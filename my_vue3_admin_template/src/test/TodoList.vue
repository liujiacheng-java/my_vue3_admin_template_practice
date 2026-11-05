<template>
  <div class="box">
    <!-- 头部 -->
    <div class="head">
      <!-- 标题 + 统计 -->
      <div class="counter">
        <h3>待办事项: 剩余{{ count }}项</h3>
      </div>
      <!-- 输入区 -->
      <div class="addItem">
        <!-- 输入框按 Enter 等价于点「添加」 -->
        <input v-model="title" type="text" placeholder="请输入待办事项">
        <button :disabled="!title || title.trim() === ''" @keyup.enter="addItem()" @click="addItem()">添加</button>
      </div>
    </div>
    <!-- 内容 -->
    <div class="content">
      <span v-if="count === 0">暂无待办，去添加一条吧</span>
      <TodoItem v-for="item in filterList" :key="item.id" :item="item" @delete:item="deleteItem"
        @update:item="updateItem" @modify:item="modifyItem" />
      <button @click="clearDone">清空已完成</button>
    </div>
    <!-- 底部 -->
    <div class=" footer">
      <button @click="btn = ''">全部</button>
      <button @click="btn = '0'">未完成</button>
      <button @click="btn = '1'">已完成</button>
    </div>
  </div>
</template>

<script setup lang='ts'>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import TodoItem from './component/TodoItem.vue'
// const arr = ref(['a', 'b', 'c', 'd', 'e'])
interface Todo {
  id: number | string
  title: string
  done: boolean
  createdAt: number
}
const btn = ref('')
const title = ref('')
// 定义列表数据，对应图片里的三条任务
const list = ref<Todo[]>([
  { id: 1, title: '学完 Vue3 响应式', done: true, createdAt: Date.now() - 10000 * 1000 * 24 },
  { id: 2, title: '盲写第 2 关', done: false, createdAt: Date.now() - 10000 * 1000 * 24 },
  { id: 3, title: '每天 1 道 LeetCode', done: false, createdAt: Date.now() - 10000 * 1000 * 24 }
])

// 更新列表数据
const updateItem = (item: Todo) => {
  item.done = !item.done
}
// 添加待办事项
const addItem = (addTitle: string = title.value) => {
  title.value = addTitle
  list.value.unshift({ id: Date.now(), title: title.value, done: false, createdAt: Date.now() - 10000 * 1000 * 24 })
  title.value = ''
}
// 删除待办事项
const deleteItem = (item: Todo) => {
  list.value = list.value.filter((i) => i.id !== item.id)
}
// 统计待办事项数量
const count = computed(() => {
  return list.value.filter((i) => !i.done).length
})
// 清空已完成
const clearDone = () => {
  list.value = list.value.filter((i) => !i.done)
}
// 过滤列表
const filterList = computed(() => {
  if (btn.value === '') {
    return list.value
  } else if (btn.value === '0') {
    return list.value.filter((i) => !i.done)
  } else if (btn.value === '1') {
    return list.value.filter((i) => i.done)
  }
})
// 修改待办事项
const modifyItem = (newTitle: string, item: Todo) => {
  item.title = newTitle
}
</script>

<style lang='scss' scoped>
.box {
  width: 700px;
  background-color: #8bee98;
  border: 1px solid #5c5a5a;
  margin: 50px auto;

  .head {
    width: 100%;
    height: 100px;
    background-color: #747070;
    border-bottom: 1px solid #000000;

    .counter {
      width: 100%;
      height: 50%;
      background-color: #b0b4fb;
    }

    .addItem {
      width: 100%;
      height: 50px;
      background-color: #f7b3c1;
    }
  }

  .content {
    width: 100%;
    height: 400px;
    background-color: #bcff98;
  }

  .footer {
    width: 100%;
    height: 50px;
    background-color: #f4b0d6;
  }
}
</style>
