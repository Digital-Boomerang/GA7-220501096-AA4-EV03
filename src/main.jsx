import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App.jsx";

import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "bootstrap-icons/font/bootstrap-icons.css";

import "./styles/estilos.css";
import "./styles/formularios_tablas.css";
import "./styles/Global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
