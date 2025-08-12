import React, { useEffect, useState } from 'react'

const Debouncing = () => {
  const [value,setValue]=useState()
  const [debouncedValue,setDebouncedValue]=useState()


  const handleChange=(e)=>{
       setValue(e.target.value)
  }

  useEffect(()=>{
    const timer=setTimeout(()=>{
     setDebouncedValue(value)
    },2000)
    return ()=>clearTimeout(timer)

  })
  return (
    <>
    <div className='p-4'>
      <h1 className='text-2xl font-bold'>WHAT IS Debouncing?</h1>
      <div className='text-xl'>
        <p className='text-blue-400'>Debouncing is a performance optimization technique that ensures a function is only executed after a specified delay of time once the user stops performing an action.  </p>
        <p className='text-orange-500'>Debouncing are used in search bars,btn click events etc..</p>
      </div>
    </div>

    {/* part-1 */}
    <div className='p-4 text-xl'>
      <h1 className='font-bold'>Example 1: search bar without using Debouncing</h1>
      <div className='p-2'>
        <input type="text" value={value} onChange={handleChange} className='border-1 rounded w-100'  />
      </div>
      <div className='p-4 text-xl '>
        <h1>Value: <strong>{value}</strong></h1>
      </div>
    </div>

    {/* part-2 */}
    <div className='p-4 text-xl'>
      <h1 className='font-bold'>Example 1: search bar with using Debouncing</h1>
      <div className='p-2'>
        <input type="text"  value={value} onChange={handleChange} className='border-1 rounded w-100'  />
      </div>

      <div className='p-4 text-xl '>
        <h1>Debounced Value: <strong>{debouncedValue}</strong></h1>
      </div>
    </div>
  </>
  )
}

export default Debouncing
