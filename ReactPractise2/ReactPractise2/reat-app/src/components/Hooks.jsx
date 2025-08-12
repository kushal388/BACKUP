import React from 'react'

const Hooks = () => {
  return (
    <>
      <div className='p-4'>
        <h1 className='text-2xl font-bold'>WHAT ARE HOOKS?</h1>
        <div className='text-xl'>
          <p className='text-blue-400'>Hooks in react are the in-built functions provided by React that allow functional component to use state and lifecycle features.</p>
          <p className='text-orange-400'>Before hooks ,class components lifecycle methods were used to manage state in React Applications.</p>
          <p className='text-red-600'>Reack Hooks simplify the code ,improves readability ,reusability and overall perfomance of the application.</p>
        </div>

      </div>
        <div className='p-4'>
          <h2 className='text-2xl font-bold '>Top React Hooks:</h2>
          <ul className='list-decimal list-inside text-xl font-bold text-stone-800'>
            <li >useState: <strong className='text-blue-400'>This hook enables functional components to manage state.</strong></li>
            <li>useEffect: <strong className='text-red-400'> This hook is used to perform side effects in functional component. Ex:Data fetching from API.</strong> </li>
            <li>useRef: <strong className='text-blue-400'>This hook is used for accessing and interacting with DOM elements.</strong></li>
            <li>useMemo: <strong className='text-red-400'>This hook is a performance optimization function that memorizes the result of a function</strong></li>
            <li>useCallback: <strong className='text-blue-400'>This hook is used to memorize functions in function components.</strong></li>
            <li>useContext: <strong className='text-red-400'>This hook is used to pass data from parent to child component without using props drilling. </strong></li>
            <li>useReducer: <strong className='text-blue-400'>This hook is similar to useState hook,it is suited for complex logics or when the next state is dependent on the previous state.</strong></li>
            <li>useLayoutEffect: <strong className='text-red-400'>This hook is similar to useEffect hook ,But it is called before the UI gets mounted.</strong> </li>
            <li>Custom Hook: <strong className='text-blue-400'> This is a user-defined hook that allows us to extract and reuse logics across components.</strong></li>
          </ul>
        </div>
    </>
  )
}

export default Hooks
