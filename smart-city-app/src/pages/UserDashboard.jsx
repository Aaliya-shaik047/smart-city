import React, { useState } from "react";
import { Box, Typography, TextField, Button, List, ListItem } from "@mui/material";

export default function UserDashboard() {
  const [complaint, setComplaint] = useState("");
  const [complaints, setComplaints] = useState(
    JSON.parse(localStorage.getItem("complaints")) || []
  );

  const username = localStorage.getItem("username");

  const handleSubmit = () => {
    if (!complaint.trim()) {
      alert("Please enter a complaint");
      return;
    }

    const newComplaints = [
      ...complaints,
      {
        id: Date.now(),
        text: complaint,
        user: username,
        date: new Date().toLocaleString(),
      },
    ];

    setComplaints(newComplaints);
    localStorage.setItem("complaints", JSON.stringify(newComplaints));
    setComplaint("");
    alert("Complaint submitted successfully!");
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        File a Complaint
      </Typography>
      <TextField
        fullWidth
        label="Enter your complaint"
        value={complaint}
        onChange={(e) => setComplaint(e.target.value)}
        sx={{ mb: 2 }}
      />
      <Button variant="contained" onClick={handleSubmit}>
        Submit
      </Button>

      <Typography variant="h6" sx={{ mt: 3 }}>
        Your Complaints
      </Typography>
      <List>
        {complaints
          .filter((c) => c.user === username)
          .map((c) => (
            <ListItem key={c.id}>
              {c.text} — <i>{c.date}</i>
            </ListItem>
          ))}
      </List>
    </Box>
  );
}
