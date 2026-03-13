import React from 'react'
import Navbar from "../components/Navbar"
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
function Layout() {
  return (
    <div>
     <Navbar></Navbar>
     <Outlet></Outlet>
      <Footer/>
    </div>
  )
}

export default Layout
