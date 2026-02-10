import { Box, Container, Typography, Link } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: "auto", // This is the magic that pushes it to the bottom
        backgroundColor: "#1e1e1e", // Deep dark grey
        color: "white",
        textAlign: "center",
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body1" sx={{ fontWeight: 500 }}>
          YelpCamp &copy; {new Date().getFullYear()}
        </Typography>
        <Typography variant="body2" sx={{ color: "#aaa", mt: 1 }}>
          Made with ❤️ for the great outdoors.
        </Typography>
        <Box sx={{ mt: 1 }}>
          <Link
            href="/campgrounds"
            color="inherit"
            sx={{
              mx: 1,
              textDecoration: "none",
              "&:hover": { color: "#9c27b0" },
            }}
          >
            Campgrounds
          </Link>
          <Link
            href="/"
            color="inherit"
            sx={{
              mx: 1,
              textDecoration: "none",
              "&:hover": { color: "#9c27b0" },
            }}
          >
            Home
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
