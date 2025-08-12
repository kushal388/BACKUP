import React, { useMemo, useState } from 'react'

const UseMemoHook = () => {
  const [number,setNumber]=useState(0)
  const [counter,setCounter]=useState(0)

  const cube=(num)=>{
    console.log("Calculation Done!!");
    return Math.pow(num,3)
  }

  const result=useMemo(()=>cube(number),[number])
  return (
    <>
      <div className='p-4'>
      <h1 className='font-bold text-black text-2xl'>  WHAT IS USEMEMO HOOK?</h1>
      <div className='text-xl'>
        <p className='text-blue-600'>UseMemo hook is a performance optimization function that memorizes the result of a function.</p>
        <p className='text-orange-600'>The advantage is it prevents unnecessary Calculations and rendering while dealing with expensive Calculations. </p>
        <p className='text-black-600'>UseMemo accepts two parameters:</p>
        <p className='text-blue-600'>1.The First argument is a funtion the performs expensive calculation and return some result.</p>
        <p className='text-blue-600'>2.The Second argument is a array of dependencies.the memorized value will only be recalculated if this dependency will change.</p>
        <p className='text-red-600'>UseMemo returns a memorized version of calculated value.</p>
      </div>
      </div>

      {/* part-1  */}
      <div className='p-4 text-xl'>
      <h1 className='font-bold '>Example 1: Cube of the number</h1>
      <input type="number" value={number} onChange={(e)=>{setNumber(e.target.value)} } className='text-xl font-bold text-blue-500'/>
      <h1 >Cube of the number <strong>{number}</strong> is <strong>{result}</strong></h1>

      <button onClick={()=>{setCounter(prev=>prev+1)}} className='border-1 rounded px-1 bg-amber-600'>counter++</button>
      <h1>Counter: <strong>{counter}</strong></h1>

      </div>
    </>
     )
}

export default UseMemoHook
