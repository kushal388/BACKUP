import React from 'react'
import {BrowserRouter,Routes, Route, Link} from "react-router-dom"


const Home = () => {
    return (<>
            <h3>Welcome to Home</h3>
    </>)
}

const About = () => {
    return (<>
            <h3>Welcome to about page</h3>
    </>)
}

const Contact = () => {
    return (<>
            <h3>Welcome to cotact page</h3>
    </>)
}



const Navigation = () => {
  return (
    <>
                <div>Navigation</div>
            

                <BrowserRouter>

                <nav>
                    <ul >
                        <li> <Link to="/home" >Home</Link></li>
                        <li> <Link to="/about">About</Link></li>
                        <li> <Link to="/contact">Contact</Link></li>
                    </ul>


                </nav> 
       
                
                <Routes>
                    <Route path='/home' element={<Home />}/>
                    <Route path='/about' element={<About />} />
                    <Route path='/contact' element={<Contact/>} />
                </Routes>
                
                
                </BrowserRouter>
               
    </>
  )
}

export default Navigation


/*
    BroswerRouter
    Routers
    Router

    */