import React from 'react'
import { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0)

    
    return (
      <>
       
      <h1>counter APP</h1>
      <h3>count is {count}</h3>
      <div className="card">
        <button onClick={() => {setCount((count) => count + 2),
        setCount((count) => count + 2)}}>
         Increment
        </button>
      
      </div>
      <div className="card">
        <button onClick={() => setCount((count) => count - 1)}>
         Decrement
        </button>
      
      </div>
    
    </>
    )
}

export default Counter
