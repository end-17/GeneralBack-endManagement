import './index.css';
import { useDispatch } from 'react-redux';
import { collapseMenu }from '../../store/reducers/tab'
import React from 'react'
import { Button, Layout, Avatar ,Dropdown} from 'antd';
import { useNavigate } from 'react-router-dom'
// 导入按钮图标组件
import {MenuFoldOutlined} from '@ant-design/icons'
import userImg from '../../assets/images/user.png'
const { Header } = Layout;


// 接收从main.js传过来的collapsed
const CommonHeader = ({collapsed}) => {
  const navigate = useNavigate()
  // 登出操作。需要清除token
  const logout = () => {
    // 清除token
    localStorage.removeItem('token')
    navigate('/login')
  }
  const items = [
    {
      key: '1',
      label: (
        <span target="_blank" rel="noopener noreferrer">
          个人中心
        </span>
      ),
    },
    {
      key: '2',
      label: (
        <span onClick = {() => {logout()}} target="_blank" rel="noopener noreferrer" >
          退出
        </span>
      )
    }
  ];
  // 创建dispatch
  const dispatch = useDispatch()
  // 点击展开收起按钮
  const setCollapsed = () => {
    // dispatch这个action,然后可以触发里面的方法修改状态
    dispatch(collapseMenu())
  }

  return (
    <Header className = "header-container">
      <Button
        type="text"
        icon = {<MenuFoldOutlined></MenuFoldOutlined>}
        style={{
          fontSize: '16px',
          width: 64,
          height: 32,
          backgroundColor:'#fff'
        }}
        onClick = {() => {setCollapsed()}}
      />
      <Dropdown menu = {{items}}>
        {/* 头像组件 */}
        <Avatar size = {36} src = {userImg}></Avatar>
      </Dropdown>
    </Header>
  )
}

export default CommonHeader