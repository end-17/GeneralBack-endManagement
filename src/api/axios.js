// src/api/axios.js
import axios from 'axios'

// 基地址,自动给所有接口前面加上 /api
const baseUrl = '/api'

// 2. 创建 axios 实例
const instance = axios.create({
  baseURL: baseUrl,
  headers: {} // 这里可以放全局请求头
})

// 3. 请求拦截器（发请求前执行）
instance.interceptors.request.use(
  function (config) {
    // 在这里可以做：添加token、设置请求头等
    return config
  },
  function (error) {
    // 请求错误处理
    return Promise.reject(error)
  }
)

// 4. 响应拦截器（拿到数据后执行）
instance.interceptors.response.use(
  function (response) {
    // 2xx 状态码都会触发这里，处理响应数据
    return response.data
  },
  function (error) {
    // 非2xx状态码触发这里，处理错误
    return Promise.reject(error)
  }
)

// 5. 封装通用请求方法
const request = (options) => {
  // 合并配置：可以在这里扩展 headers、params 等
  const config = {
    ...options
  }
  return instance(config)
}

export default request