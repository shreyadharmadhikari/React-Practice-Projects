import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import PackingList from "./PackingList";
import ProfileCards from "./ProfileCards";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Rendering Lists Demo</h2>
      <PackingList />
      <ProfileCards />
    </>
  );
}

export default App;
