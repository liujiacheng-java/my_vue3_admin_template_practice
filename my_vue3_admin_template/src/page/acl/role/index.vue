<template>
  <div class="acl-role">
    <el-button type="primary" @click="handleAddTop">添加角色</el-button>

    <el-table :data="list" v-loading="loading" border>
      <el-table-column prop="roleName" label="角色名称" />
      <el-table-column prop="remark" label="备注" />
      <el-table-column prop="createTime" label="创建时间" />
      <el-table-column label="操作" width="220">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handleEdit(scope.row)"
            >编辑</el-button
          >
          <el-button type="danger" size="small" @click="handleDelete(scope.row)"
            >删除</el-button
          >
          <el-button
            type="warning"
            size="small"
            @click="handleAssign(scope.row)"
            >分配权限</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-model:current-page="page"
      v-model:page-size="limit"
      :page-sizes="[5, 10, 20]"
      :total="total"
      @current-change="loadList"
      @size-change="handleSizeChange"
      layout="total, sizes, prev, pager, next, jumper"
    />

    <el-dialog :title="dialogTitle" v-model="dialogVisible" width="50%">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-form-item label="角色名称" prop="roleName">
          <el-input v-model="form.roleName" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" placeholder="请输入备注" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="submitForm" :loading="submitting"
          >确定</el-button
        >
        <el-button @click="dialogVisible = false">取消</el-button>
      </template>
    </el-dialog>
    <!-- 分配权限弹窗 -->
    <el-dialog
      v-model="permVisible"
      :title="`分配权限 - ${permRoleName}`"
      width="40%"
      destroy-on-close
      @opened="fillChecked"
    >
      <el-tree
        ref="treeRef"
        :data="permTree"
        :props="{ label: 'title', children: 'children' }"
        node-key="id"
        show-checkbox
        default-expand-all
      />
      <template #footer>
        <el-button @click="permVisible = false">取消</el-button>
        <el-button type="primary" :loading="permSubmitting" @click="submitPerm"
          >确定</el-button
        >
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import {
  getRoleList,
  saveRole,
  updateRole,
  deleteRole,
  getMenuByRole,
  assignMenus
} from '@/api/acl'
import type { RoleItem, RoleForm, MenuItem } from '@/api/acl/type'
import { ElMessage, ElMessageBox, ElTree } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'

const permVisible = ref(false)
const permRoleId = ref(0)
const permRoleName = ref('')
const permTree = ref<MenuItem[]>([])
const permSubmitting = ref(false)
const treeRef = ref<InstanceType<typeof ElTree>>()

// 打开弹窗：取该角色的树
const handleAssign = async (row: RoleItem) => {
  permRoleId.value = row.id
  permRoleName.value = row.roleName
  permTree.value = await getMenuByRole(row.id)
  permVisible.value = true
}

// 只挑「叶子节点里 select 为 true 的 id」
const collectSelectedLeafIds = (nodes: MenuItem[], out: number[] = []) => {
  nodes.forEach((node) => {
    if (node.children?.length) {
      collectSelectedLeafIds(node.children, out)
    } else if (node.select) {
      out.push(node.id)
    }
  })
  return out
}

// 弹窗动画结束后回显（此时树才真正挂载）
const fillChecked = () => {
  treeRef.value?.setCheckedKeys(collectSelectedLeafIds(permTree.value))
}

const submitPerm = async () => {
  if (!treeRef.value) return
  permSubmitting.value = true
  try {
    const menuIds = [
      ...(treeRef.value.getCheckedKeys(false) as number[]),
      ...(treeRef.value.getHalfCheckedKeys() as number[])
    ]
    await assignMenus(permRoleId.value, menuIds)
    ElMessage.success('权限分配成功')
    permVisible.value = false
  } finally {
    permSubmitting.value = false
  }
}

const dialogVisible = ref(false)
const submitting = ref(false)
const dialogTitle = ref('')
const list = ref<RoleItem[]>([])
const loading = ref(false)
const page = ref(1)
const limit = ref(5)
const total = ref(0)
const formRef = ref<FormInstance>()

const form = ref<RoleForm>({
  id: undefined,
  roleName: '',
  remark: ''
})

const rules: FormRules = {
  roleName: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  remark: [{ required: true, message: '请输入备注', trigger: 'blur' }]
}

onMounted(async () => {
  await loadList()
})
// 加载角色列表
const loadList = async () => {
  loading.value = true
  try {
    const res = await getRoleList(page.value, limit.value)
    // 分页数据
    list.value = res.records
    total.value = res.total
  } finally {
    loading.value = false
  }
}
// 重置表单
const resetForm = () => {
  form.value = { id: undefined, roleName: '', remark: '' }
  formRef.value?.clearValidate()
}
// 添加角色
const handleAddTop = async () => {
  resetForm()
  dialogTitle.value = '添加角色'
  dialogVisible.value = true
}
// 删除角色
const handleDelete = async (row: RoleItem) => {
  // console.log(row)
  ElMessageBox.confirm('确认删除吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  })
    .then(async () => {
      try {
        await deleteRole(row.id)
        ElMessage.success('删除成功')
        await loadList()
      } catch {
        return
      }
    })
    .catch(() => {
      ElMessage.info('已取消删除')
    })
}
// 编辑角色
const handleEdit = (row: RoleItem) => {
  dialogVisible.value = false
  form.value = { id: row.id, roleName: row.roleName, remark: row.remark }
  dialogTitle.value = '编辑角色'
  dialogVisible.value = true
}
// 分页大小改变
const handleSizeChange = () => {
  page.value = 1
  loadList()
}
// 提交表单
const submitForm = async () => {
  try {
    //表单校验
    try {
      await formRef.value?.validate()
    } catch {
      return
    }
    submitting.value = true
    // 提交表单
    if (form.value.id) {
      await updateRole(form.value)
      ElMessage.success('编辑成功')
    } else {
      await saveRole(form.value)
      ElMessage.success('添加成功')
      page.value = Math.ceil((total.value + 1) / limit.value) // total 此时还是旧值，+1 才对
    }
    dialogVisible.value = false
    await loadList()
  } catch {
    return
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.acl-role {
  padding: 20px;
}
</style>
