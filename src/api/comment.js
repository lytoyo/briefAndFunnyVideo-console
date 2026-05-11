import request from './axios'

export function listComment(params) {
  return request({
    url: `blog/comment/list`,
    method: 'get',
    params
  })
}

export function getCommentDetail(id) {
  return request({
    url: `blog/comment/detail/${id}`,
    method: 'get'
  })
}



export function updateCommentStatus(data) {
  return request({
    url: `blog/comment/update/status`,
    method: 'post',
    data
  })
}