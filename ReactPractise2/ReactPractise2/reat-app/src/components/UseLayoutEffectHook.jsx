import React, { useEffect, useLayoutEffect } from 'react'

const UseLayoutEffectHook = () => {
  useEffect(()=>{
    console.log("Message from useEffect Hook");
  })

  useLayoutEffect(()=>{
    console.log("Message from useLayoutEffect Hook");
  })
  return (
<>
  <div className='p-4'>
    <h1 className='text-2xl font-bold'>WHAT IS USELAYOUTEFFECT HOOK?</h1>
    <div className='text-xl'>
      <p className='text-blue-400'>The useLayoutEffect is similar to useEffect hook ,But it is called before the UI gets mounted.</p>
      <p className='text-red-400'>The <strong>useEffect</strong> is called after printing DOM elements.</p>
      <p className='text-purple-400'>The <strong>useLayoutEffect</strong> is called before printing DOM elements.</p>
      <p className='text-orange-400'>The useLayoutEffect is used when we need to make DOM changes such as  layout changes to be reflected before the browser paints the updated UI. </p>

    </div>
  </div>

  <div className='p-4'>
   <h2 className=' text-xl font-bold'>Example 1: Printing Random Numbers</h2>
   <div className='p-2'>
   {Array(40).fill("").map((item,index)=>
   <li key={index}>{Math.pow(Math.random(),10)}</li>)}
   </div>
  </div>
</>
  )
}

export default UseLayoutEffectHook
