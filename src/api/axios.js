import axios from 'axios'
import { BASE_URL } from '../config/config'
const service = axios.create({
  baseURL: BASE_URL + "console/",   
  timeout: 10000
})

service.interceptors.request.use(
  config => {
    return config
  },
  error => {
    console.log(error)
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  response => {
    console.log('Response:', response)
    const res = response.data
    console.log('Response data:', res)
    if (res.code !== 200) {
      console.error('Error code:', res.code, 'Message:', res.message || '未知错误')
      return Promise.reject(new Error(res.message || '未知错误'))
    } else {
      return res
    }
  },
  error => {
    console.log('Error:', error)
    console.log('Error config:', error.config)
    console.log('Error response:', error.response)
    return Promise.reject(error)
  }
)

export default service