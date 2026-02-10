import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import { useState, useEffect, useContext } from "react";
import { registration } from "../../api/auth";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import { jwtDecode } from "jwt-decode";
import toast from "react-hot-toast";

export default function Registration() {
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });
  const { currentUser, setCurrentUser } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (currentUser) {
      navigate("/campgrounds");
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setIsLoading(true);
    try {
      const data = {
        email: formData.email,
        username: formData.username,
        password: formData.password,
      };
      const userData = await registration(data);
      setCurrentUser(userData);
      toast.success(`Welcome to YelpCamp, ${userData.username}!`)
      navigate(`/campgrounds`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create an account. Please try again later!",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress color="secondary" />
      </Box>
    );
  }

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
        <Paper elevation={3} sx={{ p: 4, width: "100%", borderRadius: 2 }}>
          <Typography variant="h5" component="h1" gutterBottom align="center">
            Create an account
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Stack spacing={3}>
              <TextField
                required
                fullWidth
                label="Email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
              />
              <TextField
                required
                fullWidth
                name="username"
                label="Username"
                type="username"
                autoComplete="username"
                value={formData.username}
                onChange={handleChange}
              />
              <TextField
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                sx={{ mt: 2 }}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Register"
                )}
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
