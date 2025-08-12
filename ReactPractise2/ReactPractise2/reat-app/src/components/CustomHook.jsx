import React from "react";
import UseCounterCustomHook from "./UseCounterCustomHook";

const CustomHook = () => {
  const {count,increment,decrement,reset}=UseCounterCustomHook()
  return (
    <>   
      <div className="p-4">
        <h1 className="text-2xl font-bold">WHAT IS A CUSTOM HOOK?</h1>
        <p className="text-xl text-blue-700 mt-2"> Custom hooks are user defined functions in react that allows us to extract and reuse logic across components.</p>
       
      </div>

      <div className="p-4 text-xl">
        <h1 className="font-bold">Example:Counter</h1>
        <p>Count: <strong>{count}</strong></p>
        <button onClick={increment} className="px-4 py-2 bg-green-500 text-white m-1 rounded">increment</button>
        <button onClick={decrement} className="px-4 py-2 bg-green-500 text-white m-1 rounded">decrement</button>
        <button onClick={reset} className="px-4 py-2 bg-green-500 text-white m-1 rounded">reset</button>
      </div>

      
    </>
  );
};

export default CustomHook;
