<template>
  <div class="dashboard">
    <el-card shadow="hover">
      <template slot="header">
        <div class="card-header">
          <span>系统概览</span>
        </div>
      </template>
      <div class="stats-container">
        <el-row :gutter="20">
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon user-icon">
                <i class="el-icon-user"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.userTotal || 0 }}</div>
                <div class="stat-label">用户总数</div>
              </div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon blog-icon">
                <i class="el-icon-document"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.blogTotal || 0 }}</div>
                <div class="stat-label">帖子总数</div>
              </div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon comment-icon">
                <i class="el-icon-chat-line-square"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.commentTotal || 0 }}</div>
                <div class="stat-label">评论总数</div>
              </div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon online-icon">
                <i class="el-icon-video-camera"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.onlineUser || 0 }}</div>
                <div class="stat-label">在线用户</div>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" style="margin-top: 20px;">
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon pending-icon">
                <i class="el-icon-time"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.pendingUser || 0 }}</div>
                <div class="stat-label">待审核用户</div>
              </div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon pending-icon">
                <i class="el-icon-document-copy"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.pendingBlog || 0 }}</div>
                <div class="stat-label">待审核帖子</div>
              </div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon blocked-icon">
                <i class="el-icon-close"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.blockedComment || 0 }}</div>
                <div class="stat-label">已屏蔽评论</div>
              </div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon today-icon">
                <i class="el-icon-date"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.todayUser || 0 }}</div>
                <div class="stat-label">今日新增用户</div>
              </div>
            </div>
          </el-col>
        </el-row>
        <el-row :gutter="20" style="margin-top: 20px;">
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon today-icon">
                <i class="el-icon-document-add"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.todayBlog || 0 }}</div>
                <div class="stat-label">今日新增帖子</div>
              </div>
            </div>
          </el-col>
          <el-col :span="6">
            <div class="stat-card">
              <div class="stat-icon today-icon">
                <i class="el-icon-chat-line-round"></i>
              </div>
              <div class="stat-info">
                <div class="stat-number">{{ overview.todayComment || 0 }}</div>
                <div class="stat-label">今日新增评论</div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script>
import { getSystemOverview } from '../api/system'
export default {
  name: 'Dashboard',
  data() {
    return {
      overview: {
        userTotal: 0,
        blogTotal: 0,
        commentTotal: 0,
        onlineUser: 0,
        pendingUser: 0,
        pendingBlog: 0,
        blockedComment: 0,
        todayUser: 0,
        todayBlog: 0,
        todayComment: 0
      }
    }
  },
  mounted() {
    this.getSystemOverview()
  },
  methods: {
    getSystemOverview() {
      getSystemOverview().then(res => {
        if(res.code === 200){
          this.overview = { ...this.overview, ...res.data }
        }
      })
    }
  }
}
</script>

<style scoped>
.dashboard {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stats-container {
  margin-bottom: 20px;
}

.stat-card {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-right: 20px;
}

.user-icon {
  background-color: #409eff;
  color: #fff;
}

.role-icon {
  background-color: #67c23a;
  color: #fff;
}

.permission-icon {
  background-color: #e6a23c;
  color: #fff;
}

.blog-icon {
  background-color: #67c23a;
  color: #fff;
}

.comment-icon {
  background-color: #e6a23c;
  color: #fff;
}

.online-icon {
  background-color: #f56c6c;
  color: #fff;
}

.pending-icon {
  background-color: #e6a23c;
  color: #fff;
}

.blocked-icon {
  background-color: #909399;
  color: #fff;
}

.today-icon {
  background-color: #67c23a;
  color: #fff;
}

.stat-info {
  flex: 1;
}

.stat-number {
  font-size: 24px;
  font-weight: bold;
  color: #303133;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 5px;
}

.chart-container {
  margin-top: 20px;
}

.chart-card {
  height: 300px;
}

.chart-placeholder {
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.placeholder-text {
  color: #909399;
  font-size: 16px;
}
</style>