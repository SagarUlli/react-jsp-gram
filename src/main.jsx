import React from "react";
import ReactDOM from "react-dom/client";
// Bootstrap first, so the app's own stylesheets can override it
import "bootstrap/dist/css/bootstrap.min.css";
import App from "./App";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
