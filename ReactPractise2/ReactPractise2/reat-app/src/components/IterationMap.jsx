import React from 'react'

const IterationMap = () => {

  const numbers=[1,2,3,4,5,6]
  return (
    <>
    {
      numbers.map((number)=>(number*2)
      )
    }

    </>
  )
}

export default IterationMap
