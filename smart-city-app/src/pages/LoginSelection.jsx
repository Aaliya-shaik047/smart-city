import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function LoginSelection() {
  return (
    <Box
      sx={{
        textAlign: "center",
        mt: 10,
        color: "#333",
      }}
    >
      <Typography variant="h4" gutterBottom>
        Choose Login Type
      </Typography>
      <Box sx={{ display: "flex", justifyContent: "center", gap: 3, mt: 4 }}>
        <Button
          variant="contained"
          color="primary"
          component={Link}
          to="/login/user"
          sx={{ px: 4, py: 1.5, borderRadius: "30px", textTransform: "none" }}
        >
          User Login
        </Button>
        <Button
          variant="outlined"
          color="primary"
          component={Link}
          to="/login/admin"
          sx={{ px: 4, py: 1.5, borderRadius: "30px", textTransform: "none" }}
        >
          Admin Login
        </Button>
      </Box>
    </Box>
  );
}
