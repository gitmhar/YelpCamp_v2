import { Box, Container, Typography } from "@mui/material";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    document.title="Page doesnt exist" 
  })
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          mt: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Typography variant="h2">404 Page Not Found!</Typography>
      </Box>
    </Container>
  );
}
