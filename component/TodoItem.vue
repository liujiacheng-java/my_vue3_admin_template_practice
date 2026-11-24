<template>
    <!-- 我只负责渲染一条待办，循环交给父组件的 v-for -->
    <div class="todo-item">

        <!-- 2. 复选框 (图片里的方框) -->
        <input type="checkbox" :checked="item.done" @change="emit('update:item', item)" />

        <!-- 3. 任务文字 -->
        <span v-if="!showInput" @dblclick="changeShowInput" class="task-text" :class="{ 'done': item.done }">{{
            item.title }}</span>
        <input v-else v-model="editValue" @blur="addTitle" @keyup.esc="quitEdit" @keyup.enter="addTitle"
            ref="inputRef" />
        <button class="delete-btn" @click="emit('delete:item', item)">删除</button>
    </div>
</template>

<script setup lang='ts'>
import { ref, nextTick } from 'vue'
const emit = defineEmits(['delete:item', 'update:item', 'add:item', 'modify:item'])
// 每个组件实例只接收一条数据
interface Todo {
    id: number | string
    title: string
    done: boolean
    createdAt: number
}
const inputRef = ref<HTMLInputElement>()
const showInput = ref(false)
const props = defineProps<{ item: Todo }>()
// 编辑中的临时值，与 props.item.title 解耦
const editValue = ref('')

// // 当点击复选框时，改变该条数据的状态
// const toggleStatus = (item: Todo) => {
//     // item 是父组件数组里的同一个对象，改它的属性能生效；
//     // 但更规范的做法是 emit 事件让父组件改，课程讲到 emit 时再重构
//     props.item.done = !props.item.done
// }
// 切换显示状态
const changeShowInput = async () => {
    // 已完成的任务不能编辑
    if (props.item.done) {
        return
    }
    // 进入编辑态时，把原始值拷贝到临时变量
    editValue.value = props.item.title
    showInput.value = true
    // 点击确保输入框有焦点
    await nextTick()
    inputRef.value?.focus()
}
// 添加待办事项
const addTitle = () => {
    // 判断输入框是否为空
    if (editValue.value.trim() === '') {
        return
    }
    emit('modify:item', editValue.value, props.item)
    showInput.value = false
}
// 退出编辑态，注意：这个时候会触发 blur 事件
const quitEdit = () => {
    showInput.value = false
    editValue.value = ''
    // 退出编辑态时，把临时值清空
}

</script>

<style scoped>
/* 设置列表容器 */
.todo-list {
    max-width: 400px;
    margin: 50px auto;
    font-family: sans-serif;
    background: #f5f5f5;
    padding: 20px;
    border-radius: 8px;
}

/* 每一行任务的样式 */
.todo-item {
    display: flex;
    align-items: center;
    padding: 10px 0;
}

/* 稍微调整一下复选框的大小和右边距 */
.todo-item input[type="checkbox"] {
    width: 18px;
    height: 18px;
    margin-right: 12px;
    cursor: pointer;
}

/* 任务文字样式 */
.task-text {
    font-size: 16px;
    color: #333;
}

/* 已完成的任务文字样式 */
.done {
    text-decoration: line-through;
    color: #888;
}
</style>