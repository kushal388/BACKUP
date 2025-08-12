import React, { useMemo, useState } from 'react'

const UseMemoHook01 = () => {

  const[number, setNumber] = useState(0)
  const[count, setCount] = useState(0)


  function cubeNum(num){
    console.log("calculation done!!!!");
    return Math.pow(num,3)
    
  }

  // const result = cubeNum(number)
  const result = useMemo(()=>{return cubeNum(number)},[number])

  return (
    <div>
      <input type="number" value= {number} onChange= {(e)=> {setNumber(e.target.value)}} />
      <h4>cube of the number {result}</h4>

      <button onClick={()=>setCount(count+1)}>counter++</button>
      <h3>Counter: {count}</h3>

      <p style={{ whiteSpace: "pre-line" }}>
        {`Check the console log.

        When we click on the counter, you’ll see "calculation done!!!!" printed — even though this message has nothing to do with the counter itself.

        This happens because the message comes from the cubenum function. Even if we don’t change the input, it still runs and logs the message.

        The reason is that updating the counter changes the state, which triggers a re-render of the component. On each re-render, the cubenum function is called, so the console log runs again.

        To prevent this unnecessary recalculation, we can use the useMemo hook to store the result and only recompute it when its dependencies change.`}
</p>


      
      </div>
  )
}

export default UseMemoHook01