//console.log("updated version ")
/*function App() {
  return <h1>Hello React 🚀</h1>;
}

export default App;*/
import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Counter App 🚀</h1>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        -
      </button>
    </div>
  );
}

export default App;