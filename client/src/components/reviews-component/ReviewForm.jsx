import { useContext, useState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import StarRating from "./StarRating";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { CircularProgress, Alert } from "@mui/material";
import { createReview } from "../../api/reviews";
import toast from "react-hot-toast";
import { AuthContext } from "../../contexts/AuthContext";
import { Link } from "react-router-dom";

export default function ReviewForm({ campgroundId, onReviewAdded }) {
  const [review, setReview] = useState({
    body: "",
    rating: 0,
  });
  const { currentUser } = useContext(AuthContext);
  const [editData, setEditData] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const validation = () => {
    let tempErrors = {};

    if (!review.body || review.body.trim().length < 5) {
      tempErrors.body =
        "Please tell us your thoughts a bit more (at least 25 characters).";
    }

    if (
      review.rating !== undefined &&
      (review.rating <= 0 || isNaN(review.rating))
    ) {
      tempErrors.rating = "Rating should be greater than 0";
    }

    setError(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    const valid = validation();
    if (!valid || isLoading) return;
    setIsLoading(true);
    try {
      const data = {
        body: review.body,
        rating: review.rating,
      };
      const newReview = await createReview(campgroundId, { review: data });
      setReview({ body: "", rating: 0 });
      toast.success("Review successfully created!");
      onReviewAdded();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to create review. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleStarRating = (newValue) => {
    setReview((prev) => ({
      ...prev,
      rating: newValue,
    }));
    setEditData({ ...editData, rating: newValue });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReview((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (isLoading) {
    return <CircularProgress />;
  }

  if (!currentUser) {
    return (
      <Typography variant="body2" sx={{ my: 3, fontStyle: "italic" }}>
        Please <Link to="/login">login</Link> first to leave a review!
      </Typography>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Typography variant="h4">Leave a Review</Typography>
      <StarRating
        name="rating"
        value={review.rating}
        onRatingChange={handleStarRating}
        error={Boolean(error?.rating)}
      />
      {error?.rating && (
        <Typography color="error" variant="caption" sx={{ display: "block" }}>
          {error.rating}
        </Typography>
      )}
      <TextField
        fullWidth
        multiline
        rows={4}
        name="body"
        value={review.body}
        onChange={handleChange}
        error={Boolean(error?.body)}
        helperText={error?.body}
      />
      <Button type="submit" sx={{ my: 1 }} variant="contained" color="success">
        Submit
      </Button>
    </Box>
  );
}
