import React from 'react'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import { Outlet } from 'react-router-dom'


// this outlet which are already given
//this use as a base , the things which are stagnet 
//where we give Outlet we can change 


const Layout = () => {
  return (
    <>
        <Header/>
        <Outlet />
        <Footer/>

      
    </>
  )
}

export default Layout
