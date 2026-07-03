import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; 
import "bootstrap/dist/js/bootstrap.bundle.js";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./index.css";
import App from "./App.jsx";
import "./App.css";
import "./responsive.css";
import Sidebar_Provider from "./context/Sidebar_Context.jsx";
import LgToggleSidebar_provider from "./context/LgToggleSidebar_Context.jsx";
import LayoutChangeProvider from "./context/LayoutChange.jsx";

createRoot(document.getElementById("root")).render(
    <Sidebar_Provider>
      <LgToggleSidebar_provider>
        <LayoutChangeProvider>
        <App />
        </LayoutChangeProvider>
      </LgToggleSidebar_provider>
    </Sidebar_Provider>
);
