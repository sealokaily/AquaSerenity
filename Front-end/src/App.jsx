import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Registration/Login";
import CreateAccount from "./Registration/CreateAccount";
import ForgetPasswordPage from "./Registration/ForgetPasswordPage";
import ChangePasswordPage from "./Registration/ChangePasswordPage";
import MainLayout from "./MainLayout/MainLayout";

import ServicesPage from "./Services/ServicePage";
import Checkout from "./CheckoutPayment/Checkout/Checkout";
import Profile from "./Profile/Profile";

/** -----------------------------------------
 *  HARD-CODED ROLE FOR QUICK TESTING
 *  Change this to "admin" or "user" and reload.
 *  No UI, no localStorage, no context.
 * ----------------------------------------- */
const ROLE = "user"; // <- change to "admin" to test admin flow

/** Minimal placeholder; replace with your real Dashboard page if you have one */
function AdminDashboard() {
  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ color: "#5563a3", fontWeight: 900 }}>Admin Dashboard</h1>
      <p>Admin-only area (demo placeholder).</p>
    </div>
  );
}

/** Landing chooses start page by ROLE */
function RoleLanding() {
  return <Navigate to={ROLE === "admin" ? "/dashboard" : "/services"} replace />;
}

function InnerApp() {
  return (
    <Routes>
      {/* Auth pages (outside layout) */}
      <Route path="/login" element={<Login />} />
      <Route path="/create-account" element={<CreateAccount />} />
      <Route path="/forgot-password" element={<ForgetPasswordPage />} />
      <Route path="/change-password" element={<ChangePasswordPage />} />

      {/* Main app (both roles share MainLayout) */}
      <Route path="/" element={<MainLayout />}>
        {/* landing */}
        <Route index element={<RoleLanding />} />

        {/* Shared */}
        <Route path="services" element={<ServicesPage />} />
        <Route path="checkout" element={<Checkout />} />

        {/* User-only: Profile (visual-only gate) */}
        <Route
          path="profile"
          element={ROLE === "user" ? <Profile /> : <Navigate to="/dashboard" replace />}
        />

        {/* Admin-only: Dashboard (visual-only gate) */}
        <Route
          path="dashboard"
          element={ROLE === "admin" ? <AdminDashboard /> : <Navigate to="/services" replace />}
        />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <Router>
      <InnerApp />
    </Router>
  );
}
