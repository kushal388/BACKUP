import React, { useRef } from 'react'

const UseRefhook_02 = () => {

    const inputElm = useRef();

    const btnClicked =() => {
        console.log(inputElm.current);
        // inputElm.current.style.background = "red"
        inputElm.current.value = "Kushal"
        
    }

  return (
    <div>
        <h5>UseRefHook 2 on DOM </h5> 

         <input type="text" ref={inputElm}/>
         <button onClick={btnClicked}>submit</button>
        
        
        </div>
  )
}

export default UseRefhook_02