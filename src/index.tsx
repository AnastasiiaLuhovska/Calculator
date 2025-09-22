import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Calculator from "./App";
import { CalculatorProvider } from "./contexts/CalculatorContext";

const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
root.render(
  <React.StrictMode>
    <CalculatorProvider>
      <Calculator />
    </CalculatorProvider>
  </React.StrictMode>
);