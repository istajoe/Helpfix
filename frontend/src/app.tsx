import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Register from "./pages/register/register_form";
import VendorList from "./pages/vendor/vendorList";
import Login from "./pages/login/login";
import Dashboard from "./pages/dashboard";
import "./styles/App.css";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/vendors" element={<VendorList />} />{" "}
      {/* main vendor page */}
      <Route path="*" element={<div>404 Not Found</div>} />
    </Routes>
  );
};

export default App;
