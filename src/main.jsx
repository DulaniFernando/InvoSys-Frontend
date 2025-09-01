/**
 * @fileoverview Entry point for the InvoSys React application.
 * Initializes the React root and renders the main App component.
 * @author InvoSys Team
 * @version 1.0.0
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./pages/css/main.css";

/**
 * Creates the React root and renders the main application
 */
createRoot(document.getElementById("root")).render(<App />);
