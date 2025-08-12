import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  // useState hook responsbile for the change in DOM ui

  let [counter , setCounter] = useState(5)
  
  //let counter = 5

  const addValue = () => {
    //counter = counter+1;

    if(counter < 20 && counter >0 ){
      setCounter(counter+1)
    }
    
    
  }

  const removeValue = () => {
    //counter = counter+1;
    if(counter <= 0){
      setCounter(0)
    }else{
    setCounter(counter- 1)
    }
    
  }
  


  return (
    <>
      <h4>Counter App</h4>
      <p>counter value : {counter} </p>


      <button onClick={addValue}>Add value</button>
      <br/>
      <button onClick={removeValue}>Remove value</button>

    </>
  )
}

export default App
