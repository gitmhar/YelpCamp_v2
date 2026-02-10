import {
  Card,
  CardContent,
  Typography,
  Rating,
  Box,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  Button,
  Divider,
  Stack,
} from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import { useContext, useState } from "react";
import { toast } from "react-hot-toast";
import { formatDistanceToNow } from "date-fns";
import StarRating from "./StarRating";
import { AuthContext } from "../../contexts/AuthContext";

export default function ReviewItem({
  review,
  onDelete,
  onEdit,
}) {
  const [anchorElBtn, setAnchorElBtn] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState({});
  const [editData, setEditData] = useState({
    body: review.body,
    rating: review.rating,
  });
  const { currentUser } = useContext(AuthContext);
  const [selectedReview, setSelectedReview] = useState(null);

  const isAuthor =
    currentUser &&
    (review.author?._id === currentUser.id || review.author === currentUser.id);

  const validation = () => {
    let tempErrors = {};

    if (!editData.body || editData.body.trim().length < 25) {
      tempErrors.body =
        "Please tell us your thoughts a bit more (at least 25 characters).";
    }

    if (
      editData.rating !== undefined &&
      (editData.rating <= 0 || isNaN(editData.rating))
    ) {
      tempErrors.rating = "Rating should be greater than 0";
    }

    setError(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleEdit = () => {
    setIsEditing(true);
    setAnchorElBtn(null);
  };

  const handleDelete = () => {
    onDelete(selectedReview);
    handleCloseBtnMenu();
  };

  const handleOpenBtnMenu = (evt) => {
    setAnchorElBtn(evt.currentTarget);
  };

  const handleCloseBtnMenu = () => {
    setAnchorElBtn(null);
    setSelectedReview(null);
  };

  const handleSave = async () => {
    const isValid = validation();
    if (!isValid) return;

    try {
      await onEdit(review._id, { review: editData });
      setIsEditing(false);
      toast.success("Changes saved!");
    } catch {
      toast.error("Failed to update review");
    }
  };

  const handleCancel = () => {
    setEditData({ body: review.body, rating: review.rating });
    setIsEditing(false);
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        {isEditing ? (
          /* MODE B: THE EDIT FORM */
          <Box>
            <StarRating
              value={editData.rating}
              onRatingChange={(value) =>
                setEditData((prev) => ({ ...prev, rating: value }))
              }
              error={Boolean(error?.rating)}
            />
            {error?.rating && (
              <Typography
                color="error"
                variant="caption"
                sx={{ display: "block" }}
              >
                {error.rating}
              </Typography>
            )}
            <TextField
              fullWidth
              multiline
              rows={3}
              value={editData.body}
              onChange={(e) =>
                setEditData({ ...editData, body: e.target.value })
              }
              sx={{ my: 2 }}
              error={Boolean(error?.body)}
              helperText={error?.body}
            />
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button variant="contained" size="small" onClick={handleSave}>
                Save
              </Button>
              <Button
                variant="outlined"
                size="small"
                color="inherit"
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        ) : (
          /* MODE A: THE VIEW DISPLAY */
          <Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Stack sx={{mt: 1}}>
                <Typography variant="body2">
                  {review.author.username}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {formatDistanceToNow(new Date(review.createdAt), {
                    addSuffix: true,
                  })}
                </Typography>
                <Rating value={review.rating} precision={0.5} readOnly />
              </Stack>
              {isAuthor && (
                <IconButton
                  onClick={(evt) => {
                    handleOpenBtnMenu(evt);
                    setSelectedReview(review._id);
                  }}
                  aria-controls="review-menu"
                  aria-haspopup="true"
                >
                  <MoreHorizIcon />
                </IconButton>
              )}
              <Menu
                id="review-menu"
                anchorEl={anchorElBtn}
                open={Boolean(anchorElBtn)}
                onClose={handleCloseBtnMenu}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                sx={{ borderRadius: 15 }}
              >
                <MenuItem onClick={handleEdit}>Edit</MenuItem>
                <MenuItem onClick={handleDelete}>Delete</MenuItem>
              </Menu>
            </Box>

            <Divider sx={{ my: 2 }} />
            <Typography
              variant="body2"
              sx={{
                wordBreak: "break-word",
                color: "text.primary",
                lineHeight: 1.6,
              }}
            >
              {review.body}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
