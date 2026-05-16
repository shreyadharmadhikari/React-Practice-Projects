import { useState } from "react";

export default function ToggleText() {
  const [textVisibility, setTextVisibility] = useState(false);

  return (
    <div className="textToggle">
      <h2 className={textVisibility ? "hidden" : "visible"}>
        Welcome to React!
      </h2>
      <p className={textVisibility ? "hidden" : "visible"}>
        React is in demand, modern JS library, which i am willing to learn
        properly, to get a job as a frontend developer.
      </p>
      <button
        onClick={() => {
          setTextVisibility(!textVisibility);
        }}
      >
        {textVisibility ? "Show" : "Hide"} Text
      </button>
    </div>
  );
}
