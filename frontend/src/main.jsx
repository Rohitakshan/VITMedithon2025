import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Home from "./Home";
import PatientPortal from "./PatientPortal";
import DoctorPortal from "./DoctorPortal";

import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/patient" element={<PatientPortal />} />
        <Route path="/doctor" element={<DoctorPortal />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
