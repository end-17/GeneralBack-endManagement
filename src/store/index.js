import { configureStore } from '@reduxjs/toolkit';
import TabReducer from './reducers/tab'

export default configureStore({
  reducer: {
    // 告诉 store 使用这个 slice reducer 函数来处理该 state 的所有更新。
    tab:TabReducer
  },
});