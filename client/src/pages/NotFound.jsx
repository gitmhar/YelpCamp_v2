import { Box, Container, Typography } from "@mui/material";

export default function NotFound() {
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
