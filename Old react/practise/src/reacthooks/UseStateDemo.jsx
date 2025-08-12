// UseStateDemo.jsx
import React, { useState } from 'react';

function UseStateDemo() {
  // 1️⃣ Counter Example
  const [count, setCount] = useState(0);

  // 2️⃣ Form Input Example
  const [name, setName] = useState('');

  // 3️⃣ Toggle Example (e.g., show/hide password)
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>useState Hook Demo</h1>

      {/* Counter */}
      <section style={{ marginBottom: '20px' }}>
        <h2>🧮 Counter</h2>
        <p>Count: {count}</p>
        <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
        <button onClick={() => setCount(prev => prev - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </section>

      {/* Form Input */}
      <section style={{ marginBottom: '20px' }}>
        <h2>✍️ Form Input</h2>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <p>Hello, {name || 'Stranger'}!</p>
      </section>

      {/* Toggle Example */}
      <section>
        <h2>🔒 Toggle Visibility</h2>
        <input
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter password"
        />
        <button onClick={() => setShowPassword(prev => !prev)}>
          {showPassword ? 'Hide' : 'Show'} Password
        </button>
      </section>
    </div>
  );
}

export default UseStateDemo;
