import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Login from '../pages/auth/Login.jsx';
import Register from '../pages/auth/Register.jsx';
import Cabinet from '../pages/user/Cabinet.jsx';
import NewRequest from '../pages/user/NewRequest.jsx';
import Admin from '../pages/admin/Admin.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/cabinet" element={<Cabinet />} />
      <Route path="/request" element={<NewRequest />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
