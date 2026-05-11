<template>
  <div class="comment-management">
    <el-card shadow="hover">
      <template slot="header">
        <div class="card-header">
          <span>评论管理</span>
        </div>
      </template>
      <div class="search-container">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="帖子ID">
            <el-input v-model="searchForm.postId" type="number" placeholder="请输入帖子ID"></el-input>
          </el-form-item>
          <el-form-item label="评论者ID">
            <el-input v-model="searchForm.commentUserId" type="number" placeholder="请输入评论者ID"></el-input>
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="searchForm.type" placeholder="请选择类型">
              <el-option label="全部" :value="0"></el-option>
              <el-option label="父评论" :value="1"></el-option>
              <el-option label="子评论" :value="2"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="resetForm">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      <el-table :data="commentList" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80"></el-table-column>
        <el-table-column prop="postId" label="帖子ID" width="100"></el-table-column>
        <el-table-column prop="commentUserId" label="评论者ID" width="120"></el-table-column>
        <el-table-column prop="parentId" label="父评论ID" width="120">
          <template slot-scope="scope">
            <span v-if="scope.row.parentId === 0">无（父评论）</span>
            <span v-else>{{ scope.row.parentId }}</span>
          </template>
        </el-table-column>
        <el-table-column label="评论内容" min-width="300">
          <template slot-scope="scope">
            <div class="comment-content">{{ scope.row.comment }}</div>
          </template>
        </el-table-column>
        <el-table-column prop="fileType" label="类型" width="100">
          <template slot-scope="scope">
            <el-tag :type="getFileTypeTag(scope.row.fileType)">
              {{ getFileTypeText(scope.row.fileType) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="likedCount" label="点赞" width="80"></el-table-column>
        <el-table-column prop="publicTime" label="发布时间" width="180">
          <template slot-scope="scope">
            {{ formatDate(scope.row.publicTime) }}
          </template>
        </el-table-column>
        <el-table-column label="是否屏蔽" width="100">
          <template slot-scope="scope">
            <el-tag :type="scope.row.deleteFlag === 1 ? 'danger' : 'success'">
              {{ scope.row.deleteFlag === 1 ? '已屏蔽' : '未屏蔽' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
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
    
    <!-- 评论详情对话框 -->
    <el-dialog
      title="评论详情"
      :visible.sync="detailDialogVisible"
      width="600px"
      top="5vh"
    >
      <div v-if="currentComment" class="comment-detail">
        <div class="detail-header">
          <div class="user-info">
            <img :src="currentComment.userVo.avatar || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'" alt="头像" class="avatar">
            <div class="user-meta">
              <div class="user-name">{{ currentComment.userVo.userName }}</div>
              <div class="publish-time">{{ formatDate(currentComment.publicTime) }}</div>
            </div>
          </div>
          
        </div>
        <div class="detail-content">
          {{ currentComment.comment }}
        </div>
        <div v-if="currentComment.fileType && currentComment.fileName" class="detail-file">
          <div v-if="currentComment.fileType === 'image'" class="image-gallery">
            <el-image 
              v-for="(imgUrl, index) in getImageUrls(currentComment.fileName)" 
              :key="index"
              :src="imgUrl" 
              class="file-preview"
              :preview-src-list="getImageUrls(currentComment.fileName)"
              :initial-index="index"
            ></el-image>
          </div>
          <video v-else-if="currentComment.fileType === 'video'" :src="currentComment.fileName" controls class="file-preview"></video>
        </div>
        <div class="detail-stats">
          <span class="stat-item"><i class="el-icon-thumb"></i> {{ currentComment.likedCount }} 点赞</span>
        </div>
        <div v-if="currentComment.childComments && currentComment.childComments.length > 0" class="child-comments">
          <h4>回复：</h4>
          <div v-for="child in currentComment.childComments" :key="child.id" class="child-comment">
            <div class="child-header">
              <span class="child-name">{{ child.userName }}</span>
              <span class="child-time">{{ formatDate(child.publicTime) }}</span>
            </div>
            <div class="child-content">{{ child.comment }}</div>
          </div>
        </div>
        <div class="detail-status">
          <el-form :model="statusForm">
            <el-form-item label="状态" prop="status">
              <el-radio v-model="selectedStatus" :label="0">发布</el-radio>
              <el-radio v-model="selectedStatus" :label="1">屏蔽</el-radio>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button @click="detailDialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="handleUpdateStatus">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { listComment, getCommentDetail, updateCommentStatus } from '../api/comment'
import { dateFormat } from '../utils/utils'
export default {
  data() {
    return {
      searchForm: {
        postId: null,
        commentUserId: null,
        type: 0
      },
      commentList: [],
      currentPage: 1,
      pageSize: 10,
      total: 0,
      detailDialogVisible: false,
      currentComment: null,
      selectedStatus: null,
      statusForm: {}
    }
  },
  mounted() {
    // 初始化时获取评论列表
    this.handleSearch()
  },
  methods: {
    handleSearch() {
      // 搜索逻辑
      listComment({
        current: this.currentPage,
        size: this.pageSize,
        postId: Number(this.searchForm.postId === null ? 0 : this.searchForm.postId),
        commentUserId: Number(this.searchForm.commentUserId === null ? 0 : this.searchForm.commentUserId),
        type: this.searchForm.type
      }).then(res => {
        if(res.code === 200){
          this.commentList = res.data.commentList || []
          this.total = res.data.total || 0
          console.log(this.commentList)
        }
      })
    },
    resetForm() {
      this.searchForm = {
        postId: '',
        commentUserId: '',
        type: 0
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
      getCommentDetail(row.id).then(res => {
        if(res.code === 200){
          this.currentComment = res.data
          // deleteFlag: 0-未删除(发布), 1-已删除(屏蔽)
          this.selectedStatus = res.data?.deleteFlag || 0
        }
      })
      this.detailDialogVisible = true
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
    getImageUrls(urlString) {
      if (!urlString) return []
      return urlString.split(',').map(url => url.trim()).filter(url => url)
    },
    formatDate(dateString) {
      return dateFormat(dateString)
    },
    handleUpdateStatus() {
      if (!this.currentComment || this.selectedStatus === null) {
        this.$message.warning('请先选择状态')
        return
      }
      
      updateCommentStatus({
        id: this.currentComment.id,
        status: this.selectedStatus
      }).then(res => {
        if (res.code === 200) {
          this.$message.success('状态更新成功')
          this.handleSearch()
          this.detailDialogVisible = false
        }
      }).catch(error => {
        console.error('状态更新失败', error)
        this.$message.error('状态更新失败')
      })
    }
  }
}
</script>

<style scoped>
.comment-management {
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

.comment-content {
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

.comment-detail {
  padding: 20px;
}

.detail-header {
  margin-bottom: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 12px;
}

.user-meta {
  flex: 1;
}

.user-name {
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 2px;
}

.publish-time {
  font-size: 12px;
  color: #909399;
}

.parent-info {
  margin-left: 52px;
  font-size: 12px;
  color: #606266;
  background-color: #f9f9f9;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
}

.parent-label {
  color: #909399;
}

.parent-name {
  font-weight: bold;
  color: #409eff;
}

.detail-content {
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
  white-space: pre-wrap;
}

.detail-file {
  margin-bottom: 16px;
}

.file-preview {
  max-width: 100%;
  max-height: 300px;
  border-radius: 4px;
}

.detail-stats {
  border-top: 1px solid #ebeef5;
  padding-top: 12px;
  margin-bottom: 16px;
}

.stat-item {
  display: flex;
  align-items: center;
  color: #606266;
}

.stat-item i {
  margin-right: 4px;
}

.child-comments {
  border-top: 1px solid #ebeef5;
  padding-top: 16px;
}

.child-comments h4 {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: bold;
}

.child-comment {
  margin-bottom: 12px;
  padding-left: 20px;
  border-left: 2px solid #ebeef5;
}

.child-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.child-name {
  font-size: 13px;
  font-weight: bold;
}

.child-time {
  font-size: 12px;
  color: #909399;
}

.child-content {
  font-size: 13px;
  line-height: 1.4;
}

.detail-status {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #ebeef5;
}

.detail-status .el-form-item {
  margin-bottom: 0;
}

.image-gallery {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.image-gallery .file-preview {
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 4px;
}
</style>