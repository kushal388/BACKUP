import React, { useEffect, useRef, useState } from 'react'

const UseRefHook_01 = () => {

    const[value,setValue] = useState(0)

    const count = useRef(0);
    // console.log(count);
    
    useEffect(()=> {
      count.current = count.current+1
    })
    

    // if i use useState to count render times useffect it will automatiaclly start rendiung on  its own  so useRef
    // const[count,setCount] = useState(0) // to render the count 

    // useEffect(()=> {
    //     setCount(count => count+1)
    // })


  return (
    <div>
        <button onClick={()=>setValue(v=>v+1)}>➕ </button>
             <h3>{value}</h3> 
         <button onClick={()=>setValue(v=>v-1)}>➖ </button>
         <br />
         {/* <h4>count of render used with useState :{count}</h4> */}
         <h4>count of render used with useRef:{count.current}</h4>
         

         <p>Note: remove strict mode otherwise it wil rudner one time extra at first</p>
    </div>
  )
}

export default UseRefHook_01


