import React from 'react'
import WithGreeting from './WithGreeting'
import Message from './Message'


const EnhancedMessage=WithGreeting(Message)

const HigherOrder = () => {
  return ( 
    <>
    <div className='p-4'>
      <h1 className='text-2xl font-bold'>WHAT IS HIGHER ORDER COMPONENT?</h1>
      <div className="text-xl text-blue-600">
        <p>Higher Order Component is a component which takes another component as an argument and add extra features to another component.</p>
        <p>HOC can be used for providing <strong>logging functionality</strong>.</p>
      </div>
    </div>

    <div className="p-4">
      <EnhancedMessage />
    </div>
  </>
  )
}

export default HigherOrder
