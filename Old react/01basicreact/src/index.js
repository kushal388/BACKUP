
/*
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <React.StrictMode>
    <App />
  </React.StrictMode>
);
*/

// *******************************************************************************************//

// optiNAL 
import React from 'react';
import ReactDOM from 'react-dom/client';
import Componet from './Componet';


const root = ReactDOM.createRoot(document.getElementById('root'));


root.render(<Componet name={"kushal"} box={"green"} />); 


// *******************************************************************************************************

//  props with multiple
/*

import React from 'react';
import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(document.getElementById('root'));

const NamedConcept = (props) => {
  return (
    <div>
      <h2>Hello {props.name}, welcome to react </h2>
      <p>you're id is {props.id}</p> 
      <p>{props.someCalc}</p>
    </div>
  )
}

root.render(<NamedConcept name="kushal" id={48} someCalc={7*9} />)
*/

// ******************************************************************//


/* //as props
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <>
    <App name={"kushal"} />
  </>
);

*/

// ******************************************************************//

//Element components
/*
import React from 'react';
import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(document.getElementById('root'));

// const name = "kushal";
// const createElement = <h2> Hey {name} Hello world from HTML Element inside index.js</h2>

const createElement = (
  <>
  <h4>Hello</h4>
  <p>Welcome to react!!!</p>
  
  </>
)

root.render(createElement); // we can direclty pass no need root.render(< createElement/>)
*/




// ******************************************************************//

// function component  // we can import from another files also ⬆️⬆️⬆️
/*
import React from 'react';
import ReactDOM from 'react-dom/client';
const root = ReactDOM.createRoot(document.getElementById('root'));

function App(){
  return (
    <h1>function inside index.js from app1</h1>
  )
}

function App2(){
  return (
    <h1>function inside index.js from app2</h1>
  )
}


root.render(<>
                <App/>
                <App2/>
            </>);
*/




// another type class components 
