// UseCallbackDemo.jsx
import React, { useState, useCallback } from 'react';

const Child = React.memo(({ onClick }) => {
  console.log('Child rendered');
  return <button onClick={onClick}>Click me</button>;
});

function UseCallbackDemo() {
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);

  const handleClick = useCallback(() => {
    setCount(c => c + 1);
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>useCallback Hook Demo</h1>
      <h2>Count: {count}</h2>
      <h2>Other Count: {otherCount}</h2>

      <Child onClick={handleClick} />

      <button onClick={() => setOtherCount(o => o + 1)}>
        Increment Other Count
      </button>
    </div>
  );
}

export default UseCallbackDemo;
