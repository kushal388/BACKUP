import React, { useEffect, useState } from 'react'

const Debounc = () => {
  const [input,setInput]=useState('')
const [debouncedvalue,setDebouncedValue]=useState()

useEffect(()=>{
  const timeout=setTimeout(()=>{
    setDebouncedValue(input)
  },2000)

  return ()=>clearTimeout(timeout)
},[input])



  return (
    <div>
      <input type="text" value={input} onChange={(e)=>setInput(e.target.value)}
        placeholder='Search something'
      />

      <p>Debounced Value:{debouncedvalue}</p>

    </div>
  )
}

export default Debounc
