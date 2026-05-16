import "./App.css";
import SayHello from "./hello";
import CheckAge from "./checkAge";

function App() {
  return (
    <>
      <SayHello name="Shreya" role="SDE-2" company="Microsoft" />
      <CheckAge age={25} />
    </>
  );
}

export default App;
