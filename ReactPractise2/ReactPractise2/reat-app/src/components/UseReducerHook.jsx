import React, { useReducer, useState } from "react";

const UseReducerHook = () => {
  const [count, setCount] = useState(0);

  // -----
  const initialState = { counter: 0 };

  const reducer=(state,action)=>{
    switch(action.type){
      case "increment":{
        return {counter:state.counter+1}
      }
      case "decrement":{
        return {counter:state.counter-1}
      }
      case "input":{
        return {counter:action.payload}
      }
      default:{
        return state
      }
    }

  }
  const [state, dispatch] = useReducer(reducer, initialState);


  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-bold">WHAT IS USEREDUCER HOOK?</h1>
        <div className="text-xl">
        <p className="text-blue-400">The useReducer hook is an alternative for useState hook when dealing with complex state in components.</p>
        <p className="text-blak-400">The useReducer hook takes a reducer function and inital state as an arguments and returns the current state and a dispatch function.</p>
        <p className="text-orange-400">1.Dispatch function is returned by the useReducer hook,and it is used to dispatch action(type) of reducer funtion that trigger state updates .</p>
        <p className="text-red-400">2.The Reducer function is responsible for updating the stae based on the action received from the dispatch function .</p>

        </div>
      </div>

      {/* part-1 */}
      

     
      <div className="p-4">
        <h1 className="text-xl font-bold">
          Example 1:Creating Counter by usestate Hook
        </h1>
        <p className="text-xl p-2">
          <strong>{count}</strong>
        </p>
        <button
          className="border-1 rounded px-2 bg-blue-400"
          onClick={() => {
            setCount((prev) => prev + 1);
          }}
        >
          increment
        </button>
        <button
          className="border-1 rounded mx-2 px-2 bg-blue-400"
          onClick={() => {
            setCount((prev) => prev - 1);
          }}
        >
          decrement
        </button>
      </div>

      {/* part-2 */}

      <div className="p-4">
        <h1 className="text-xl font-bold">
          Example 1:Creating Counter by useReducer Hook
        </h1>
        <p className="text-xl p-2">
          <strong>{state.counter}</strong>
        </p>
        <button
          className="border-1 rounded px-2 bg-blue-400"
          onClick={() => dispatch({ type: "increment" })}
        >
          increment
        </button>
        <button
          className="border-1 rounded mx-2 px-2 bg-blue-400"
          onClick={() => dispatch({ type: "decrement" })}
        >
          decrement
        </button>
        <br />
        <input type="number" value={state.counter} className="text-xl font-bold m-2 border-1 px-2 rounded" onChange={(e)=>{dispatch({type:"input",payload:Number(e.target.value)})}}/>
      </div>
    </>
  );
};

export default UseReducerHook;
