import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CityServices from "./pages/CityServices";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import AdminLogin from "./pages/AdminLogin";
import UserLogin from "./pages/UserLogin";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { CssBaseline, Container } from "@mui/material";

export default function App() {
  return (
    <>
      <CssBaseline />
      <Navbar />
      <Container sx={{ mt: 3, mb: 6 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<CityServices />} />
          <Route path="/login/user" element={<UserLogin />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
      </Container>
      <Footer />
    </>
  );
}
