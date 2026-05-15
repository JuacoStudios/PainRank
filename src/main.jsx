import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import PainRankTriageApp from "./PainRankTriageApp.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PainRankTriageApp />
  </StrictMode>
);
