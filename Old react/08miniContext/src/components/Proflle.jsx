import React,{useContext} from 'react'
import UserContext from '../context/UserContext'

function Proflle() {

  // will use usecontext , {user} from userContextProvider
  // will get the data here
  
  const {user} = useContext(UserContext)

  // conditonal return
  if (!user) return <div>please login</div>

  return <div>Welcome {user.username}</div>
}

export default Proflle
