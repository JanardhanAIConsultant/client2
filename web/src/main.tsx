import { PlatformApp } from "@cohort/ui";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PlatformApp title="client2">{/* client-specific content goes here */}</PlatformApp>
  </StrictMode>,
);
