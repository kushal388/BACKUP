// UseRefDemo.jsx
import React, { useRef, useState, useEffect } from 'react';

function UseRefDemo() {
  const inputRef = useRef(null);
  const intervalRef = useRef(null);
  const [timer, setTimer] = useState(0);
  const [text, setText] = useState('');
  const prevText = useRef('');

  // Start and stop timer
  const startTimer = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  // Store previous text
  useEffect(() => {
    prevText.current = text;
  }, [text]);

  // Cleanup timer
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>useRef Hook Demo</h1>

      {/* Input focus example */}
      <section style={{ marginBottom: '20px' }}>
        <h2>🔍 Focus Input</h2>
        <input ref={inputRef} placeholder="Click to focus" />
        <button onClick={() => inputRef.current.focus()}>Focus</button>
      </section>

      {/* Timer example */}
      <section style={{ marginBottom: '20px' }}>
        <h2>⏱ Timer</h2>
        <p>{timer} seconds</p>
        <button onClick={startTimer}>Start</button>
        <button onClick={stopTimer}>Stop</button>
      </section>

      {/* Previous state example */}
      <section>
        <h2>🔁 Previous Value</h2>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type something"
        />
        <p>Current: {text}</p>
        <p>Previous: {prevText.current}</p>
      </section>
    </div>
  );
}

export default UseRefDemo;
