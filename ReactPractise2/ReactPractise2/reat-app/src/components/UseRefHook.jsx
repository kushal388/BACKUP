import React, { useEffect, useRef, useState } from 'react'

const UseRefHook = () => {
  const [value,setValue]=useState(0)
  const count=useRef(0)

  useEffect(()=>{
    count.current=count.current+1
  })

  // ---------
  const inputElem=useRef()

  const handleClick=()=>{
    console.log(inputElem.current);
    inputElem.current.style.background="red"
  }
  
  return (
    <>
      <div className='p-4'>
        <h1 className='font-bold text-2xl'>WHAT IS USEREF HOOK?</h1>
        <div className='text-xl text-blue-600'>
          <p>UseRef hook in React that allows us to create mutable variables which will not re-render the component</p>
          <p>UseRef hook is used for accessing and interacting the DOM elements</p>
        </div>

        {/* part-1 */}

        <div className='p-4'>
          <h1 className='text-xl font-bold'>Example 1:</h1>
          <button onClick={()=>setValue(prev=>prev-1)} className='border-1 px-2 rounded bg-red-400'>Decrement</button>
          <h1 className='font-bold text-xl p-2'>{value}</h1>
          <button onClick={()=>setValue((prev)=>prev+1)} className='border-1 px-2 rounded bg-green-400'>Increment</button>
          <h1 className='text-xl'>Render Count: <strong> {count.current}</strong></h1>
        </div>
      </div>

      {/* Part-2 */}

      <div>
        <h1>Example 2:Accessing DOM elements</h1>
        <div className='p-2'>
          <input type="text" ref={inputElem} className='border-1 rounded'/>
        <button onClick={handleClick} className='border-1 m-2 px-1 rounded bg-blue-500'>Click Here</button>
        </div>
      </div>
    </>
  )
}

export default UseRefHook
