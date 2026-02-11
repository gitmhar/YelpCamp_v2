import {
  Container,
  Box,
  Paper,
  Stack,
  TextField,
  FormControl,
  OutlinedInput,
  InputLabel,
  InputAdornment,
  Button,
  Typography,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useContext, useEffect, useState } from "react";
import { createNewCampgrounds } from "../../api/campgrounds";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import ImageUpload from "../../components/ImageUpload";
import { AuthContext } from "../../contexts/AuthContext";

export default function NewCampground() {
  const { currentUser, loading } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    images: [],
    price: 0,
    description: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState({});
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    document.title="New Campground | YelpCamp"
    if (loading) return;

    if (!currentUser) {
      toast.error("You must be logged in to create a new campground!");
      navigate("/login");
    }
  }, [currentUser, loading, navigate]);

  const validation = () => {
    let tempErrors = {};
    const requiredFields = ["title", "location", "images", "description"];

    requiredFields.forEach((field) => {
      if (!formData[field] || String(formData[field]).trim() === "") {
        tempErrors[field] = `This ${field} is required`;
      }
    });

    if (
      formData.price !== undefined &&
      (formData.price <= 0 || isNaN(formData.price))
    ) {
      tempErrors.price = "Price must be a positive number";
    }

    setError(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error[name]) {
      setError((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isValid = validation();
    if (!isValid || isLoading) return;
    setIsLoading(true);
    try {
      const newCamp = await createNewCampgrounds(formData);
      toast.success("Campground successfully created!");
      navigate(`/campgrounds/${newCamp._id}`);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to create campground. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (loading || isLoading) {
    return <CircularProgress />;
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        component={Link}
        to="/campgrounds"
        sx={{ mb: 2, color: "text.secondary" }}
      >
        Back to Index
      </Button>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: "100%", borderRadius: 2 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            Add a new Campground
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Stack spacing={3}>
              <TextField
                id="outlined-adornment-amount"
                name="title"
                value={formData.title}
                label="Title"
                onChange={handleChange}
                error={Boolean(error?.title)}
                helperText={error?.title}
              />
              <TextField
                id="outlined-adornment-amount"
                name="location"
                value={formData.location}
                label="Location"
                onChange={handleChange}
                error={Boolean(error?.location)}
                helperText={error?.location}
              />
              <ImageUpload
                error={Boolean(error?.images)}
                helperText={error?.images}
                onChange={(file) =>
                  setFormData((prev) => ({ ...prev, images: file }))
                }
              />
              <FormControl fullWidth sx={{ m: 1 }}>
                <InputLabel htmlFor="outlined-adornment-amount">
                  Price
                </InputLabel>
                <OutlinedInput
                  id="outlined-adornment-amount"
                  startAdornment={
                    <InputAdornment position="start">$</InputAdornment>
                  }
                  label="Price"
                  name="price"
                  onChange={handleChange}
                  value={formData.price}
                  error={Boolean(error?.price)}
                  helperText={error?.price}
                />
              </FormControl>
              <TextField
                id="outlined-multiline-static"
                label="Description"
                name="description"
                multiline
                rows={4}
                variant="outlined"
                onChange={handleChange}
                value={formData.description}
                error={Boolean(error?.description)}
                helperText={error?.description}
              />
              <Button
                type="submit"
                size="medium"
                color="error"
                variant="outlined"
              >
                Submit
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}
