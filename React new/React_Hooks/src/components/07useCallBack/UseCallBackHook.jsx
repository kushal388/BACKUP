import React, { useCallback, useState } from 'react'
import Header from './Header'

const UseCallBackHook = () => {

    const[count,setCount] = useState(0)


    // const newFn = () => { }

        const newFn = useCallback(()=> {},[])
      // const newFn = useCallback((count)=> {},[count])


  return (
    <div>
        {/* <Header />   */}
         <Header newFn={newFn} />  
        <p>Header inported from header.jsx</p>


        <h4>count : {count}</h4>
        <button onClick={()=>{setCount(c=>c+1)}}>increase</button>
        <button onClick={()=>{setCount(c=>c-1)}}>Decrease</button>


        <br /><br />

      <p style={{ whiteSpace: "pre-line" }}>
        {`in usecallbackHook we dont have console.log(headers rendered!!)
        but it is in Headers.jsx 
        we are mounted Headers in usecallbackhook.jsx
        when state chanegs in usecallbackhook it can render somme compnents from Headers.jsx too!!!
        to avoid that we use  and react.memo  ..... on Header.jsx

        but agin when we ara passing someprops to headers [Header newFn={newFn}] when render happens it create aa new instace of a fucntions
        again bcz of "REFERENTIAL EQUALITY"
        we can overcome this by usecallback Hook
       `}
      </p>

    </div>
  )
}

export default UseCallBackHook