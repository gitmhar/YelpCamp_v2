import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { updateCampground, fetchCampgroundId } from "../../api/campgrounds";
import { toast } from "react-hot-toast";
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
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Grid,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ImageUpload from "../../components/ImageUpload";
import { AuthContext } from "../../contexts/AuthContext";

export default function CampgroundEdit() {
  const { currentUser, loading } = useContext(AuthContext);
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: "",
    location: "",
    images: [],
    newImages: [],
    price: 0,
    description: "",
  });
  const [deleteImages, setDeleteImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Edit Campground | YelpCamp"
    let isMounted = true;
    const fetchData = async () => {
      if (loading) return;

      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchCampgroundId(id);
        if (isMounted) {
          const isAuthor =
            currentUser &&
            String(data.author._id || data.author) === String(currentUser.id);

          if (!isAuthor) {
            toast.error("You do not have permission to edit this campground!");
            return navigate(`/campgrounds/${id}`);
          }
          setFormData(data);
        }
      } catch (err) {
        const message =
          err.response?.data?.message || "Failed to load campground data";
        toast.error(message);
        setError(message);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    fetchData();

    return () => {
      isMounted = false;
    };
  }, [id, currentUser, loading, navigate]);

  const validation = () => {
    let tempErrors = {};
    const requiredFields = ["title", "location", "description"];

    requiredFields.forEach((field) => {
      if (!formData[field] || String(formData[field]).trim() === "") {
        tempErrors[field] = `The ${field} is required`;
      }
    });

    if (formData.images.length === 0 && formData.images.length === 0) {
      tempErrors.images = "At least one image is required";
    }

    if (
      formData.price !== undefined &&
      (formData.price <= 0 || isNaN(formData.price))
    ) {
      tempErrors.price = "Price must be a positive number";
    }

    setError(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const valid = validation();
    if (!valid || isLoading) return;
    setIsLoading(true);

    try {
      const data = {
        title: formData.title,
        location: formData.location,
        images: formData.images,
        newImages: formData.newImages,
        price: formData.price,
        description: formData.description,
        deleteImages,
      };
      const updatedData = await updateCampground(id, data);
      toast.success("Campground updated successfully");
      navigate(`/campgrounds/${updatedData?._id}`);
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to update campground. Please try again",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNewImages = (files) => {
    setFormData((prev) => ({
      ...prev,
      newImages: files,
    }));
  };

  const handleDeleteCheckBox = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setDeleteImages((prev) => [...prev, value]);
    } else {
      setDeleteImages((prev) => prev.filter((filename) => filename !== value));
    }
  };

  if (loading || isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4, mt: 4, mb: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        component={Link}
        to={`/campgrounds/${id}`}
        sx={{ mb: 2, color: "text.secondary" }}
      >
        Back to Index
      </Button>
      <Grid
        container
        spacing={4}
        alignItems="flex-start"
        justifyContent="center"
      >
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={3} sx={{ p: 4, width: "100%", borderRadius: 2 }}>
            <Typography variant="h4" component="h1" gutterBottom align="center">
              Edit Campground
            </Typography>
            <Box component="form" onSubmit={handleSubmit}>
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
                  onChange={handleNewImages}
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
                  disabled={isLoading}
                >
                  {isLoading ? "Submitting..." : "Submit"}
                </Button>
              </Stack>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold" }}>
            Current Images
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Check the images you want to remove:
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 2,
              mt: 2,
            }}
          >
            {formData.images.map((img, i) => (
              <Box
                key={img.filename || i}
                sx={{
                  width: { xs: "45%", sm: 150 },
                  textAlign: "center",
                }}
              >
                <Box
                  component="img"
                  src={img.thumbnail || img.url}
                  alt=""
                  sx={{
                    width: "100%",
                    height: 110,
                    objectFit: "cover",
                    borderRadius: 2,
                    mb: 0.5,
                    boxShadow: 2,
                  }}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      size="small"
                      value={img.filename}
                      onChange={handleDeleteCheckBox}
                    />
                  }
                  label="Delete"
                />
              </Box>
            ))}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}
