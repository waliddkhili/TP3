import React, { useState } from "react";

function Compteur() {
  const [counter, setCounter] = useState(0);
  const incrementCounter = () => {
    setCounter((prev) => prev + 1);
  };
  const decrementCounter = () => {
    setCounter((prev) => prev - 1);
  };
  return (
    <div>
      <p>{counter}</p>
      <button onClick={incrementCounter}>counter++</button>
      <br />
      <button onClick={decrementCounter}>counter--</button>
    </div>
  );
}

export default Compteur;
