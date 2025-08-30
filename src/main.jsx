import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App";
import AdminApp from "./AdminApp";
import AdminLogin from "./components/AdminLogin";
import "./i18n";  // اضافه کن

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/app" element={<AdminApp />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
