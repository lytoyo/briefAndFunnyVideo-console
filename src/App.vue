<template>
  <div class="app-container">
    <el-container class="main-container">
      <!-- 侧边栏 -->
      <el-aside width="200px" class="sidebar">
        <div class="logo">
          <h1>后台管理系统</h1>
        </div>
        <el-menu :default-active="activeMenu" class="el-menu-vertical-demo" router @select="handleSelect">
          <el-menu-item index="/dashboard">
            <i class="el-icon-s-home"></i>
            <span>首页</span>
          </el-menu-item>
          <el-submenu index="1">
            <template slot="title">
              <i class="el-icon-user"></i>
              <span>用户管理</span>
            </template>
            <el-menu-item index="/user">用户列表</el-menu-item>
          </el-submenu>
          <el-submenu index="2">
            <template slot="title">
              <i class="el-icon-document"></i>
              <span>内容管理</span>
            </template>
            <el-menu-item index="/blog">帖子管理</el-menu-item>
            <el-menu-item index="/comment">评论管理</el-menu-item>
          </el-submenu>
        </el-menu>
      </el-aside>

      <!-- 主内容区 -->
      <el-container>
        <!-- 顶部导航栏 -->
        <el-header height="60px" class="header">
          <div class="header-left">
            <el-button type="text" @click="toggleSidebar" class="menu-button">
              <i class="el-icon-menu"></i>
            </el-button>
            <span class="page-title">{{ pageTitle }}</span>
          </div>
          <div class="header-right">
            <el-dropdown @command="handleDropdownCommand">
              <span class="user-info">
                <i class="el-icon-user"></i>
                <span>管理员</span>
                <i class="el-icon-arrow-down"></i>
              </span>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout">退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </el-header>

        <!-- 内容区域 -->
        <el-main class="content">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeMenu: '/dashboard',
      pageTitle: '首页',
      sidebarCollapsed: false
    }
  },
  watch: {
    $route(to) {
      this.activeMenu = to.path
      this.pageTitle = to.meta.title || '首页'
    }
  },
  methods: {
    handleSelect(key, keyPath) {
      console.log(key, keyPath)
    },
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    },
    handleDropdownCommand(command) {
      if (command === 'logout') {
        // 清除登录状态
        localStorage.removeItem('isLoggedIn')
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        // 跳转到登录页面
        this.$router.push('/login')
        // 显示退出成功提示
        this.$message.success('退出登录成功')
      } else if (command === 'profile') {
        // 个人中心逻辑（暂时留空）
        this.$message.info('个人中心功能开发中')
      }
    }
  }
}
</script>

<style scoped>
.app-container {
  height: 100vh;
  overflow: hidden;
}

.main-container {
  height: 100%;
}

.sidebar {
  background-color: #1890ff;
  color: #fff;
  box-shadow: 2px 0 6px rgba(0, 21, 41, 0.35);
}

.logo {
  height: 60px;
  line-height: 60px;
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  background-color: #1577e5;
}

.logo h1 {
  margin: 0;
  font-size: 18px;
  font-weight: normal;
  color: #fff;
}

.el-menu-vertical-demo {
  border-right: none;
  background-color: #1890ff;
}

.el-menu-item {
  color: rgba(4, 4, 4, 0.9);
  height: 48px;
  line-height: 48px;
  margin: 0 10px;
  border-radius: 4px;
  margin-bottom: 5px;
}

.el-menu-item:hover,
.el-menu-item.is-active {
  color: #696666;
  background-color: rgba(255, 255, 255, 0.2);
}

.el-submenu {
  margin: 0 10px;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 5px;
}

.el-submenu__title {
  color: rgba(148, 142, 142, 0.9);
  height: 48px;
  line-height: 48px;
  background-color: transparent;
}

.el-submenu__title:hover {
  color: #706868;
  background-color: rgba(255, 255, 255, 0.2);
}

.el-submenu .el-menu {
  background-color: rgba(89, 85, 85, 0.1);
  border-radius: 0 0 4px 4px;
}

.el-submenu .el-menu-item {
  margin: 0 10px;
  border-radius: 4px;
}

.el-submenu .el-menu-item:hover,
.el-submenu .el-menu-item.is-active {
  color: #999292;
  background-color: rgba(255, 255, 255, 0.3);
}

.header {
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
}

.header-left {
  display: flex;
  align-items: center;
}

.menu-button {
  font-size: 18px;
  margin-right: 20px;
}

.page-title {
  font-size: 16px;
  font-weight: bold;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  cursor: pointer;
  display: flex;
  align-items: center;
}

.user-info i {
  margin-right: 5px;
}

.content {
  padding: 20px;
  background-color: #f0f2f5;
  overflow-y: auto;
}
</style>