// App.jsx
import React from 'react';
import UseStateDemo from './reacthooks/UseStateDemo';
import UseEffectDemo from './reacthooks/UseEffectDemo';
import UseRefDemo from './reacthooks/UseRefDemo';
import UseCallbackDemo from './reacthooks/UseCallbackDemo';

function App() {
  return (
    <div>
      {/* <UseStateDemo /> */}
      {/* <UseEffectDemo/> */}
      {/* <UseRefDemo/>. */}
      <UseCallbackDemo />
    </div>
  );
}

export default App;


















// import React from 'react';
// import useCounter from './hooks/useCounter';
// import useWindowWidth from './hooks/useWindowWidth';
// import usePrevious from './hooks/usePrevious';
// import useFetch from './hooks/useFetch';

// function App() {
//   const { count, increment, decrement, reset } = useCounter();
//   const width = useWindowWidth();
//   const prevWidth = usePrevious(width);
//   const { data, loading } = useFetch('https://jsonplaceholder.typicode.com/posts/1');

//   return (
//     <div>
//       <h1>React Hooks Demo</h1>

//       <section>
//         <h2>useCounter</h2>
//         <p>Count: {count}</p>
//         <button onClick={increment}>Increment</button>
//         <button onClick={decrement}>Decrement</button>
//         <button onClick={reset}>Reset</button>
//       </section>

//       <section>
//         <h2>useWindowWidth</h2>
//         <p>Current width: {width}</p>
//         <p>Previous width: {prevWidth}</p>
//       </section>

//       <section>
//         <h2>useFetch</h2>
//         {loading ? <p>Loading...</p> : <pre>{JSON.stringify(data, null, 2)}</pre>}
//       </section>
//     </div>
//   );
// }

// export default App;
