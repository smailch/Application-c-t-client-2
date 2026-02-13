import { useState } from "react";

function Counter({ initialCount = 0, step = 1 }) {

  const [count, setCount] = useState(initialCount);

  const increment = () => {
    setCount(count + step);
  };

  const decrement = () => {
    setCount(count - step);
  };

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={increment}>
        +{step}
      </button>

      <button onClick={decrement}>
        -{step}
      </button>
    </div>
  );
}

export default Counter;
