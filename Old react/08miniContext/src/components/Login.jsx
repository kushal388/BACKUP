import React,{useState,useContext} from 'react'
import UserContext from '../context/UserContext'

function Login() {

    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')


    // will use UseContext ,{setuser from UserContextProvider}
    // will set the data here
    // the value which are in usercontext that can be fetch by useContext hook
    const {setUser} = useContext(UserContext)


    const handleSubmit = (e) =>{
      e.preventDefault()
      setUser({username, password})

    }

      return (
        <div>
          <h2>Login</h2>
          <input type="text"  value = {username} onChange= {(e) => setusername(e.target.value)} placeholder='username' />
          <br/>
          <input type="text" value = {password} onChange= {(e) => setpassword(e.target.value)} placeholder='password' />
          <button onClick={handleSubmit}>Submit</button>

        </div>
      )
    }

export default Login
