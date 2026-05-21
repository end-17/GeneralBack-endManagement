// 自定义变量名，直接接收了 axios.js 默认导出的 request 函数，所以http就是request，间接调用了instance这个实例
import http from './axios'

// 给页面拿数据的方法 getData
export const getData = () => {
  // 发送请求,request就是axios封装的请求方法
  return http({
    // 后端接口
    url: '/home/getData',
    method: 'get'
  })
}

export const getUser = (params) => {
  // 发送请求,request就是axios封装的请求方法
  return http({
    // 后端接口
    url: '/user/getUser',
    method: 'get',
    params
  })
}

export const addUser = (data) => {
  // 发送请求,request就是axios封装的请求方法
  return http({
    // 后端接口
    url: '/user/addUser',
    method: 'post',
    data
  })
}

export const editUser = (data) => {
  // 发送请求,request就是axios封装的请求方法
  return http({
    // 后端接口
    url: '/user/editUser',
    method: 'post',
    data
  })
}

export const delUser = (data) => {
  // 发送请求,request就是axios封装的请求方法
  return http({
    // 后端接口
    url: '/user/delUser',
    method: 'post',
    // post请求接收的参数通过data传入
    data
  })
}

export const getMenu = (data) => {
  // 发送请求,request就是axios封装的请求方法
  return http({
    // 后端接口
    url: '/permission/getMenu',
    method: 'post',
    // post请求接收的参数通过data传入
    data
  })
}