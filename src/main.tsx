import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "@fontsource-variable/rubik";
import "@fontsource-variable/encode-sans/wdth.css";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/sidebar.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
