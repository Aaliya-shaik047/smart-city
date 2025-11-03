import React from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #1e88e5, #42a5f5, #80d6ff)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        color: "#fff",
        textAlign: "center",
        overflowX: "hidden",
        px: 2,
      }}
    >
      {/* Hero Section */}
      <Container
        maxWidth="md"
        sx={{
          mt: { xs: 10, md: 15 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography
          variant="h2"
          fontWeight={700}
          gutterBottom
          sx={{
            fontSize: { xs: "2.5rem", md: "3.5rem" },
            textShadow: "2px 2px 10px rgba(0,0,0,0.2)",
          }}
        >
          Welcome to Smart City Portal
        </Typography>
        <Typography
          variant="h6"
          sx={{
            mb: 4,
            fontSize: { xs: "1rem", md: "1.25rem" },
            opacity: 0.9,
          }}
        >
          Empowering citizens with technology — connect, report, and improve city life.
        </Typography>

        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", justifyContent: "center" }}>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/login/user"
            sx={{
              backgroundColor: "#fff",
              color: "#1976d2",
              fontWeight: 600,
              borderRadius: "30px",
              px: 4,
              py: 1.2,
              textTransform: "none",
              "&:hover": { backgroundColor: "#f5f5f5", transform: "scale(1.05)" },
              transition: "all 0.3s ease",
            }}
          >
            Get Started
          </Button>

          <Button
            variant="outlined"
            size="large"
            component={Link}
            to="/services"
            sx={{
              borderColor: "#fff",
              color: "#fff",
              fontWeight: 600,
              borderRadius: "30px",
              px: 4,
              py: 1.2,
              textTransform: "none",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.15)", transform: "scale(1.05)" },
              transition: "all 0.3s ease",
            }}
          >
            Explore Services
          </Button>
        </Box>
      </Container>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ mt: 12, mb: 10 }}>
        <Typography
          variant="h4"
          fontWeight={600}
          gutterBottom
          sx={{ color: "#fff", textShadow: "1px 1px 8px rgba(0,0,0,0.2)" }}
        >
          Smart City Features
        </Typography>

        <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
          {[
            {
              title: "File Complaints",
              desc: "Quickly report city issues such as waste, roads, or lighting problems.",
              img: "https://cdn-icons-png.flaticon.com/512/190/190411.png",
            },
            {
              title: "Track Services",
              desc: "View and track essential city services in real time.",
              img: "https://cdn-icons-png.flaticon.com/512/3209/3209265.png",
            },
            {
              title: "Admin Dashboard",
              desc: "City officials can monitor and resolve complaints efficiently.",
              img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
            },
          ].map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  borderRadius: 4,
                  textAlign: "center",
                  color: "#fff",
                  height: "100%",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  alt={feature.title}
                  height="120"
                  image={feature.img}
                  sx={{
                    objectFit: "contain",
                    width: 100,
                    mx: "auto",
                    mt: 2,
                    filter: "drop-shadow(0 0 8px rgba(255,255,255,0.6))",
                  }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight={600}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1, opacity: 0.9 }}>
                    {feature.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Footer */}
      <Box sx={{ mb: 3, opacity: 0.9 }}>
        <Typography variant="body2">
          © {new Date().getFullYear()} Smart City Project | Built with ❤️ using React & MUI
        </Typography>
      </Box>
    </Box>
  );
}
