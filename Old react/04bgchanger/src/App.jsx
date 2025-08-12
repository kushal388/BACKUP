import { useState } from 'react'


function App() {
  const [color, setColor] = useState("olive")

  return (
   <div className="w-full h-screen duration-200"
    style ={{backgroundColor : color }}>

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          
          <div className="fixed flex flex-wrap justify-centre shadow-lg bg-white gap-3 px-3 py-2 rounded-2xl">
              <button onClick={()=> setColor("red")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}} > RED</button>
              <button onClick= {() => setColor("yellow")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{ backgroundColor:"yellow"}}>Yellow</button>
              <button onClick= {() => setColor("orange")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "orange"}} > ORANGE</button>
              <button onClick= {() => setColor("purple")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor: "purple"}} > PURPLE</button>


          </div>
         </div>

       

       



   </div>
  )
}

export default App
