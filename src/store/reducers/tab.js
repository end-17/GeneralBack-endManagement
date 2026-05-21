import {createSlice} from '@reduxjs/toolkit'

// 创建tab切片
const tabSlice =  createSlice({
  name:'tab',
  // 初始值
  initialState:{
    isCollapse:false
  },
  // 修改状态(state初始值,还有一个修改它的方法)
  reducers:{
    collapseMenu:(state) => {
      state.isCollapse = !state.isCollapse
    }
  }
})

//把自动生成的 “修改状态的动作方法” 暴露出去，调用它并 dispatch(collapseMenu()) 后，就会执行对应的 reducer 函数修改状态。
export const { collapseMenu } = tabSlice.actions;
export default tabSlice.reducer