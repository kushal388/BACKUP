import React from 'react'
import PropChild from './PropChild'

const PropParent = () => {
  return (
<>
<div className="text-2xl p-4">
    <h1 className='text-black font-bold'>WHAT IS PROPS DRILLING?</h1>
    <p className='text-blue-700'>Props drilling is a process to passind down props through multiple layes of components</p>
    </div>
    <div className='p-4 text-xl text-green-700'>
    <PropChild message={" This message is from propParent component through Props drilling"}/>

    </div>
</>
  )
}

export default PropParent
