import React,{useEffect, useRef} from 'react'
import * as echarts from 'echarts'

const axisOption = {
  // 图例文字颜色
  textStyle: {
    color: "#333",
  },
  // 提示框
  tooltip: {
    trigger: "axis",
  },
  xAxis: {
    type: "category", // 类目轴
    data: [],
    axisLine: {
      lineStyle: {
        color: "#17b3a3",
      },
    },
    axisLabel: {
      interval: 0,
      color: "#333",
    },
  },
  yAxis: [
    {
      type: "value",
      axisLine: {
        lineStyle: {
          color: "#17b3a3",
        },
      },
    },
  ],
  color: ["#2ec7c9", "#b6a2de", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3"],
  // 存放具体的数据和图表类型
  series: [],
}

const normalOption = {
  tooltip: {
    trigger: "item",
  },
  color: [
    "#0f78f4",
    "#dd536b",
    "#9462e5",
    "#a6a6a6",
    "#e1bb22",
    "#39c362",
    "#3ed1cf",
  ],
  series: [],
}

// chartsData数据源，isAxisCharts判断是否为折线图
const Echarts = ({style,chartData,isAxisCharts = true}) => {
  // 使用uesRef动态获取dom节点，后续可以通过ref.current获取当前dom实例
  const echartsRef = useRef()
  // 用useRef而不用useState，是因为不想在拿dom节点的时候就触发重新渲染
  let echartsObj = useRef(null)
  useEffect(() => {
    let options
    // 为什么用.current？ref 是容器，永远不变；.current 是容器里的值，会更新；JS 不允许直接修改 const 变量，所以必须用 .current
    // 基于准备好的dom，初始化echarts实例
    echartsObj.current = echarts.init(echartsRef.current)
    // 设置option，也就是初始数据
    if(isAxisCharts){
      axisOption.xAxis.data =  chartData.xData
      // 图表数值数据源
      axisOption.series = chartData.series
      options = axisOption
    }else{
      normalOption.series = chartData.series
      options = normalOption
    }
    echartsObj.current.setOption(options)
  },[chartData,isAxisCharts])
  return(
    // 为 ECharts 准备一个定义了高宽的 DOM 容器
    <div style = {style} ref = {echartsRef}></div>
  )
}

export default Echarts