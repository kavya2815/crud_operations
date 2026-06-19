import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

const isAuth = () => {
  return localStorage.getItem("token") ? true : false;
};

// =========================
// PROTECTED ROUTE
// =========================
const PrivateRoute = ({ children }) => {
  return isAuth() ? children : <Navigate to="/login" />;
};

const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

        {/* DEFAULT */}
        <Route
          path="/"
          element={<Navigate to="/login" />}
        />

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;