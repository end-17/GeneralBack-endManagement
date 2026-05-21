import React,{useEffect,useState} from 'react'
import * as Icon from '@ant-design/icons';
import { Row, Col, Card,Table} from 'antd'
import {getData} from '../../api/index'
import './home.css'
import Echarts from '../../components/Echarts'

// 定义列的数据
const columns = [
  {
    title: '课程',
    dataIndex: 'name'
  },
  {
    title: '今日购买',
    dataIndex: 'todayBuy'
  },
  {
    title: '本月购买',
    dataIndex: 'monthBuy'
  },
  {
    title: '总购买',
    dataIndex: 'totalBuy'
  }
]
// 订单统计的数据
const countData = [
  {
    "name": "今日支付订单",
    "value": 1234,
    "icon": "CheckCircleOutlined",
    "color": "#2ec7c9"
  },
  {
    "name": "今日收藏订单",
    "value": 3421,
    "icon": "ClockCircleOutlined",
    "color": "#ffb980"
  },
  {
    "name": "今日未支付订单",
    "value": 1234,
    "icon": "CloseCircleOutlined",
    "color": "#5ab1ef"
  },
  {
    "name": "本月支付订单",
    "value": 1234,
    "icon": "CheckCircleOutlined",
    "color": "#2ec7c9"
  },
  {
    "name": "本月收藏订单",
    "value": 3421,
    "icon": "ClockCircleOutlined",
    "color": "#ffb980"
  },
  {
    "name": "本月未支付订单",
    "value": 1234,
    "icon": "CloseCircleOutlined",
    "color": "#5ab1ef"
  }
]

const iconToElement = (name) => React.createElement(Icon[name])

const Home = () => {

  const userImg = require("../../assets/images/user.png")

  // 创建Echarts的响应数据
  const [echartsData,setEchartsData] = useState({})


  // 调用接口
  useEffect(() => {
    getData().then((data) => {
      console.log(data,'res')
      // mock数据放在fata.data里，通过解构赋值给tableData，如果直接使用data.data,它是局部变量，生命周期只在回调执行时存在。当组件重新渲染时，这个变量就不存在了。
      const {tableData ,orderData,userData,videoData} = data.data
      setTableData(tableData)
      // 对于Echarts数据的组装
      const order = orderData
      // x轴的数据
      const  xData = order.date
      // series
      // Object.keys传入一个对象，把对象的key值转换为数组结构
      const keyArray = Object.keys(order.data[0])
      // 每个品牌一条线
      const series = []
      keyArray.forEach((key) => {
        series.push({
          name:key,
          // 获取改品牌所有的数据
          data:order.data.map(item => item[key]),
          // 折线图类型
          type:'line'
        })
      })
      setEchartsData({
      order:{
        xData,
        series  // 各品牌数据系列
      },
      // 条形图
      user:{
        xData:userData.map(item => item.date),
        series:[
          {
          name:'新增用户',
          data:userData.map(item => item.new),
          type:'bar'
          },
          {
          name:'活跃用户',
          data:userData.map(item => item.active),
          type:'bar'
          }
        ],
      },
      // 饼状图
      video:{
        series:[
          {
            name:'视频分布',
            data:videoData,
            type:'pie'
          }
        ]
      }
      })
    })
  },[])

  // 定义table数据，用useState使数据持久化会把数据存储在React的内部状态管理中，即使组件重新渲染，数据也不会丢失。其次就是触发重新渲染
  const [tableData,setTableData] = useState([])

  return(
    // Row是一整行,行有24栅栏,Col是一整行里面可以分成的小块
    // 布局的整体思路-分为左右两行,左行分为上下,上面是卡片Card,分为上下,然后上半部分又再分为左右,左边是图像,右边是文字
    <Row className='home'>
      <Col span = {8}>
        <Card hoverable>
          <div className='user'>
            <img src={userImg} alt="用户头像" />
            <div className='userinfo'>
              <p className='name'>Admin</p>
              <p className='access'>超级管理员</p>
            </div>
          </div> 
          <div className="card-divider"></div>
          <div className='login-info'>
            <p>上次登录时间:<span>2026-5-15</span></p>
            <p>上次登录地点:<span>广东</span></p>
          </div>
        </Card>
        {/* 表格展示 */}
        <Card className='nth-card'>
          {/* rowKey是每一行的标识，columns是列数据，dataSource是行数据，pagination是分页符 */}
          <Table  
            rowKey="name" columns = {columns} dataSource={tableData} pagination = {false}>
          </Table>
        </Card>
      </Col>
      <Col span = {16}>
        <div className='num'> 
           {
            // 用遍历map的方法展示出卡片数据，关键点在于遍历的时候的key和item
             countData.map((item,index) => {
               return (
                <Card key = {index} >
                  <div className='icon-box' style = {{backgroundColor:item.color}}>
                    {/* 将字符串的图标名称转换为组件 */}
                    {iconToElement(item.icon)}
                  </div>
                  <div className='detail'>
                    <p className='num'>￥{item.value}</p>
                    <p className='txt'>{item.name}</p>
                  </div>
                </Card>
               )
             })
           }
        </div>
        {echartsData.order && <Echarts chartData = {echartsData.order} style = {{height:'280px'}}>
        </Echarts>}
        <Row>
          <Col span={12}>
              {echartsData.user && (
              <Echarts 
                  chartData={echartsData.user} 
                  style={{height:'240px', width:'100%'}}
              />
              )}
          </Col>
          <Col span={12}>
              {echartsData.video && (
              <Echarts 
                  chartData={echartsData.video}
                  isAxisCharts={false} 
                  style={{height:'240px', width:'100%'}}
              />
              )}
          </Col>
        </Row>
      </Col>
     </Row>
  )
}

export default Home