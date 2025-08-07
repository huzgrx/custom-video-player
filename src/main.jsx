import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@material-tailwind/react";
import { MaterialTailwindControllerProvider } from "@/context";
import { ToastContainer } from "react-toastify";
import './styles/global.css'; // Import the global CSS file

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider>
      <MaterialTailwindControllerProvider>
        <ToastContainer className={"z-[999999]"} />
        <App />
      </MaterialTailwindControllerProvider>
    </ThemeProvider>
  </BrowserRouter>
);
