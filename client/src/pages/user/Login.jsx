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
import { userLogin } from "../../api/auth";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import toast from "react-hot-toast";

export default function Login() {
  const [login, setLogin] = useState({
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

  const handleLogin = async (evt) => {
    evt.preventDefault();
    setIsLoading(true);
    try {
      const payload = {
        username: login.username,
        password: login.password,
      };
      const userData = await userLogin(payload);
      setCurrentUser(userData);
      toast.success(`Welcome back, ${userData.username}!`, {
        icon: "👋",
      });
      navigate("/campgrounds");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (evt) => {
    const { name, value } = evt.target;
    setLogin((prev) => ({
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
            Log In
          </Typography>
          <Box component="form" onSubmit={handleLogin} noValidate>
            <Stack spacing={3}>
              <TextField
                required
                fullWidth
                name="username"
                label="Username"
                type="username"
                autoComplete="username"
                value={login.username}
                onChange={handleChange}
              />
              <TextField
                required
                fullWidth
                name="password"
                label="Password"
                type="password"
                autoComplete="current-password"
                value={login.password}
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
                  "Login"
                )}
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
