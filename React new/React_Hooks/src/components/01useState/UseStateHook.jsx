import React from 'react'
import { useState } from 'react'

const UseStateHook = () => {

    const[count,setCount] = useState(0)
   return (
  <>

        count : {count}
        <br></br>
        <button onClick={()=>setCount(count+1)}>ADD</button>
        <br></br>
        <button onClick={()=>setCount(count-1)}>SUB</button>
  
  
  </>
  )
}

export default UseStateHook;


