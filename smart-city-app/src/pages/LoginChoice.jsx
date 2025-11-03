// src/pages/LoginChoice.jsx
import React from "react";
import { Box, Button, Typography, Container } from "@mui/material";
import { Link } from "react-router-dom";

export default function LoginChoice() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #2196f3, #21cbf3)",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <Container>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          Choose Login Type
        </Typography>
        <Typography variant="h6" sx={{ mb: 4 }}>
          Please select whether you are a user or an admin.
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center", gap: 3 }}>
          <Button
            variant="contained"
            component={Link}
            to="/user-login"
            sx={{
              backgroundColor: "#fff",
              color: "#1976d2",
              fontWeight: 600,
              "&:hover": { backgroundColor: "#f5f5f5" },
            }}
          >
            User Login
          </Button>
          <Button
            variant="outlined"
            component={Link}
            to="/admin-login"
            sx={{
              borderColor: "#fff",
              color: "#fff",
              fontWeight: 600,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
            }}
          >
            Admin Login
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
