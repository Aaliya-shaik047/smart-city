import React, { useEffect, useState } from "react";
import {
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  CardActions,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../redux/citySlice";

export default function CityServices() {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.city.favorites);

  const [services, setServices] = useState([
    { id: 1, name: "Garbage Collection", description: "Weekly household waste collection service." },
    { id: 2, name: "Water Supply", description: "24/7 clean water supply for residents." },
    { id: 3, name: "Street Lighting", description: "Automatic street lighting maintenance." },
  ]);

  const [newService, setNewService] = useState({ name: "", description: "" });

  // 🧠 Load persisted favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      const parsed = JSON.parse(saved);
      parsed.forEach((id) => dispatch(addFavorite(id)));
    }
  }, [dispatch]);

  // 💾 Persist favorites to localStorage
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleAddService = () => {
    if (newService.name && newService.description) {
      setServices([...services, { id: services.length + 1, ...newService }]);
      setNewService({ name: "", description: "" });
    }
  };

  const handleToggleFavorite = (id) => {
    if (favorites.includes(id)) dispatch(removeFavorite(id));
    else dispatch(addFavorite(id));
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom align="center" sx={{ mb: 4 }}>
        🌆 Available City Services
      </Typography>

      <Grid container spacing={3}>
        {services.map((service) => (
          <Grid item xs={12} sm={6} md={4} key={service.id}>
            <Card
              sx={{
                backgroundColor: "#f9f9f9",
                borderRadius: 2,
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                transition: "0.3s",
                "&:hover": { transform: "translateY(-5px)" },
              }}
            >
              <CardContent>
                <Typography variant="h6">{service.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {service.description}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  variant={favorites.includes(service.id) ? "contained" : "outlined"}
                  color={favorites.includes(service.id) ? "success" : "primary"}
                  onClick={() => handleToggleFavorite(service.id)}
                  fullWidth
                >
                  {favorites.includes(service.id)
                    ? "Remove from Favorites"
                    : "Add to Favorites"}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" sx={{ mt: 5 }}>
        ➕ Add New Service
      </Typography>
      <TextField
        label="Service Name"
        fullWidth
        margin="normal"
        value={newService.name}
        onChange={(e) => setNewService({ ...newService, name: e.target.value })}
      />
      <TextField
        label="Description"
        fullWidth
        margin="normal"
        value={newService.description}
        onChange={(e) => setNewService({ ...newService, description: e.target.value })}
      />
      <Button variant="contained" onClick={handleAddService}>
        Add Service
      </Button>
    </Box>
  );
}
