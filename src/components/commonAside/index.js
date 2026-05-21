import React from "react";
import MenuConfig from '../../config/index'
// 将 @ant-design/icons 库中的所有图标组件都导入，并打包成一个名为 Icon 的对象。
import * as Icon from '@ant-design/icons';
import {  Layout, Menu } from 'antd';
import { useNavigate } from "react-router-dom";

const { Sider } = Layout;

// 动态获取icon(图标),因为icon的格式是组件,但是从后端获取来的不是,所以需要处理成组件
// React.createElement()创建react组件
// Icon[name] 把字符串转换为组件,name是默认情况下为字符串的图标名字
const iconToElement = (name) => React.createElement(Icon[name])

// 类型定义：key:菜单唯一的标识；label：当前页面显示的名称
// 处理“从后端拿回来的”菜单数据进行处理成我们想要的格式，去遍历
const item = MenuConfig.map((icon) => {
  // 没有子菜单
  const child = {
    // 唯一的标识,指定数据渲染在哪里
    key:icon.path,
    // 图标
    icon:iconToElement(icon.icon),
    label:icon.label
  }
  // 有子菜单,去判断children属性是否存在
  if(icon.children){
    child.children = icon.children.map((subItem) => {
      return{
        key:subItem.path,
        label:subItem.label
      }
    })
  }
  return child
})

const CommonAside = ({collapsed}) => {
  const navigate = useNavigate()
  // 绑定跳转事件,navigate可用于跳转,e.key是当前页面的路由
  const selectMenu = (e) => {
    navigate(e.key)
  }
  return(
    <Sider trigger={null} collapsed = {collapsed} >
        <h3 className = "app-name" >{collapsed ? '后台' : '通用后台管理系统'}</h3>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={item}
          // 高度填充整个页面
          style= {{
            height:'100%'
          }}
          onClick={selectMenu}
        />
      </Sider>
  )
}

export default CommonAside