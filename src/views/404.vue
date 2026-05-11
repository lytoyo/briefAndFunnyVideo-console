<template>
  <div class="error-page">
    <el-card shadow="hover" class="error-card">
      <div class="error-content">
        <h1 class="error-code">404</h1>
        <h2 class="error-message">页面不存在</h2>
        <p class="error-description">您访问的页面不存在或已被删除</p>
        <el-button type="primary" @click="goHome">返回首页</el-button>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  methods: {
    goHome() {
      this.$router.push('/')
    }
  }
}
</script>

<style scoped>
.error-page {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.error-card {
  width: 500px;
  text-align: center;
  padding: 40px;
}

.error-code {
  font-size: 120px;
  font-weight: bold;
  color: #409eff;
  margin: 0;
}

.error-message {
  font-size: 24px;
  color: #303133;
  margin: 20px 0;
}

.error-description {
  font-size: 16px;
  color: #909399;
  margin-bottom: 30px;
}
</style>