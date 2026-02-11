import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
  CircularProgress,
  Avatar,
} from "@mui/material";
import { LockOutlined } from "@mui/icons-material";
import { useState, useEffect, useContext } from "react";
import { userLogin } from "../../api/auth";
import { useNavigate, Link } from "react-router-dom";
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
      toast.error(error.response?.data?.message || "Something went wrong!", { id: "api-error" });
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
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
          }}
        >
          <Typography
            variant="h4"
            component="h1"
            sx={{ mb: 3, fontWeight: 700, color: "#e0e7ff" }}
          >
            Welcome Back!
          </Typography>
          <Box
            component="form"
            onSubmit={handleLogin}
            noValidate
            sx={{ width: "100%" }}
          >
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
                sx={{
                  // 1. Root container (Border radius)
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    // Color of the border when NOT focused
                    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.23)" },
                    // Color of the border when HOVERED
                    "&:hover fieldset": { borderColor: "#1976d2" },
                    // Color of the border when FOCUSED
                    "&.Mui-focused fieldset": { borderColor: "#1976d2" },
                  },
                  // 2. The actual text you type
                  "& .MuiInputBase-input": {
                    color: "#e0e7ff",
                  },
                  // 3. The label color (Default state)
                  "& .MuiInputLabel-root": {
                    color: "text.secondary",
                  },
                  // 4. The label color (When focused/active)
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#1976d2",
                  },
                }}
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
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.23)" },
                    "&:hover fieldset": { borderColor: "#1976d2" },
                    "&.Mui-focused fieldset": { borderColor: "#1976d2"},
                  },
                  "& .MuiInputBase-input": {
                    color: "#e0e7ff",
                  },
                  "& .MuiInputLabel-root": {
                    color: "text.secondary",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#1976d2",
                  },
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isLoading}
                sx={{
                  mt: 1,
                  py: 1.5,
                  borderRadius: "8px",
                  fontSize: "1rem",
                  fontWeight: "bold",
                  textTransform: "none", // Avoid the Android look
                  boxShadow: "0 4px 14px 0 rgba(0,118,255,0.39)",
                }}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Login"
                )}
              </Button>
              <Typography
                variant="body2"
                align="center"
                sx={{ color: "text.secondary" }}
              >
                Don't have an account?{" "}
                <Link
                  to="/registration"
                  style={{
                    color: "#d35400",
                    fontWeight: "bold",
                    textDecoration: "none",
                  }}
                >
                  Sign Up
                </Link>
              </Typography>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
