import './App.css';
import router from './router'
// router提供的组件，将内容部分进行包裹
import { RouterProvider } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import store from './store/index'
import {Provider} from 'react-redux'


function App() {
  return (
    // 引用antd，需要用ConfigProvider组件包裹整个div
    <Provider store = {store}>
      <ConfigProvider>
        <div className="App">
          {/* Main的出口配置在入口文件 */}
          <RouterProvider router = {router}></RouterProvider>
        </div>
      </ConfigProvider>
    </Provider>
  );
}

export default App;
