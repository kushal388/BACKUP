import React, { useState } from "react";

const UseStateHook = () => {
  const [color, setColor] = useState("red");

  const changeColor = () => {
    setColor("blue");
  };

  // --------

  const [car, setCar]=useState({
    brand:"Ferrari",
    model:"roma",
    year:2024,
    color:"red"
  })

  const changeDetails=()=>{
    setCar((prev)=>{ 
      return {...prev ,color:"blue",year:2021}})
  }

  // --------

  const [count,setCount]=useState(0)

  const increaseCount=()=>{
    setCount((count)=>count+1)
  }
  // --------

  let colour = "red";

  const changeColour = () => {
    colour = "blue";
    console.log(colour);
  };
  return (
    <>
      <div className="p-4">
        <h1 className="font-bold text-2xl ">WHAT IS USESTATE HOOK?</h1>
        <div className="text-xl text-blue-500">
          <p>Usestate hook enables funtional components to manage state.</p>
          <p>
            usestate function accept the initial value as a parameter and
            returns an array with two elements.
          </p>
          <p>1.The first element is the current state value.</p>
          <p>
            2.The second element is the function that is used to update thee
            state.
          </p>
        </div>
      </div>

      {/* part-1 */}

      <div className="p-4 text-xl text-red-500">
        <h1>without using react hooks</h1>
        <h2>My favourite car colour is {colour}</h2>
        <button
          className="border-2 rounded-xl px-2 hover:bg-green-500"
          onClick={changeColour}
        >
          Blue
        </button>
      </div>

      {/* part-2 */}

      <div className="p-4 text-xl text-green-800">
        <h1>Example 1: With using react Usestate hook</h1>
        <h2>My favourite car color is {color}</h2>
        <button
          className="border-2 rounded-xl px-2 hover:bg-green-500"
          onClick={changeColor}
        >
          Blue
        </button>
      </div>

       {/* part-3 */}

       <div className="p-4 text-xl text-yellow-800">
        <h1>Example 2: With using react Usestate hook</h1>
        <h2>My {car.brand}</h2>
        <h2>It is a {car.color} {car.model} from {car.year} </h2>
        <button
          className="border-2 rounded-xl px-2 hover:bg-green-500"
          onClick={changeDetails}
        >
          Blue
        </button>
       
      </div>
       {/* part-4 */}

       <div className="p-4 text-xl text-purple-800">
        <h1>Example 3: With using react Usestate hook</h1>
        <h2>Counter:{count}</h2>
        <button
          className="border-2 rounded-xl px-2 hover:bg-green-500"
          onClick={increaseCount}
        >
          +1
        </button>
       
      </div>
    </>
  );
};

export default UseStateHook;

