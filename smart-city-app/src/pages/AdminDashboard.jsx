import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  Divider,
  Button,
  Chip,
} from "@mui/material";

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState(
    JSON.parse(localStorage.getItem("complaints")) || []
  );

  useEffect(() => {
    localStorage.setItem("complaints", JSON.stringify(complaints));
  }, [complaints]);

  const handleResolve = (id) => {
    const updatedComplaints = complaints.map((c) =>
      c.id === id ? { ...c, resolved: true, resolvedAt: new Date().toLocaleString() } : c
    );
    setComplaints(updatedComplaints);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Registered Complaints
      </Typography>

      {complaints.length === 0 ? (
        <Typography>No complaints have been registered yet.</Typography>
      ) : (
        <List>
          {complaints.map((c) => (
            <React.Fragment key={c.id}>
              <ListItem
                alignItems="flex-start"
                sx={{
                  bgcolor: c.resolved ? "#f1f1f1" : "white",
                  borderRadius: 2,
                  mb: 2,
                }}
              >
                <ListItemText
                  primary={
                    <>
                      {c.text}
                      {c.resolved && (
                        <Chip
                          label="Resolved"
                          color="success"
                          size="small"
                          sx={{ ml: 1 }}
                        />
                      )}
                    </>
                  }
                  secondary={
                    <>
                      Submitted by: {c.user} <br />
                      Date: {c.date}
                      {c.resolved && (
                        <>
                          <br />
                          Resolved at: {c.resolvedAt}
                        </>
                      )}
                    </>
                  }
                />
                {!c.resolved && (
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => handleResolve(c.id)}
                  >
                    Mark as Resolved
                  </Button>
                )}
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      )}
    </Box>
  );
}
