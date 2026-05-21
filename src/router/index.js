import { createBrowserRouter,Navigate} from 'react-router-dom'
import Main from '../pages/main'
import Home from '../pages/home'
import User from '../pages/user'
import Mall from '../pages/mall'
import PageOne from '../pages/others/pageOne'
import PageTwo from '../pages/others/pageTwo'
import Login from '../pages/login/index'

const routes = [
  {
    path:'/',
    element:<Main />,
    children:[
      // 重定向
      {
        path:'/',
        element:<Navigate to = "home" replace></Navigate>
      },
      {
        path:'home',
        element:<Home />
      },
      {
        path:'user',
        element:<User />
      },
      {
        path:'mall',
        element:<Mall />
      },
      {
        path:'others',
        children:[
          {
            path:'pageOne',
            element:<PageOne />
          },
          {
            path:'pageTwo',
            element:<PageTwo />
          }
        ]
      }
    ]
  },
  {
    path:'/login',
    element:<Login></Login>
  }
]

export default createBrowserRouter(routes)