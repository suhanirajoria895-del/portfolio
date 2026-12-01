import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import CaseStudy from "./CaseStudy.jsx";
import "./case.css";
import "./flow.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CaseStudy />
  </StrictMode>
);
