import React from 'react'
import PropGrandChild from './PropGrandChild'

const PropChild = ({message}) => {
  return (
    <div>
      <PropGrandChild message={message}/>
    </div>
  )
}

export default PropChild
