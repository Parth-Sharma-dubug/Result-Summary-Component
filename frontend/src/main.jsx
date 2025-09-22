import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import {createBrowserRouter,RouterProvider} from 'react-router-dom'
import A from './components/A.jsx'
import D from './components/D.jsx'
import { ResultProvider } from './Context/Result.jsx'

const router=createBrowserRouter([
  {
    path:'/',
    element:<A/>,
    errorElement: <D/>,
  },{
    path: "/Result",
    element: <App />,
    errorElement: <D/>,
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <ResultProvider>
    <RouterProvider router={router}/>
  </ResultProvider>
  </React.StrictMode>
)
