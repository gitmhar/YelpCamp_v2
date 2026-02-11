import {
  Container,
  Grid,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Divider,
  Button,
  Box,
  Paper,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useState, useEffect, useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { deleteCampground, fetchCampgroundId } from "../../api/campgrounds";
import { deleteReview, editReview } from "../../api/reviews";
import { AuthContext } from "../../contexts/AuthContext";
import { Alert, CircularProgress, IconButton } from "@mui/material";
import Map from "../../components/Map";
import ReviewForm from "../../components/reviews-component/ReviewForm";
import ReviewCards from "../../components/reviews-component/ReviewCards";
import ConfirmModal from "../../components/ConfirmModal";

export default function CampgroundShow() {
  const { id } = useParams();
  const [campground, setCampground] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (campground && campground.title) {
      document.title = `${campground.title} | YelpCamp`;
    } else {
      document.title = "Loading Campground... | YelpCamp";
    }
    return () => {
      document.title = "YelpCamp";
    };
  }, [campground]);

  const loadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchCampgroundId(id);
      setCampground(data);
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to load campground.";
      setError(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleDeletion = async () => {
    try {
      await deleteCampground(id);
      toast.success("Campground deleted success");
      navigate("/campgrounds");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Failed to delete campground. Please try again",
      );
    }
  };

  const handleEditReview = async (reviewId, review) => {
    try {
      const response = await editReview(id, reviewId, review);
      setCampground((prev) => ({
        ...prev,
        reviews: prev.reviews.map((rev) =>
          rev.id === reviewId ? { ...rev, ...response.data } : rev,
        ),
      }));
      toast.success("Review updated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to update review. Please try again",
        error,
      );
    }
  };

  const handleDeleteReview = async (reviewId) => {
    try {
      await deleteReview(id, reviewId);

      setCampground((prev) => ({
        ...prev,
        reviews: prev.reviews.filter((rev) => rev.id !== reviewId),
      }));

      toast.success("Review deleted successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete review. Please try again",
      );
    }
  };

  if (isLoading) {
    return <CircularProgress />;
  }
  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }
  if (!campground) return <div>Loading...</div>;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        component={Link}
        to="/campgrounds"
        sx={{ mb: 2, color: "text.secondary" }}
      >
        Back to Index
      </Button>
      <Grid container spacing={2} sx={{ mt: 2 }} justifyContent="center">
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ width: "100%" }}>
            <Box
              sx={{
                width: "100%",
                overflow: "hidden",
              }}
            >
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={0}
                slidesPerView={1}
                navigation={campground.images.length > 1}
                pagination={
                  campground.images.length > 1 ? { clickable: true } : false
                }
                loop={true}
                style={{
                  "--swiper-navigation-color": "#fff",
                  "--swiper-pagination-color": "#fff",
                }}
              >
                {campground.images.map((img, i) => (
                  <SwiperSlide key={i}>
                    <CardMedia
                      component="img"
                      image={img.url}
                      title={campground.title}
                      sx={{
                        objectFit: "cover",
                        objectPosition: "center",
                        height: { xs: 250, md: 350 },
                      }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
            <CardContent>
              <Typography gutterBottom variant="h6">
                {campground.title}
              </Typography>
              <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
                {campground.location}
              </Typography>
              <Divider sx={{ my: 1, mx: -2 }} />
              <Typography variant="subtitle2" sx={{ wordBreak: "break-word" }}>
                {campground.description}
              </Typography>
              <Divider sx={{ my: 1, mx: -2 }} />
              <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
                Posted by: {campground.author.username}
                <Divider sx={{ my: 1, mx: -2 }} />
              </Typography>
              <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>
                ${campground.price}/night
              </Typography>
            </CardContent>
            <Divider sx={{ mt: -1 }} />
            {currentUser && campground.author._id === currentUser.id && (
              <CardActions>
                <Button
                  size="small"
                  color="secondary"
                  variant="contained"
                  component={Link}
                  to={`/campgrounds/${id}/edit`}
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  color="error"
                  variant="outlined"
                  onClick={() => setOpenDeleteModal(true)}
                  disabled={isLoading}
                >
                  {isLoading ? "Deleting..." : "Delete"}
                </Button>
              </CardActions>
            )}
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Box>
            <Paper
              elevation={3}
              sx={{ height: 300, borderRadius: 2, overflow: "hidden" }}
            >
              <Map
                coordinates={campground.geometry?.coordinates}
                title={campground.title}
                location={campground.location}
              />
            </Paper>
          </Box>
          <Box sx={{ mt: 3 }}>
            <ReviewForm campgroundId={id} onReviewAdded={loadData} />
            <Typography variant="h5" sx={{ my: 2 }}>
              Reviews:
            </Typography>
            {campground.reviews.length > 0 ? (
              <ReviewCards
                reviews={campground.reviews}
                onDelete={handleDeleteReview}
                onEdit={handleEditReview}
              />
            ) : (
              <Paper
                variant="outlined"
                sx={{ p: 3, textAlign: "center", bgcolor: "grey.50" }}
              >
                <Typography color="text.secondary">
                  No reviews yet. Let them know what you think!
                </Typography>
              </Paper>
            )}
          </Box>
        </Grid>
        {/* Modal */}
        <ConfirmModal
          open={openDeleteModal}
          onClose={() => setOpenDeleteModal(false)}
          onConfirm={handleDeletion}
          title="Delete Campground?"
          message="This action is permanent. All photos and reviews for this campground will be lost!"
        />
      </Grid>
    </Container>
  );
}
