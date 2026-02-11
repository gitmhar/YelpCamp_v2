import { Link } from "react-router-dom";
import { Button, Container, Typography, Box } from "@mui/material";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    document.title = "Home | YelpCamp";
  });

  return (
    <Box
      sx={{
        height: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        color: "white",
        margin: 0,
        padding: 0,
      }}
    >
      <Container maxWidth="md">
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{ fontWeight: "bold" }}
        >
          YelpCamp
        </Typography>
        <Typography variant="h5" paragraph sx={{ mb: 4 }}>
          Welcome to YelpCamp! <br />
          Jump in and explore our favorite campgrounds from around the world.
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          size="large"
          component={Link}
          to="/campgrounds"
          sx={{ px: 4, py: 1.5, fontSize: "1.1rem", textTransform: "none" }}
        >
          View Campgrounds
        </Button>
      </Container>
    </Box>
  );
}
