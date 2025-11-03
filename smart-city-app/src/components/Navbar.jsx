import React from "react";
import { AppBar, Toolbar, Typography, Button, IconButton, Box } from "@mui/material";
import { Link } from "react-router-dom";
import { useThemeContext } from "../context/ThemeContext";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";

export default function Navbar() {
  const { mode, toggleMode } = useThemeContext();

  return (
    <AppBar
      position="sticky"
      sx={{
        py: 1,
        background:
          mode === "dark"
            ? "linear-gradient(to right, #212121, #424242)"
            : "linear-gradient(to right, #1976d2, #42a5f5)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
      }}
    >
      <Toolbar>
        {/* Logo / Title */}
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            fontWeight: 700,
            letterSpacing: 0.5,
            color: "#fff",
            textDecoration: "none",
          }}
        >
          SmartCity Portal
        </Typography>

        {/* Nav Links */}
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/login/user">
            User Login
          </Button>
          <Button color="inherit" component={Link} to="/login/admin">
            Admin Login
          </Button>
          <Button color="inherit" component={Link} to="/services">
            Services
          </Button>
        </Box>

        {/* Dark Mode Toggle */}
        <IconButton
          sx={{ ml: 2, color: "#fff" }}
          onClick={toggleMode}
          title={mode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {mode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

