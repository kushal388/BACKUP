
import './App.css'
import Login from './components/Login'
import Proflle from './components/Proflle'
import UserContextProvider from './context/userContextProvider'

function App() {
  

  return (
    <UserContextProvider>
      <h2>REACT CONTEXT API</h2>
      <Login/>
      <Proflle/>
    </UserContextProvider>
  ) 
}

export default App
