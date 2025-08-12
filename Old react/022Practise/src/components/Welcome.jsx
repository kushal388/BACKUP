import React from 'react'


// one way 



function Welcome(props) {
   console.log("props", props);
   
    return (
        <>
        
         <h1>Hello, {props.name}! ,  {props.hbu} </h1>;
        
        </>
      )
}

// directly pass the props as distructring

// function Welcome({name , hbu}) {
   
//     return (
//         <>
        
//          <h1>Hello, {name}! ,  {hbu} </h1>;
        
//         </>
//       )
// }

export default Welcome


