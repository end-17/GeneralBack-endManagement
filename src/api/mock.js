import Mock from 'mockjs'
import homeApi from './mockServeData/home'
import userApi from './mockServeData/user'
import permission from './mockServeData/permission'
// 拦截接口
Mock.mock(/api\/home\/getData/,homeApi.getStatisticalData)
Mock.mock(/api\/user\/getUser/,userApi.getUserList)
Mock.mock(/api\/user\/addUser/,'post',userApi.createUser)
Mock.mock(/api\/user\/editUser/,'post',userApi.updateUser)
Mock.mock(/api\/user\/delUser/,'post',userApi.deleteUser)
Mock.mock(/api\/permission\/getMenu/,'post',permission.getMenu)