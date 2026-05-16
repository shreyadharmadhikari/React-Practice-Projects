import { useState } from "react";
import "./App.css";
import MyName from "./components/myName";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Hello World!</h1>
      <MyName></MyName>
    </>
  );
}

export default App;
