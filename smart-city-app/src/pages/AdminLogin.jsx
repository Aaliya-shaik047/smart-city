import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [adminUsername, setAdminUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const ADMIN_CREDENTIALS = {
    username: "admin",
    password: "admin123",
  };

  const handleLogin = () => {
    if (
      adminUsername === ADMIN_CREDENTIALS.username &&
      password === ADMIN_CREDENTIALS.password
    ) {
      localStorage.setItem("userType", "admin");
      navigate("/admin-dashboard");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <Box sx={{ p: 3, textAlign: "center", maxWidth: 400, mx: "auto" }}>
      <Typography variant="h5" gutterBottom>
        Admin Login
      </Typography>
      <TextField
        label="Admin Username"
        value={adminUsername}
        onChange={(e) => setAdminUsername(e.target.value)}
        fullWidth
        sx={{ mb: 2 }}
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        fullWidth
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={handleLogin} fullWidth>
        Login
      </Button>
    </Box>
  );
}
