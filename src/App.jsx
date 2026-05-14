import About from './Pages/About'
import Contact from './Pages/Contact'
import Store from './Pages/Store'
import Layout from './Pages/Layout'
import Home from './Pages/Home'

import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NotFound from './Pages/NotFound'
import ProductCard from './Components/ProductCard'
import ProductDetails from './Pages/ProductDetails'
import SignUp from './Pages/SignUp'
import Login from './Pages/Login'
import Cart from './Pages/Cart'
import Wishlist from './Pages/Wishlist'



function App() {

    const routers = createBrowserRouter([
      {
        path:"/",
        element:<Layout/>,
        children: [
          {
            path:"/",
            element:<Home/>
          },
          {
            path:"/About",
            element:<About/>
          },
          {
            path:"/Store/:slug?",
            element:<Store/>
          },
          {
            path:"/Contact",
            element:<Contact/>
          },
          {
            path:"*",
            element:<NotFound/>
          },
          {
            path:"/overview/:id",
            element:<ProductDetails/>
          },
          // {
          //   path:"/signup",
          //   element:<SignUp/>
          // },
          // {
          //   path:"/login",
          //   element:<Login/>
          // },
          {
            path:"/cart",
            element:<Cart/>
          },
          {
            path:"/wishlist",
            element:<Wishlist/>
          }

        ]
      }
    ])

  return (
    <RouterProvider router={routers}/>
  )
}

export default App