import React from 'react'
import { useNavigate } from 'react-router-dom'


const Home = () => {

  const navigate = useNavigate();
  
  function handleCLick(){
    navigate('/about')
  }

  return (
    <div> 
      Home PAge
      <br></br>

      <button onClick={handleCLick}>
        Move to About 
      </button>
    
    <p>Move to ABout page by useNAvigate Hook</p>
      
    </div>


  )
}

export default Home