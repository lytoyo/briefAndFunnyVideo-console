<template>
  <div class="blog-management">
    <el-card shadow="hover">
      <template slot="header">
        <div class="card-header">
          <span>帖子管理</span>
        </div>
      </template>
      <div class="search-container">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="关键字">
            <el-input v-model="searchForm.keyword" placeholder="请输入标题或内容关键字"></el-input>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="searchForm.status" placeholder="请选择状态">
              <el-option label="全部" :value="0"></el-option>
              <el-option label="已发布" :value="1"></el-option>
              <el-option label="待审核" :value="2"></el-option>
              <el-option label="审核不通过" :value="3"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="searchForm.fileType" placeholder="请选择类型">
              <el-option label="全部" value=""></el-option>
              <el-option label="文字" value="text"></el-option>
              <el-option label="图片" value="image"></el-option>
              <el-option label="视频" value="video"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="search">查询</el-button>
            <el-button @click="resetForm">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="blogList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="userId" label="用户ID" width="100"></el-table-column>
        <el-table-column label="内容" min-width="300">
          <template slot-scope="scope">
            <div class="content-preview">{{ scope.row.content }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="fileType" label="类型" width="100">
          <template slot-scope="scope">
            <el-tag :type="getFileTypeTag(scope.row.fileType)">
              {{ getFileTypeText(scope.row.fileType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template slot-scope="scope">
            <el-tag :type="getStatusTag(scope.row.status)">
              {{ getStatusText(scope.row.status) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="viewCount" label="浏览" width="80"></el-table-column>
        <el-table-column prop="likeCount" label="点赞" width="80"></el-table-column>
        <el-table-column prop="commentCount" label="评论" width="80"></el-table-column>
        <el-table-column prop="collectCount" label="收藏" width="80"></el-table-column>
        <el-table-column prop="publishTime" label="发布时间" width="180">
          <template slot-scope="scope">
            {{ dateFormat(scope.row.publishTime) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200" fixed="right">
          <template slot-scope="scope">
            <el-button type="primary" size="small" @click="handleViewDetail(scope.row)">
              查看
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
    
    <!-- 帖子详情对话框 -->
    <el-dialog
      title="帖子详情"
      :visible.sync="detailDialogVisible"
      width="800px"
      top="5vh"
    >
      <div v-if="currentBlog" class="blog-detail">
        <div class="detail-header">
          <div class="user-info">
            <img :src="currentBlog.userAvatar || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'" alt="头像" class="avatar">
            <div class="user-meta">
              <div class="user-name">{{ currentBlog.userName }}</div>
              <div class="publish-time">{{ dateFormat(currentBlog.publishTime) }}</div>
            </div>
          </div>
        </div>
        <div class="detail-content">
          {{ currentBlog.content }}
        </div>
        <div v-if="currentBlog.fileType && currentBlog.fileName" class="detail-file">
          <div v-if="currentBlog.fileType === 'image'" class="image-gallery">
            <el-image 
              v-for="(imgUrl, index) in getImageUrls(currentBlog.url)" 
              :key="index"
              :src="imgUrl" 
              class="file-preview"
              :preview-src-list="getImageUrls(currentBlog.url)"
              :initial-index="index"
            ></el-image>
          </div>
          <video v-else-if="currentBlog.fileType === 'video'" :src="currentBlog.url" controls class="file-preview"></video>
        </div>
        <div class="detail-stats">
          <span class="stat-item"><i class="el-icon-view"></i> {{ currentBlog.viewCount }} 浏览</span>
          <span class="stat-item"><i class="el-icon-thumb"></i> {{ currentBlog.likeCount }} 点赞</span>
          <span class="stat-item"><i class="el-icon-chat-line-square"></i> {{ currentBlog.commentCount }} 评论</span>
          <span class="stat-item"><i class="el-icon-star-on"></i> {{ currentBlog.collectCount }} 收藏</span>
        </div>
        
        <div class="detail-status">
          <el-form :model="statusForm">
            <el-form-item label="状态" prop="status">
              <el-radio v-model="selectedStatus" :label="1">已发布</el-radio>
              <el-radio v-model="selectedStatus" :label="2">待审核</el-radio>
              <el-radio v-model="selectedStatus" :label="3">审核不通过</el-radio>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="detailDialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleUpdateStatus">确认</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { listBlog, getBlogDetail, updateBlogStatus } from '../api/blog'
export default {
  data() {
    return {
      searchForm: {
        keyword: '',
        status: 0,
        fileType: ''
      },
      blogList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      pageFlag:true,
      detailDialogVisible: false,
      currentBlog: null,
      selectedStatus: null,
      statusForm: {}
    }
  },
  mounted() {
    this.handleSearch()
  },
  methods: {
    getImageUrls(urlString) {
      if (!urlString) return []
      return urlString.split(',').map(url => url.trim()).filter(url => url)
    },
    dateFormat(dateString) {
      const date = new Date(dateString)
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hours = String(date.getHours()).padStart(2, '0')
      const minutes = String(date.getMinutes()).padStart(2, '0')
      const seconds = String(date.getSeconds()).padStart(2, '0')
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
    },
    search(){
      this.currentPage = 1
      this.handleSearch()
    },
    handleSearch() {
      
      listBlog({
        current:Number(this.currentPage),
        size:Number(this.pageSize),
        keyword:this.searchForm.keyword,
        status:Number(this.searchForm.status),
        fileType:this.searchForm.fileType
      }).then(res => {
        this.blogList = res.data.blogList || []
        this.total = res.data.total || 0
      })
    },
    resetForm() {
      this.searchForm = {
        keyword: '',
        status: 0,
        fileType: ''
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
    handleViewDetail(row) {
      getBlogDetail(row.id).then(res => {
        console.log(res)
        this.currentBlog = res.data || {}
        this.selectedStatus = res.data?.status || null
      })
      this.detailDialogVisible = true
    },
    handleUpdateStatus() {
      if (!this.currentBlog || this.selectedStatus === null) {
        this.$message.warning('请先选择状态')
        return
      }
      
      updateBlogStatus({
        id: this.currentBlog.id,
        status: this.selectedStatus
      }).then(res => {
        if (res.code === 200) {
          this.$message.success('状态更新成功')
          // 刷新博客列表
          this.handleSearch()
          this.detailDialogVisible = false
        }
      }).catch(error => {
        console.error('状态更新失败', error)
        this.$message.error('状态更新失败')
      })
    },
    handleApprove(id) {
      this.$confirm('确定要审核通过该帖子吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'success'
      }).then(() => {
        // 审核通过逻辑
        console.log('审核通过帖子', id)
        this.$message.success('审核通过成功')
      }).catch(() => {
        this.$message.info('已取消审核')
      })
    },
    handleDelete(id) {
      this.$confirm('确定要删除该帖子吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 删除逻辑
        console.log('删除帖子', id)
        this.$message.success('删除成功')
      }).catch(() => {
        this.$message.info('已取消删除')
      })
    },
    getFileTypeTag(type) {
      switch (type) {
        case 'image': return 'primary'
        case 'video': return 'danger'
        default: return 'info'
      }
    },
    getFileTypeText(type) {
      switch (type) {
        case 'image': return '图片'
        case 'video': return '视频'
        default: return '文字'
      }
    },
    getStatusTag(status) {
      switch (status) {
        case 0: return 'warning'
        case 1: return 'success'
        case 2: return 'danger'
        default: return 'info'
      }
    },
    getStatusText(status) {
      switch (status) {
        case 0: return '全部'
        case 1: return '已发布'
        case 2: return '待审核'
        case 3: return '审核不通过'
        default: return '未知'
      }
    }
  }
}
</script>

<style scoped>
.blog-management {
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

.content-preview {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.blog-detail {
  padding: 20px;
}

.detail-header {
  margin-bottom: 20px;
}

.user-info {
  display: flex;
  align-items: center;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  margin-right: 16px;
}

.user-meta {
  flex: 1;
}

.user-name {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 4px;
}

.publish-time {
  font-size: 12px;
  color: #909399;
}

.detail-content {
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 20px;
  white-space: pre-wrap;
}

.detail-file {
  margin-bottom: 20px;
}

.image-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 10px;
  max-height: 600px;
  overflow-y: auto;
}

.file-preview {
  max-width: 100%;
  max-height: 400px;
  border-radius: 4px;
  cursor: pointer;
  transition: transform 0.2s;
}

.file-preview:hover {
  transform: scale(1.02);
}

.detail-stats {
  border-top: 1px solid #ebeef5;
  padding-top: 16px;
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
}

.detail-status {
  border-top: 1px solid #ebeef5;
  padding-top: 16px;
  margin-bottom: 20px;
}

.detail-status .el-form-item {
  margin-bottom: 0;
}

.stat-item {
  display: flex;
  align-items: center;
  color: #606266;
}

.stat-item i {
  margin-right: 4px;
}
</style>