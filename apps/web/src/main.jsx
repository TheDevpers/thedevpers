import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import { initHeaderColours } from "./lib/headerColours.js";
import "./styles/index.css";

// the icon's address is relative: fix it now, before the address of the page changes
const icon = document.querySelector('link[rel="icon"]');
icon.href = String(icon.href);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

initHeaderColours();
