import { useState } from "react";
import "./Form.css";

export default function UserForm() {
  const [input, setInput] = useState("");

  return (
    <div id="form-container">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          document.getElementById("submitted").innerText =
            `Submitted Text: ${input}`;
          setTimeout(() => {
            setInput("");
            document.getElementById("submitted").innerText = "";
          }, 3000);
        }}
      >
        <p>Enter Text:</p>
        <input
          type="text"
          placeholder="Your text goes"
          onChange={(e) => {
            setInput(e.target.value);
          }}
          required
        />
        <p>{input}</p>
        <button type="submit" className="form-submit">
          Submit
        </button>
        <p id="submitted"></p>
      </form>
    </div>
  );
}
