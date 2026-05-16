import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./App";

const rootEle = createRoot(document.getElementById("root"));
rootEle.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
