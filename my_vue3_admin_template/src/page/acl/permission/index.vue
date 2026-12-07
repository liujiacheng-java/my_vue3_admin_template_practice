<template>
  <div class="acl-permission">
    <div class="acl-permission__toolbar">
      <h1>菜单管理</h1>
      <el-button type="primary" @click="handleAddTop">添加菜单</el-button>
    </div>

    <el-tree
      :data="menuTree"
      :props="{ label: 'title', children: 'children' }"
      node-key="id"
      default-expand-all
    >
      <!-- 自定义节点内容：标题 + 类型标签 + 行内操作 -->
      <template #default="{ data }">
        <span class="tree-node">
          <span class="tree-node__title">{{ data.title }}</span>
          <el-tag
            :type="data.type === 1 ? 'primary' : 'warning'"
            size="small"
            effect="plain"
          >
            {{ data.type === 1 ? '菜单' : '按钮' }}
          </el-tag>
          <span class="tree-node__actions">
            <el-button
              v-if="data.type === 1"
              link
              type="primary"
              size="small"
              @click.stop="handleAddChild(data)"
            >
              添加子菜单
            </el-button>
            <el-button
              link
              type="primary"
              size="small"
              @click.stop="handleEdit(data)"
            >
              编辑
            </el-button>
            <el-button
              link
              type="danger"
              size="small"
              @click.stop="handleDelete(data)"
            >
              删除
            </el-button>
          </span>
        </span>
      </template>
    </el-tree>
    <!-- 弹窗 -->
    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="30%">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="菜单名称" prop="title">
          <el-input v-model="form.title" placeholder="请输入菜单名称" />
        </el-form-item>
        <el-form-item label="路由名称" prop="name">
          <el-input v-model="form.name" placeholder="请输入路由名称" />
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-radio-group v-model="form.type">
            <el-radio :value="1">菜单</el-radio>
            <el-radio :value="2">按钮</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item v-if="form.type === 1" label="路由地址" prop="path">
          <el-input v-model="form.path" placeholder="请输入路由地址" />
        </el-form-item>
        <el-form-item v-if="form.type === 1" label="组件路径" prop="component">
          <el-input v-model="form.component" placeholder="请输入组件路径" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="warning" @click="dialogVisible = false"
          >取消</el-button
        >
        <el-button type="primary" :loading="submitting" @click="handleSubmit"
          >确定</el-button
        >
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { getMenuTree, saveMenu, updateMenu, deleteMenu } from '@/api/acl'
import type { MenuItem, MenuForm } from '@/api/acl/type'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'

const formRef = ref<FormInstance>()
const submitting = ref(false)
const form = reactive<MenuForm>({
  id: undefined,
  pid: 0,
  name: '',
  path: '',
  component: '',
  title: '',
  level: 1,
  type: 1
})
// 重置表单
const resetForm = () => {
  Object.assign(form, {
    id: undefined,
    pid: 0,
    level: 1,
    type: 1,
    title: '',
    name: '',
    path: '',
    component: ''
  })
  formRef.value?.clearValidate()
}

const rules: FormRules<MenuForm> = {
  title: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
  name: [{ required: true, message: '请输入路由名称', trigger: 'blur' }],
  type: [{ required: true, message: '请选择菜单类型', trigger: 'change' }]
}

const menuTree = ref<MenuItem[]>([])
const dialogVisible = ref(false)
// 显示「添加菜单 / 添加子菜单 / 编辑菜单」
const dialogTitle = ref('添加菜单')
const loadTree = async () => {
  const res = await getMenuTree()
  menuTree.value = res
}
const handleSubmit = async () => {
  if (submitting.value || !formRef.value) return
  submitting.value = true
  try {
    // 1. 校验
    try {
      await formRef.value.validate()
    } catch {
      return
    }
    // 2. payload
    const payload: MenuForm = { ...form, level: form.pid === 0 ? 1 : 2 }
    if (payload.type === 2) {
      payload.path = ''
      payload.component = ''
    }
    // 3. 分流
    if (payload.id) {
      await updateMenu(payload)
    } else {
      await saveMenu(payload)
    }
    // 4. 收尾
    ElMessage.success(payload.id ? '修改成功' : '添加成功')
    dialogVisible.value = false
    await loadTree()
  } finally {
    submitting.value = false
  }
}    
// 添加顶级菜单
const handleAddTop = () => {
  resetForm()
  dialogTitle.value = '添加菜单'
  dialogVisible.value = true
}
// 行内：给某个节点挂子菜单
const handleAddChild = (row: MenuItem) => {
  resetForm()
  form.pid = row.id // 关键：父节点 id
  form.level = 2 // 0 → 1，其余 → 2
  dialogTitle.value = `添加「${row.title}」的子菜单`
  dialogVisible.value = true
}
// 行内：删除
const handleDelete = async (row: MenuItem) => {
  try {
    await ElMessageBox.confirm(
      `确定删除「${row.title}」吗？其下的子菜单会一并删除。`,
      '提示',
      { type: 'warning', confirmButtonText: '确定', cancelButtonText: '取消' }
    )
  } catch {
    return   // 点取消/关闭 → reject → 什么都不做
  }

  await deleteMenu(row.id)
  ElMessage.success('删除成功')
  await loadTree()
}
// 行内：编辑
const handleEdit = (row: MenuItem) => {
  resetForm()
  //把展示的菜单信息赋值给表单，从而在弹框中显示
  Object.assign(form, {
    id: row.id,
    pid: row.pid,
    level: row.level,
    type: row.type,
    title: row.title,
    name: row.name,
    path: row.path,
    component: row.component ?? ''
  })
  dialogTitle.value = '编辑菜单'
  dialogVisible.value = true
}
onMounted(async () => {
  await loadTree()
})
</script>

<style lang="scss" scoped>
.acl-permission {
  padding: 20px;
}

.tree-node {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  &__title {
    font-size: 14px;
  }
}
</style>
