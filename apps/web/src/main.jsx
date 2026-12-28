/**
 * App entry point. The prerendered shell stays in #root until the client tree
 * commits; a layout effect removes it before paint, so visitors never see a
 * blank frame or a duplicated page.
 * (Hydrating React Router's lazy routes synchronously is impossible — the lazy
 * modules are async — so hydrateRoot would mismatch and duplicate the tree.)
 */
import React, { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./app/App.jsx";

function ClientApp() {
  useLayoutEffect(() => {
    document.getElementById("root")?.remove();
  }, []);
  return <App />;
}

const shell = document.getElementById("root");
const container = document.createElement("div");
container.id = "app";
if (shell) shell.after(container);
else document.body.appendChild(container);

createRoot(container).render(
  <React.StrictMode>
    <ClientApp />
  </React.StrictMode>,
);
