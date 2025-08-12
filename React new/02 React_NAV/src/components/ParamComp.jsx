import React from 'react'
import { useParams } from 'react-router-dom'

const ParamComp = () => {
    const {id} = useParams()
  return (
    <div>Params id or name : {id}</div>
  )
}

export default ParamComp