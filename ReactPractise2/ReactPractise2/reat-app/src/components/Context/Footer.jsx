import React, { useContext } from 'react'
import { AppContext } from './AppContext'

const Footer = () => {

  const {name,phone}=useContext(AppContext)
  return (
    <>
      <div className='p-4'>
      <h1 className='text-xl font-bold'>Footer</h1>
      <div className='p-2'>
        <p>Name: <strong>{name}</strong></p>
        <p>Phone: <strong>{phone}</strong></p>

        </div>
      </div>
    </>
  )
}

export default Footer
