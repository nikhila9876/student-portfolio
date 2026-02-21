import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

import { BrowserRouter } from "react-router-dom";

import { ProjectProvider } from "./context/ProjectContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(

  <BrowserRouter>

    <ProjectProvider>

      <AuthProvider>

        <App />

      </AuthProvider>

    </ProjectProvider>

  </BrowserRouter>

);