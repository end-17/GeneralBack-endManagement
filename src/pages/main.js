import React from 'react';
import {  Layout, theme } from 'antd';
import CommonAside from '../components/commonAside';
import CommonHeader  from '../components/commonHeader';
import { useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import {RouterAuth} from '../router/routerAuth'


const {  Content } = Layout;

const Main = () => {

  // const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  // 获取展开收起的状态,state.tab.isCollapse获取store里面的tab里面的isCollapse初始值
  const collapsed = useSelector((state) => state.tab.isCollapse)

  return (
    <RouterAuth>
      <Layout className = "main-container">
        {/* 通过props方法传递给 CommonAside组件*/}
        <CommonAside collapsed = {collapsed}></CommonAside>
        {/* 在没有token的情况下不能访问内部home等路由，react没有像vue那样子的路由守卫，只能使用高阶组件，用高阶组件包裹整个layout，在访问所有页面之前做逻辑判断 */}
        <Layout>
          <CommonHeader collapsed = {collapsed}></CommonHeader>
          <Content
            style={{
              margin: '24px 16px',
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet></Outlet>
          </Content>
        </Layout>
      </Layout>
    </RouterAuth>
  );
}

export default Main