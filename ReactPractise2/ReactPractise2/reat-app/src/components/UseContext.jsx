import React from 'react'
import Profile from './Context/Profile'
import Footer from './Context/Footer'

const UseContext = () => {
  return (
    <>
    <div className='p-4'>
      <h1 className='text-2xl font-bold'>WHAT IS USECONTEXT HOOK?</h1>
      <div className='text-xl'>
      <p className='text-xl text-blue-400'>UseContext in react is a wat to pass data from parent to child component without using props.</p>
      <p className='text-xl text-black'>createFunction return the object with provider and consumer properties.</p>
      <p className='text-xl text-sky-400'>1.The Provider property is used to provide the context value to all its child components.</p>
      <p className='text-xl text-purple-400'>2.The useContext or Consumer property is used to consume the context value in child components.</p>
      <p className='text-xl text-red-400'>Use UseContext when we want to avoid props drilling and access context values directly within deep nested components.</p>
      <p className='text-xl text-blue-600'>Example: Theme Switching,Language Preference etc..</p>
      </div>
    </div>

    <div className='p-4'>
      <h1 className='text-xl font-bold'>Example 1:Passing data from parent to child component by  avoiding Props Drilling</h1>
      <Profile/>
      <Footer/>
    </div>
  </>
  )
}

export default UseContext
