import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import UserForm from "./Form";
import Counter from "./Counter";
import ToggleText from "./Project3";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>useState Hook: Demo</h1>
      <UserForm />
      <Counter />
      <ToggleText />
    </>
  );
}

export default App;
