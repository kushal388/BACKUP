/*
import React from 'react'


let GreenBox =() => {
    return ( <div style={{backgroundColor:'green',width:"100%",height:"100px"}} >  This is a Green Box </div>)

}

let RedBox =() => {
    return ( <div style={{backgroundColor:'Red', width:"100%",height:"100px"}} > This is a Red Box  </div>)

}

function clickMe(){
     return (alert("ok Sisya!!"))
}

const Componet = (props) => {

  return (
        <>  

             {props.name ? ( <h2>Welcome {props.name} !! </h2>) :( <h3>welcome user</h3>  )}
              { props.box === "green" ? <GreenBox /> : <RedBox/>}
              <br></br>
              <button onClick={clickMe}> Click me </button>
             <button onClick={()=> {alert("ok dude!!!")}}> Click me </button>
      </>
        )
}

export default Componet
*/

// ************ WITH HOOKS USESTATE **********************

/*

import React from 'react'
import { useState } from 'react'


let GreenBox =() => {
    return ( <div style={{backgroundColor:'green',width:"100%",height:"100px"}} >  This is a Green Box </div>)

}

let RedBox =() => {
    return ( <div style={{backgroundColor:'Red', width:"100%",height:"100px"}} > This is a Red Box  </div>)

}


const Componet = (props) => {

const[data , setData] = useState(props.box)

  return (
        <>  
               <button onClick={()=>setData("red")}>Click me </button>

               {data === "green" ? <GreenBox /> : <RedBox/> }  
           
      </>
        )
}

export default Componet

*/


// ************** MAP ******************************************

/*
import React from 'react'

const Componet = (props) => {

let data = ["sachin", "raina", "Yuvraj", "Dhoni"]

  return (
        <>  
        <ol>
          {data.map(el=> <li>{el}</li>)}
         </ol>     

           
      </>
        )
}

export default Componet
*/


import React from 'react'

const Greet = (props) => {
     return( <h3> hello {props.name}</h3>)
}



const Componet = (props) => {

let data = ["Sachin", "Raina", "Yuvraj", "Dhoni"]

  return (
        <>  
        <ol>
          {data.map(el=> <li>{el}</li>)}
          {data.map(el=> <Greet name={el} />)} {/* importing Greet  componet */}
         </ol>     

           
      </>
        )
}

export default Componet
