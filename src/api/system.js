import request from './axios'

// 获取系统概览统计
export function getSystemOverview() {
  return request({
    url: `system/overview`,
    method: 'get'
  })
}

// 获取用户统计
export function getUserStatistics() {
  return request({
    url: `system/statistics/user`,
    method: 'get'
  })
}

// 获取帖子统计
export function getBlogStatistics() {
  return request({
    url: `system/statistics/blog`,
    method: 'get'
  })
}

// 获取评论统计
export function getCommentStatistics() {
  return request({
    url: `system/statistics/comment`,
    method: 'get'
  })
}