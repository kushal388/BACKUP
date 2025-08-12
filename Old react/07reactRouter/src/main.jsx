import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider , createBrowserRouter, createRoutesFromElements, Route} from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import User from './components/User/User.jsx'
import Github,{gitHubInfoLoader} from './components/Github/Github.jsx'


// one way
// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout/>,
//     children:[
//       {
//         path:'',
//         element: <Home />
//       },
//       {
//         path : 'about',
//         element: <About/>
//       },
//       {
//         path : 'Contact',
//         element: <Contact/>
//       }
//     ]
//   }
// ])


// two way
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route  path='/' element={<Layout/>}>
        <Route  path='' element={<Home/>}/>
        <Route  path='/about' element={<About/>}/>
        <Route  path='/contact' element={<Contact/>}/>
        <Route  path='/user/:userid' element={<User/>}/>
        <Route  loader={gitHubInfoLoader} path='/github' element={<Github/>}/>

        {/* dynamic routing 
      <Route path='user/' element = {<User/>}>
        <Route path=':userid' element = {<User/>} />
      </Route>  */}
        
        
        {/*
        
        loader :
        uses to helps in Api calls in React-routing
        when we just hover over the component where loader is present it will began to fetch the api's before the useEffect
        and store it in cache

        */}



    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
