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
import { useNavigate, Link } from "react-router-dom";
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
      toast.success(`Welcome to YelpCamp, ${userData.username}!`);
      navigate(`/campgrounds`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Unable to create an account. Please try again later!",
        { id: "api-error" },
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
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url("https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1600&q=80")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={0}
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
            sx={{ mb: 1, fontWeight: 800, color: "#e0e7ff" }}
          >
            Join Us
          </Typography>
          <Typography
            variant="body2"
            sx={{ mb: 3, color: "#e0e7ff", textAlign: "center" }}
          >
            Start your adventure and share your favorite spots with the world.
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ width: "100%" }}
          >
            <Stack spacing={2}>
              <TextField
                required
                fullWidth
                label="Email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                sx={{
                  // 1. Root container (Border radius)
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    // Color of the border when NOT focused
                    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.23)" },
                    // Color of the border when HOVERED
                    "&:hover fieldset": { borderColor: "#d35400" },
                    // Color of the border when FOCUSED
                    "&.Mui-focused fieldset": { borderColor: "#d35400" },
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
                    color: "#d35400",
                  },
                }}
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
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.23)" },
                    "&:hover fieldset": { borderColor: "#d35400" },
                    "&.Mui-focused fieldset": { borderColor: "#d35400" },
                  },
                  "& .MuiInputBase-input": {
                    color: "#e0e7ff",
                  },
                  "& .MuiInputLabel-root": {
                    color: "text.secondary",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#d35400",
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
                value={formData.password}
                onChange={handleChange}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "10px",
                    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.23)" },
                    "&:hover fieldset": { borderColor: "#d35400" },
                    "&.Mui-focused fieldset": { borderColor: "#d35400" },
                  },
                  "& .MuiInputBase-input": {
                    color: "#e0e7ff",
                  },
                  "& .MuiInputLabel-root": {
                    color: "text.secondary",
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "#d35400",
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
                  mt: 2,
                  py: 1.5,
                  borderRadius: "10px",
                  backgroundColor: "#d35400", // Earthy orange
                  fontWeight: "bold",
                  textTransform: "none",
                  fontSize: "1.1rem",
                  "&:hover": {
                    backgroundColor: "#e67e22",
                  },
                }}
              >
                {isLoading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Create Account"
                )}
              </Button>
              <Typography
                variant="body2"
                align="center"
                sx={{ mt: 2, color: "text.secondary" }}
              >
                Already a member?{" "}
                <Link
                  to="/login"
                  style={{
                    color: "#1976d2",
                    fontWeight: "bold",
                    textDecoration: "none",
                  }}
                >
                  Sign In
                </Link>
              </Typography>
            </Stack>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
