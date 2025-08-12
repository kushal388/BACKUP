
import About from "./components/About"
import Dashboard from "./components/Dashboard"
import Home from "./components/Home"
import ParamComp from "./components/ParamComp"
import Navigation from "./components/Home"
import  {createBrowserRouter, RouterProvider,} from "react-router-dom"
import NavBar from "./components/NavBar"
import Course from "./components/Course"
import Mocktest from "./components/Mocktest"
import Reports from "./components/Reports"
import NotFound from "./components/NotFound"

/* one way 
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
        <Route  path='' element={<Home/>}/>
        <Route  path='/about' element={<About/>}/>
    </Route>
  
  }
*/


// 2nd way
const router = createBrowserRouter(
  [
        { 
          path: '/',
          element:
              <div>
                <NavBar />
                <Home/>
              </div> 
        },
        { 
          path : "/about", 
          element : 
              <div>
                <NavBar />
                <About/>
              </div> 
        },
        { 
          path:"/dashboard" , 
          element:
              <div>
                <NavBar />
                <Dashboard/>
              </div> ,
          children : [
                  {
                    path:'courses',
                    element : <Course />
                  },
                  {
                     path:'mocktest',
                    element : <Mocktest/>
                  },
                   {
                     path:'reports',
                    element : <Reports />
                  }

          ]
        },
        {
          path:"/student/:id",
          element : 
          <div>
            <NavBar />
            <ParamComp />
          </div>

        },
        {
          path:"*",
          element: <NotFound />

        }
  ]
)



function App() {

  return (
    <>
      <h3>Navigation by createBrowserRouter</h3>
      <p>use RouterProvider must while using with createBrowserRouter</p>
  
      <RouterProvider router={router}/>   
        
    </>


    /* 
    <>
      <h2>Navigation by BrowserRouter</h2>
      <Navigation />
    </>
    */
  )
}

export default App
