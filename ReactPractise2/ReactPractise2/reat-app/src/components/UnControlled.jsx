import React, { useRef } from "react";

const UnControlled = () => {
  const inputValue = useRef(null);

  const handleClick = () => {
    const value = inputValue.current.value;
    alert(`You typed: ${value}`);
  };
  return (
    <>
      <div className="p-4">
        <h1 className="text-2xl font-bold">WHAT IS UNCONTROLLED COMPONENT?</h1>
        <div className="text-xl">
          <p className="mt-2 text-blue-700">
            In an uncontrolled component, form data is handled by the DOM
            itself. We use <code>ref</code> to access the input's value
            directly.
          </p>
        </div>
      </div>

      {/* part-1 */}
      <div className="p-4">
        <div className="text-2xl font-bold">
        <h1>Difference between Controlled and unControlled Components</h1>
        </div>

        <div className="text-xl">
          <table className=" table-auto border-collapse border-4 border-black w-auto">
            <thead className="bg-gray-400">
              <tr >
                <th className="border-1 border-black-400 px-4 py-2 text-center w-1/2">Controlled Components</th>
                <th className="border-1 border-black-400 px-4 py-2 text-center  w-1/2">UnControlled Components</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              <tr>
                <td className="border border-gray-400 px-4 py-2  w-1/2">1.Values are controlled using React state.</td>
                <td className="border border-gray-400 px-4 py-2  w-1/2">1.Values are not controlled by React state</td>
              </tr>
              <tr className="bg-gray-300">
                <td className="border border-gray-400 px-4 py-2  w-1/2">2.Event handlers update React state.</td>
                <td className="border border-gray-400 px-4 py-2  w-1/2">2.No explicit state update ,Values can be accessed directly from the DOM.</td>
              </tr>
              <tr className="bg-white">
                <td className="border border-gray-400 px-4 py-2  w-1/2">3.Dont depend on useRef() hook.</td>
                <td className="border border-gray-400 px-4 py-2  w-1/2">3.Commonly uses useRef() hook to access form elements values.</td>
              </tr>
              <tr className="bg-gray-300">
                <td className="border border-gray-400 px-4 py-2  w-1/2">4.Re-renders on state changes.</td>
                <td className="border border-gray-400 px-4 py-2  w-1/2">4.Less re-renders since values are not directly tied to react state.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {/* part-2 */}

      <div className="p-4">
        <div>
        <label htmlFor="inputField" className="block mb-1 text-xl font-medium">Enter something:</label>
          <input type="text" ref={inputValue} className="border-1 w-100 p-2" />
        </div>
        <div className="p-2">
          <button
            className="border-2 rounded-md mx-2 p-1"
            onClick={handleClick}
          >
            Click Here
          </button>
        </div>
      </div>
    </>
  );
};

export default UnControlled;
