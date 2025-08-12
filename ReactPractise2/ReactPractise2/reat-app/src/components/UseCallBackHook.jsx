import React, { useCallback, useState } from "react";
import Header from "./Header";

const UseCallBackHook = () => {
  const [counter, setCounter] = useState(0);

  const newfunc = useCallback(() => {}, []);
  // const newfunc = useCallback(() => {}, [counter]);
  //  function will be recreated when the dependency value changes
  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-bold">WHAT IS USECALLBACK HOOK?</h1>
        <div className="text-xl">
          <p className="text-blue-500">
            The UseCallback hook is used to memorize functions in functional
            components
          </p>
          <p className="text-orange-600">
            The UseCallback hook is used to cache a function definition between
            re-renders:It means when we use useCallback hook it doesnot create
            multiple instance of same function when re-renders happens
          </p>
          <p className="text-red-600">
            When passing function as a props from parent component to child
            component ,then passing memorized function avoid unnecessary
            re-creation of the function on each render
          </p>
        </div>

        <div className="p-4 text-xl">
          <h1 className="font-bold">Example 1:Counter </h1>
          <Header  newfn={newfunc} />
          <p>
            <strong>{counter}</strong>
          </p>
          <button
            className="border px-2 rounded bg-blue-300"
            onClick={() => {
              setCounter((prev) => prev + 1);
            }}
          >
            Counter++
          </button>
        </div>
      </div>
    </>
  );
};

export default UseCallBackHook;
