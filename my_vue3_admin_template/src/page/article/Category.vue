<template>
  <div class="category-container">
    <p>文章分类列表</p>
    <!-- 搜索区 -->
    <div class="search-container">
      <el-input v-model="searchText" placeholder="请输入分类名称" clearable />
      <el-button type="primary" @click="handleSearch">搜索</el-button>
    </div>
    <el-button v-permission="['admin']" type="primary" @click="handleAddClick"
      >添加分类</el-button
    >
  </div>
  <el-table :data="pageList" border style="width: 100%" v-loading="loading">
    <template #empty>
      <el-empty description="暂无分类数据" />
    </template>
    <el-table-column type="index" label="序号" width="100"></el-table-column>
    <el-table-column prop="cate_name" label="分类名称"></el-table-column>
    <el-table-column prop="cate_alias" label="分类别名"></el-table-column>
    <el-table-column fixed="right" label="操作" min-width="120">
      <template #default="{ row }">
        <el-button
          v-permission="['admin']"
          type="primary"
          size="small"
          @click="handleEditClick(row.id)"
          >Edit</el-button
        >
        <el-popconfirm
          :title="`你确定要删除${row.cate_name}?`"
          width="260px"
          @confirm="handleDeleteClick(row.id)"
        >
          <template #reference>
            <el-button
              v-permission="['admin']"
              type="danger"
              size="small"
              icon="Delete"
            >
              删除
            </el-button>
          </template>
        </el-popconfirm>
      </template>
    </el-table-column>
  </el-table>
  <!-- :disabled="disabled" -->
  <el-pagination
    v-model:current-page="page"
    v-model:page-size="pageSize"
    :page-sizes="[5, 10, 20, 50]"
    size="small"
    background
    layout="total, sizes, prev, pager, next, jumper"
    :total="channelList.length"
  />
  <!-- 如果我在第二页切换了pageSize，如果当前页面没有数据，那么需要跳转到前一页 -->
  <!-- 添加/编辑分类弹窗（复用同一个） -->
  <el-dialog
    v-model="dialogFormVisible"
    :title="isEdit ? '编辑分类' : '添加分类'"
    width="500"
  >
    <el-form
      :model="form"
      :rules="rules"
      ref="formRef"
      v-loading="loadingSubmit"
    >
      <el-form-item label="分类名称" label-width="120px" prop="cate_name">
        <el-input v-model="form.cate_name" autocomplete="off" />
      </el-form-item>
      <el-form-item label="分类别名" label-width="120px" prop="cate_alias">
        <el-input v-model="form.cate_alias" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button
          type="primary"
          :loading="loadingSubmit"
          @click="submitConfirm"
        >
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch, computed, nextTick } from 'vue'
import {
  getCategoryList,
  addCategory,
  getCategoryDetail,
  updateCategory,
  deleteCategory
} from '@/api/article'

import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type { CategoryItem } from '@/api/article/type'
// 分类列表
// 只被 getCateList 改，永远是全量
const channelList = ref<CategoryItem[]>([])
const page = ref(1)
const pageSize = ref(5)

// 表单引用
const formRef = ref<FormInstance>()
// 就这么点代码
const rules = {
  cate_name: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
  cate_alias: [{ required: true, message: '请输入分类别名', trigger: 'blur' }]
}
// 搜索文本
const searchText = ref('')
watch(searchText, () => {
  page.value = 1
})
// 搜索事件
const filteredList = computed(() => {
  const keyword = searchText.value.trim()
  if (!keyword) return channelList.value
  return channelList.value.filter(
    (item) =>
      item.cate_name.includes(keyword) || item.cate_alias.includes(keyword)
  )
})

const pageList = computed(() =>
  filteredList.value.slice(
    (page.value - 1) * pageSize.value,
    page.value * pageSize.value
  )
)

// 搜索按钮只剩一行
const handleSearch = () => {
  page.value = 1
}
// // 分页大小改变事件
// const handleSizeChange = (val: number) => {
//   if (pageList.value.length === 0) {
//     page.value -= 1
//     return
//   }
//   pageSize.value = val
//   getCateList()
// }
// // 分页当前改变事件
// const handleCurrentChange = (val: number) => {
//   page.value = val
//   getCateList()
// }

// 添加分类弹窗（添加/编辑共用）
const dialogFormVisible = ref(false)
// 当前是否为编辑模式：true=编辑，false=添加
const isEdit = ref(false)
//收集表单数据
const form = reactive({
  id: 0,
  cate_name: '',
  cate_alias: ''
})
// 加载状态
const loading = ref(true)
// 编辑和添加分类弹框的加载状态，同时控制按钮和form的loading状态
const loadingSubmit = ref(false)

// 提交确认事件
const submitConfirm = async () => {
  // 校验表单
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) {
    return
  }
  // 编辑 -> 更新接口；添加 -> 添加接口
  if (isEdit.value) {
    loadingSubmit.value = true
    updateCategory(form)
      .then(() => {
        ElMessage.success('更新成功')
        getCateList()
        dialogFormVisible.value = false
      })
      // .catch((err) => {
      //   ElMessage.error(err.message)
      // })
      .finally(() => {
        loadingSubmit.value = false
      })
  } else {
    loadingSubmit.value = true
    addCategory(form)
      .then(() => {
        ElMessage.success('添加成功')
        getCateList()
        dialogFormVisible.value = false
      })
      .catch((err) => {
        ElMessage.error(err.message)
      })
      .finally(() => {
        loadingSubmit.value = false
      })
  }
}
// 获取分类列表
const getCateList = () => {
  // 请求前开启加载
  loading.value = true
  getCategoryList()
    .then((res) => {
      // console.log(res)
      channelList.value = res.data ?? []
      // 请求完成关闭加载
      loading.value = false
    })
    .catch((err) => {
      ElMessage.error(err.message)
      // 失败也要关闭，否则遮罩一直转
      loading.value = false
    })
}
// 添加分类点击事件
const handleAddClick = () => {
  isEdit.value = false
  // 清空表单数据
  form.id = 0
  form.cate_name = ''
  form.cate_alias = ''
  dialogFormVisible.value = true
  // 清除上一次遗留的校验提示
  nextTick(() => {
    formRef.value?.clearValidate()
  })
}
// 编辑分类
const handleEditClick = (id: number) => {
  isEdit.value = true
  dialogFormVisible.value = true
  // 加载中
  loadingSubmit.value = true
  // 获取分类详情
  getCategoryDetail(id)
    .then((res) => {
      // console.log(res)
      // 合并数据到 form 中,进行展示
      Object.assign(form, res.data ?? { id: 0, cate_name: '', cate_alias: '' })
      // 加载完成
      loadingSubmit.value = false
      // 清除上一次遗留的校验提示
      nextTick(() => {
        formRef.value?.clearValidate()
      })
    })
    .catch((err) => {
      ElMessage.error(err.message)
      // 失败时也要关掉 loading，否则遮罩一直转
      loadingSubmit.value = false
    })
}
// 删除分类弹窗（确认删除）
const visible = ref(false)
// 删除分类点击事件
const handleDeleteClick = (id: number) => {
  visible.value = false
  loadingSubmit.value = true
  deleteCategory(id)
    .then(() => {
      ElMessage.success('删除成功')
      // 删除成功后，刷新分类列表
      getCateList()
      loadingSubmit.value = false
      // //当前页面没有数据了，切换到上一页
      // if (pageList.value.length === 0) {
      //   page.value -= 1
      // }
    })
    .catch((err) => {
      ElMessage.error(err.message)
      loadingSubmit.value = false
    })
}
// 初始化时获取分类列表
onMounted(() => {
  getCateList()
})
</script>

<style lang="scss" scoped>
.category-container {
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f5f7fa;
  font-size: 16px;
  font-weight: bold;
  color: #48494c;
}
// .loading:before {
//   content: '';
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   background-color: #f5f7fa url('@/assets/images/loading.gif') no-repeat center
//     center;
// }
</style>
