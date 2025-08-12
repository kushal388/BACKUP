// UseEffectDemo.jsx
import React, { useEffect, useState } from 'react';

function UseEffectDemo() {
  const [count, setCount] = useState(0);
  const [post, setPost] = useState(null);
  const [seconds, setSeconds] = useState(0); // ⏱️ Timer state

  // 1️⃣ Update document title when count changes
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // 2️⃣ Fetch post on component mount
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(res => res.json())
      .then(data => setPost(data));
  }, []);

  // 3️⃣ Start timer on mount, clear on unmount
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000); // ⏱️ every second

    // Cleanup the timer when component unmounts
    return () => {
      clearInterval(interval);
      console.log('Timer cleared');
    };
  }, []); // only run once

  return (
    <div style={{ padding: '20px' }}>
      <h1>useEffect Hook Demo</h1>

      {/* Counter with document title change */}
      <section style={{ marginBottom: '20px' }}>
        <h2>🔄 Counter</h2>
        <p>Count: {count}</p>
        <button onClick={() => setCount(prev => prev + 1)}>Increment</button>
      </section>

      {/* API Data Fetch */}
      <section style={{ marginBottom: '20px' }}>
        <h2>🌐 Fetched Post</h2>
        {post ? (
          <div>
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ) : (
          <p>Loading post...</p>
        )}
      </section>

      {/* Timer */}
      <section>
        <h2>⏱ Timer (Interval)</h2>
        <p>Timer running for: {seconds} seconds</p>
      </section>
    </div>
  );
}

export default UseEffectDemo;
