import React from "react";
import { Routes, Route } from "react-router-dom";

import Login from "../../Registration/Login";
import CreateAccount from "../../Registration/CreateAccount";
import ForgetPasswordPage from "../../Registration/ForgetPasswordPage"; 
import ChangePasswordPage from "../../Registration/ChangePasswordPage"; 

const AuthenticationRoutes = ({ onAuthSuccess }) => (
  <Routes>
    <Route path="login" element={<Login onAuthSuccess={onAuthSuccess} />} />
    <Route path="create-account" element={<CreateAccount />} />
    <Route path="forgot-password" element={<ForgetPasswordPage />} />
    <Route path="change-password" element={<ChangePasswordPage />} />
  </Routes>
);

export default AuthenticationRoutes;
