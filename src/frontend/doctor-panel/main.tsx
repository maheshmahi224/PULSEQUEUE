import React from "react";
import ReactDOM from "react-dom/client";
import DoctorApp from "./doctorApp";
import "@/index.css";

const rootElement = document.getElementById("root");

if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <DoctorApp />
    </React.StrictMode>
  );
} else {
  console.error("Failed to find the root element");
}
