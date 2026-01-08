import React, { useEffect, useState } from "react";

const Timer = () => {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);


  const reset=()=>{
    setIsRunning(false)
    setCount(0);
  }

  useEffect(() => {
    if (isRunning) {
      const intervalId = setInterval(() => {
        setCount((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(intervalId);
    }
  }, [isRunning]);

  return (
    <div>
      <div>Timer:{count}</div>
      <button onClick={() => setIsRunning(false)}>Pause</button>

      <button onClick={() => setIsRunning(true)}>Resume</button>
      <button onClick={reset}>Reset</button>

    </div>
  );
};

export default Timer;
