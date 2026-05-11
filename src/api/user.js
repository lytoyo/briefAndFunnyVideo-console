import request from './axios'

export function getUserList(params) {
  return request({
    url: 'user/list',
    method: 'get',
    params
  })
}

export function updateUser(data) {
  return request({
    url: `user/update`,
    method: 'post',
    data
  })
}
