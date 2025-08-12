import React, { useEffect, useState } from 'react'

const DelayBtn = () => {
  const [count,setCount]=useState(0)

  const handleDecrement=()=>{
    setCount((prev)=>prev-2)
  }
 
  const handleIncrement=()=>{
    setTimeout(()=>{
      setCount((prev)=>prev+1)
    },500)
  }
  return (
    <div>
    <button className='border-1 bg-amber-600 p-2 m-2' onClick={handleIncrement} >increment</button>
    <h1> counter:{count}</h1>
    <button className='border-1 bg-amber-600 p-2 m-2'  onClick={handleDecrement} >decrement</button>
    </div>
  )
}

export default DelayBtn
