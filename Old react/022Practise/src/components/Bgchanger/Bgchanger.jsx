// import React, { useState } from 'react'

// function Bgchanger() {

// const[color,setColor] = useState("olive")
// return (
//     <div 
//      style ={{backgroundColor : color }}>
 
//        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
           
//            <div className="fixed flex flex-wrap justify-centre shadow-lg bg-white gap-3 px-3 py-2 rounded-2xl">
//                <button onClick={()=> setColor("red")}  style={{backgroundColor: "red"}} > RED</button>
//                <button onClick= {() => setColor("yellow")}  style={{ backgroundColor:"yellow"}}>Yellow</button>
//                <button onClick= {() => setColor("orange")}  style={{backgroundColor: "orange"}} > ORANGE</button>
//                <button onClick= {() => setColor("purple")}  style={{backgroundColor: "purple"}} > PURPLE</button>
 
 
//            </div>
//           </div>
 
//     </div>
//    )
// }

import React, { useState } from 'react';

function Bgchanger() {
  const [color, setColor] = useState('olive');

  return (
    <div
      style={{
        backgroundColor: color,
        height: '100vh',
        width: '100vw',
        margin: 0,
        padding: 0,
      }}
    >
      <div
        style={{
          position: 'fixed',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: 'white',
          display: 'flex',
          gap: '10px',
          padding: '10px 15px',
          borderRadius: '20px',
          boxShadow: '0 0 10px rgba(0,0,0,0.2)',
        }}
      >
        <button
          onClick={() => setColor('red')}
          style={{
            backgroundColor: 'red',
            color: 'white',
            padding: '10px 15px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
          }}
        >
          RED
        </button>
        <button
          onClick={() => setColor('yellow')}
          style={{
            backgroundColor: 'yellow',
            color: 'black',
            padding: '10px 15px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
          }}
        >
          YELLOW
        </button>
        <button
          onClick={() => setColor('orange')}
          style={{
            backgroundColor: 'orange',
            color: 'white',
            padding: '10px 15px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
          }}
        >
          ORANGE
        </button>
        <button
          onClick={() => setColor('purple')}
          style={{
            backgroundColor: 'purple',
            color: 'white',
            padding: '10px 15px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
          }}
        >
          PURPLE
        </button>
      </div>
    </div>
  );
}

export default Bgchanger;
