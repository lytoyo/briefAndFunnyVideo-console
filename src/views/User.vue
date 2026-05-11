<template>
  <div class="user-management">
    <el-card shadow="hover">
      <template slot="header">
        <div class="card-header">
          <span>用户管理</span>
        </div>
      </template>
      <div class="search-container">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="用户名">
            <el-input v-model="searchForm.userName" placeholder="请输入用户名"></el-input>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="searchForm.status" placeholder="请选择状态">
              <el-option label="全部" :value="3"></el-option>
              <el-option label="启用" :value="1"></el-option>
              <el-option label="禁用" :value="0"></el-option>
              <el-option label="待审核" :value="2"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="conditionHandleSearch">查询</el-button>
            <el-button @click="resetForm">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="userList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="userName" label="用户名"></el-table-column>
        <el-table-column prop="email" label="邮箱"></el-table-column>
        <el-table-column prop="category" label="角色" width="120">
          <template slot-scope="scope">
            {{ scope.row.category === 0 ? '超级管理员' : scope.row.category === 1 ? '管理员' : '普通用户' }}
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status === 1 ? 'success' : 'danger'">
              {{ scope.row.status === 0 ? '禁用' : scope.row.status === 1 ?'启用' : '待审核' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="登录时间" width="180">
          <template slot-scope="scope">
            {{ formatDate(scope.row.logingTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template slot-scope="scope">
            <el-button type="primary" size="small" @click="handleEditUser(scope.row)">
              编辑
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="pagination-container">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="currentPage"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
        ></el-pagination>
      </div>
    </el-card>
    
    <!-- 添加/编辑用户对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="500px"
    >
      <el-form :model="userForm" :rules="rules" ref="userForm">
        <el-form-item label="用户名" prop="userName">
          <el-input v-model="userForm.userName" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="userForm.email" placeholder="请输入邮箱"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password" v-if="!userForm.id">
          <el-input v-model="userForm.password" type="password" placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item label="角色" prop="category">
          <el-select v-model="userForm.category" placeholder="请选择角色">
            <el-option v-for="role in roles" :key="role.id" :label="role.name" :value="role.id"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-radio v-model="userForm.status" :label="0">禁用</el-radio>
          <el-radio v-model="userForm.status" :label="1">启用</el-radio>
          <el-radio v-model="userForm.status" :label="2">待审核</el-radio>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { dateFormat } from '../utils/utils'
import { getUserList ,updateUser} from '../api/user'
export default {
  data() {
    return {
      searchForm: {
        userName: '',
        status: 3,
        category: 3
      },
      userList: [
        
      ],
      roles: [
        { id: 0, name: '超级管理员' },
        { id: 1, name: '管理员' },
        { id: 2, name: '普通用户' },
      ],
      currentPage: 1,
      pageSize: 10,
      total: 3,
      dialogVisible: false,
      dialogTitle: '添加用户',
      userForm: {
        id: '',
        userName: '',
        email: '',
        password: '',
        category: 1,
        status: 1
      },
      rules: {
        userName: [
          { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ],
        category: [
          { required: true, message: '请选择角色', trigger: 'change' }
        ]
      }
    }
  },
  mounted() {
    // 初始化时获取用户列表
    this.handleSearch()
  },
  
  methods: {
    conditionHandleSearch(){
      this.currentPage = 1
      this.handleSearch()
    },
    formatDate(dateString) {
    return dateFormat(dateString)
  },
    handleSearch() {
      getUserList({   
        current: this.currentPage,
        size: this.pageSize,
        userName: this.searchForm.userName,
        status: Number(this.searchForm.status),
        category: Number(this.searchForm.category)
      }).then(res => {
        if(res.code === 200){
          this.userList = res.data.result
          this.total = res.data.total || 0
        }
      })
    },
    resetForm() {
     this.searchForm = {
        userName: '',
        status: 3,
        category: 3
      }
      this.currentPage = 1
      this.handleSearch()
    },
    handleSizeChange(size) {
      this.pageSize = size
      this.handleSearch()
    },
    handleCurrentChange(current) {
      this.currentPage = current
      this.handleSearch()
    },
    
    handleEditUser(row) {
      this.dialogTitle = '编辑用户'
      this.userForm = { ...row }
      this.dialogVisible = true
    },

    handleSubmit() {
      this.$refs.userForm.validate((valid) => {
        if (valid) {
          // 提交逻辑
          console.log('提交用户', this.userForm)
          const userData = {
            id: this.userForm.id,
            userName: this.userForm.userName,
            email: this.userForm.email,
            category: Number(this.userForm.category),
            status: Number(this.userForm.status)
          }
          updateUser(userData).then(res => {
            if(res.code === 200){
              this.dialogVisible = false
              this.$message.success('操作成功')
              this.handleSearch()
            }
          })
        } else {
          return false
        }
      })
    }
  }
}
</script>

<style scoped>
.user-management {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-container {
  margin-bottom: 20px;
}

.search-form {
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 4px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>