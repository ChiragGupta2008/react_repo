import React, { useState } from "react";

function Counter () {
const [count, setCount] = useState(0);

function increase() {
  setCount(count + 1);
}

function decrease() {
    setCount(count - 1);
}

function reset() {
    setCount(0);
}


return (
    <div>
        <h1>Counter App</h1>
        <h2>{count}</h2>
        <div>
            <button onClick={increase}> Increase</button>
        </div>
    </div>
);
}

export default Counter;