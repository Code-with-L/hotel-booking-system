/**
 * App entry point. The prerendered shell stays visible until the client tree
 * actually renders its layout (lazy route modules resolve asynchronously), so
 * visitors never see a blank frame or a duplicated page.
 * (Hydrating React Router's lazy routes synchronously is impossible — the lazy
 * modules are async — so hydrateRoot would mismatch and duplicate the tree.)
 */
import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./app/App.jsx";

function ClientApp() {
  useEffect(() => {
    const shell = document.getElementById("root");
    const app = document.getElementById("app");
    if (!shell || !app) return undefined;
    const ready = () => Boolean(app.querySelector("main, .admin__main"));
    if (ready()) {
      shell.remove();
      return undefined;
    }
    const obs = new MutationObserver(() => {
      if (ready()) {
        obs.disconnect();
        shell.remove();
      }
    });
    obs.observe(app, { childList: true, subtree: true });
    return () => obs.disconnect();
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
