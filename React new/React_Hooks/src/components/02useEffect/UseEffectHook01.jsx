import React, { useEffect, useState } from 'react'

const UseEffectHook01 = () => {

    const [count,setCount] = useState(0)

   /* // useEffect syntax => useEffect(effectFunction, dependencyArray)

    // useffect => useEffect(first->side-effect function
                 //           secons->clean-up function
                            // third -> comma separated dependency)

    // cases 1 : useEffect(callback) => Runs after every render, regardless of state changes
    // case 2: useEffect(callback , [somestate]) => runs as per the dependency changes 
    // case 3 (empty array): useEffect(calback , []) ==> runse only at once in when page reloaded
    // Case 4: Cleanup function Clearing timers (setInterval, setTimeout),Removing event listeners,,Canceling API calls,Cleaning subscriptions
    //Case 5: Cleanup with dependencies */

    // CASE 1 : RUNS  ON evry render 
    // useEffect(()=> {
    //     setTimeout(()=>{
    //         setCount(count+1)
    //     },1000)
    // })

  
    // CASE 2 RUNS  based ON  ARRAY OR DEPENDECIES
    // useEffect(()=> {
    //     setTimeout(()=>{
    //         setCount(count+1)
    //     },1000)
    // },[count])


    // CASE 3 => ONLY ON FIRST RENDER bCZ eMPTY ARRAY OR DEPENDECIES
    // useEffect(()=> {
    //     setTimeout(()=>{
    //         setCount(count+1)
    //     },1000)
    // },[])
 
    // case4 :Cleanup function

    useEffect(()=> {
        const timer = setInterval(()=> {
            setCount(count => count+1)
            console.log("SetInterval executed")
        },1000)

        return () => {
            clearInterval(timer)
            console.log("clean up done");
            
        }
    },[])



     // case5 :Cleanup function with dependencies
    // useEffect(()=> {
    //  const timer = setInterval(()=> {
    //         setCount(count => count+1)
    //         console.log("SetInterval executed")
    //     },1000)

    //     return () => {
    //         clearInterval(timer)
    //         console.log("clean up done");
            
    //     }
    // },[count])
  
 

  return (
    <>
        <h4>count is increased by {count} times per second</h4>
           <p>case 1: useEffect(callback) → Runs after every render, regardless of state changes</p>
            <p>case 2: useEffect(callback, [someState]) → runs as per the dependency changes</p>
            <p>case 3 (empty array): useEffect(callback, []) → runs only once when page reloads</p>
            <p>Case 4: Cleanup → runs on unmount</p>
            <p>Case 5: Cleanup with dependencies → runs before next effect</p>
    </>
  )
}

export default UseEffectHook01