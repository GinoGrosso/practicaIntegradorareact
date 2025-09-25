import React from "react";
import ReactDOM from "react-dom/client";
import ContadorClase from "./ContadorClase";
import ContadorFuncional from "./ContadorFuncional";

function App() {
  return (
    <div>
      <h2>Contador Clase</h2>
      <ContadorClase />

      <h2>Contador Funcional</h2>
      <ContadorFuncional />
    </div>
  );
}

// ReactDOM.createRoot en React 18
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
