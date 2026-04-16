import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SmbSolutions } from "./screens/SmbSolutions";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <SmbSolutions />
  </StrictMode>,
);
