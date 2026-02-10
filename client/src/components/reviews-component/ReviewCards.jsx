import Box from "@mui/material/Box";
import { useState } from "react";
import ReviewItem from "./ReviewItem";

export default function ReviewCards({ reviews, onDelete, onEdit }) {
  
  return (
    <Box>
      {reviews.map((review) => (
        <ReviewItem
          key={review._id}
          onDelete={onDelete}
          onEdit={onEdit}
          review={review}
        />
      ))}
    </Box>
  );
}
