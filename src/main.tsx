import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { redirectToHomeIfNeeded } from "@/lib/redirect-to-home";
import App from "./App";
import "./index.css";

redirectToHomeIfNeeded();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
