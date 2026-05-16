import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Logo from "./logos";

function Greeting() {
  return <h1>Hello. This is my first React Component!</h1>;
}

function App() {
  return (
    <>
      <Greeting />
      <Logo />
    </>
  );
}

export default App;
