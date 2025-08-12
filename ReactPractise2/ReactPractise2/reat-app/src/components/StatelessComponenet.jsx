import React from 'react'

const StatelessComponenet = () => {
  let count=0
  
  const increment=()=>{
    count+=1
    console.log("count:" ,count);
  }
  return (
    <div>
      <p>Ststeless Component Example</p>
      <p>Count:{count}</p>
      <button onClick={increment}>Count++</button>
    </div>
  )
}

export default StatelessComponenet
