import React, { useState } from "react";

const CounterApp = () => {
  // let count = 0 ;

  let [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("click button press");
  };

  const handlePlus = () => {
    setCount(count + 1);
  };
  const handleMinus = () => {
    setCount(count - 1);
  };
  const handleReset = () => {
    setCount(count * 0);
  };
  return (
    <div>
      <h2>{count}</h2>

      <button onClick={handleClick}>Click Me</button>
      <button onClick={handlePlus}>Plus Me</button>
      <button onClick={handleMinus}>Minus Me</button>
      <button onClick={handleReset}>Reset Me</button>
    </div>
  );
};

export default CounterApp;
