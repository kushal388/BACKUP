import React from 'react'

const WithGreeting = (WrappedComponent) => {
  return(props)=> (
    <div className='p-4 text-xl '>
      <h2>Hello User</h2>
      <WrappedComponent {...props}/>
    </div>
  )
}

export default WithGreeting
