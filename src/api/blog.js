import request from './axios'
export function listBlog(params) {
  return request({
    url: `blog/list`,
    method: 'get',
    params
  })
}

export function getBlogDetail(id) {
  return request({
    url: `blog/detail/${id}`,
    method: 'get'
  })
}

export function updateBlogStatus(data) {
  return request({
    url: `blog/update`,
    method: 'post',
    data
  })
}