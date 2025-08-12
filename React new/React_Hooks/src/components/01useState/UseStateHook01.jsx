import React from 'react'
import { useState } from 'react'


const UseStateHook01 = () => {
    
    // name ="kushal"
    const[name,setName] = useState("kushal")

    function changeName(){
        setName("Chaturvedi")
    }


  return (
    <div>
        <h2>My Name is {name}</h2>
        <button onClick={changeName}>change</button>

    </div>
  )
}

export default UseStateHook01