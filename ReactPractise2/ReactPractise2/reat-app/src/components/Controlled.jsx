import React, { useState } from 'react'

const Controlled = () => {

  const [inputValue,setInputValue]=useState()

  const handleChange=(e)=>{
    setInputValue(e.target.value)
  }
  return (
    <>
    <div className='p-4'>
      <h1 className='text-2xl font-bold'>WHAT IS CONTROLLED COMPONENT?</h1>
      <div className='text-xl'>
        <p className='text-blue-600'>Controlled Components are the components whose form elements like input field or check boxes are controlled by the state of the application.</p>
      </div>
    </div>


    {/* part-1  */}
    <div>
     <div className='p-4 '>
      <h1 className='text-2xl font-bold'>Advantages of Controlled Components:</h1>
      <div>
        <ul className='list-disc list-inside text-xl text-orange-600'>
        <li>React fully manages the form state by using controlled components.</li>
        <li>Easier to validate input values.</li>
        <li>Predictable and debuggable since state updates are controlled</li></ul>
      </div>

     </div>
   
    </div>
    {/* part-2  */}

    <div className='p-4'>
    <div>
    <input type="text" value={inputValue} onChange={handleChange} className='border-1 w-100 p-2'/>

    </div>
    <div>
      <h1>You typed Value: {inputValue}</h1>
    </div>
    </div>

  
  </>
  )
}

export default Controlled
