import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <h3>Count: {count}</h3>
      <button className="counter-btn" onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button className="counter-btn" onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      <button className="counter-btn" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
}
