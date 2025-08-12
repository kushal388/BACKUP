import React from 'react'
import Home from './Home'
import About from './About'
import Dashboard from './Dashboard'
import { Link, NavLink, Outlet } from 'react-router-dom'
import './NavBar.css'

const NavBar = () => {
  return (
    <>
   <ul>
        <li>    
            <Link to="/">  Home </Link>  
        </li>
        <li> 
          {/* we can use navlink it has inbuilt class */}
            <NavLink to="/about" className={({isActive}) =>isActive ? "active-link" : " "}> 
                 About 
            </NavLink>
        </li>
        <li> 
            <Link to="/dashboard"> Dashboard </Link>
        </li>
   </ul>
 
    </>
  )
}

export default NavBar