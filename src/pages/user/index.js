import React,{useEffect,useState} from 'react'
import { Button,Form,Input,Table ,Popconfirm,Modal,InputNumber,Select,DatePicker} from 'antd'
import './user.css'
import {getUser,addUser,editUser,delUser} from '../../api/index'
import dayjs from 'dayjs'


const User = () => {
  
  // 点击提交的时候更新用户输入的name值
  const [listData,setListData] = useState({name:''})

  // 列表的数据
  const [tableData,setTableData] = useState([])

  //弹窗 0新增 1编辑
  const [modelType,setModelType] = useState(0)

  // 弹窗打开关闭状态
  const [isModelOpen,setIsModelOpen] = useState(false)

  // 新增/编辑按钮
const handleClick = (type, rowData) => {
  if(type === 'add'){
    setModelType(0)
    // 清空表单
    form.resetFields()
    setIsModelOpen(true)
  }else{
    setModelType(1)
    // 深拷贝数据
    const cloneData = JSON.parse(JSON.stringify(rowData))
    // 设置表单值（字段名要与Form.Item的name属性对应）
    form.setFieldsValue({
      id:cloneData.id,
      name: cloneData.name,
      age: cloneData.age,
      sex: cloneData.sex,
      birth: dayjs(cloneData.birth),
      addr: cloneData.addr
    })
    setIsModelOpen(true)  // 最后打开弹窗
  }
}

// 弹窗确定按钮
  const handleOk = () => {
    // 表单校验
    form.validateFields().then((val) => {
      val.birth = dayjs(val.birth).format('YYYY-MM-DD')
      console.log(val)
      // 如果modelType存在，代表编辑
    if(modelType){
      editUser(val).then(() => {
        handleCancel()
        getTableTata()
      })
      // else代表新增
    }else{
       addUser(val).then(() => {
        // 关闭弹窗
        handleCancel()
        // 重新调用列表数据的接口以更新数据
        getTableTata()
       })
    }
    }).catch((err) => {
        console.log(err)
    })
  }

  // 弹窗取消按钮
  const handleCancel = () => {
    setIsModelOpen(false)
    // 关闭弹窗后清空表单数据
    form.resetFields()
  }

  // form实例
  const [form] = Form.useForm()

  // 搜索完点击
  const handleFinish = (e) => {
    // console.log(e)
    setListData({
      name:e.keyword
    })
  }
  useEffect(() => {
    getTableTata()
  },[listData])
  
  // 表单删除按钮
  const handleDelete = ({id}) => {
    delUser({id}).then(() => {
      getTableTata()
    }) 
  }
  
  // 封装调用接口逻辑
  const getTableTata = () => {
    getUser(listData).then(res => {
      setTableData(res.list)
    })
  }
const colums = [
  {
    title:'姓名',
    // dataIndex拿到当前行的字段
    dataIndex:'name'
  },
  {
    title:'年龄',
    dataIndex:'age'
  },
  {
    title:'性别',
    dataIndex:'sex',
    render:(val) => {
      return val ? '女': '男'
    }
  },
  {
    title:'出生日期',
    dataIndex:'birth'
  },
  {
    title:'地址',
    dataIndex:'addr'
  },
  {
    title:'操作',
    // 点击编辑获取当前行的数据
    render: (rowData) => {
      return (
        <div className='flex-box'>
          <Button style ={{marginRight:'5px'}} onClick={() => {handleClick('edit',rowData)}}>编辑
          </Button>
          <Popconfirm 
            title = '提示'
            description = "此操作将删除该用户，是否继续"
            okText = "确认"
            cancelText = "取消"
            onConfirm={() => handleDelete(rowData)}
          >
            <Button type = 'primary' danger>删除</Button>
          </Popconfirm>
        </div>
      )
    }
  },
]

  useEffect(() => {
   // 调用后端接口
   getTableTata()
  },[])

  return (
    <div className='user'>
      <div className='flex-box space-between'>
      <Button type = 'primary' onClick = {() => {handleClick('add')}}>+新增</Button>
      <Form layout='inline' onFinish={handleFinish}>
        {/* name = 'keyword'即为输入的值 */}
        <Form.Item name = 'keyword'>
          <Input placeholder='请输入用户名'></Input>
        </Form.Item>
        <Form.Item>
          <Button htmlType = 'submit' type = 'primary'>搜索</Button>
        </Form.Item>
      </Form>
      </div>
      {/* 主要接收这三个属性 */}
      <Table columns={colums} dataSource={tableData} rowKey={'id'}></Table>
      <Modal
        open = {isModelOpen}
        title = {modelType ? '编辑用户' : '新增用户'}
        onOk = {handleOk}
        onCancel = {handleCancel}
        okText = "确定"
        cancelText = "取消"
      >
        <Form
          form = {form}
          labelCol={{
            span:6
          }}
          wrapperCol={{
            span:18
          }}
          labelAlign='left'
        >
          {
            modelType === 1 && 
            <Form.Item  name = 'id' hidden>
              {/* Input存储拷贝的表单的id值 */}
              <Input></Input>
            </Form.Item>
          }
          <Form.Item
            label = "姓名"
            name = "name"
            rules = {[
              {
                required:true,
                message:'请输入姓名'
              }
            ]}
          >
            <Input placeholder='请输入姓名'>
            </Input>
          </Form.Item>

          <Form.Item
            label = "年龄"
            name = "age"
            rules = {[
              {
                required:true,
                message:'请输入年龄'
              }
            ]}
          >
            <InputNumber placeholder='请输入年龄'/>
          </Form.Item>

          <Form.Item
            label = "性别"
            name = "sex"
            rules = {[
              {
                required:true,
                message:'请选择性别'
              }
            ]}
          >
            <Select
              placeholder = "请选择性别"
              options={[
                {value:0,label:'男'},
                {value:1,label:'女'}
              ]}
            />
          </Form.Item>

          <Form.Item
            label = "出生日期"
            name = "birth"
            rules = {[
              {
                required:true,
                message:'请选择出生日期'
              }
            ]}
          >
            <DatePicker
              placeholder = '请选择' format = "YYYY/MM/DD"
            />
          </Form.Item>


          <Form.Item
            label = "地址"
            name = "addr"
            rules = {[
              {
                required:true,
                message:'请输入地址'
              }
            ]}
          >
            <Input placeholder='请输入地址'>
            </Input>
          </Form.Item>

        </Form>
      </Modal>
    </div>
  ) 
}

export default User