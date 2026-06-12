import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./i18n";
import 'bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.min.css'
import "./styles/index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>
);