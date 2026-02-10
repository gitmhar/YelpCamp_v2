import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
import { useState } from "react";
import Box from "@mui/material/Box";

const labels = {
  0.5: "Not recommended",
  1: "Avoid at all costs",
  1.5: "Pretty terrible",
  2: "Poor",
  2.5: "Mediocre",
  3: "Average",
  3.5: "Solid choice",
  4: "Great stay",
  4.5: "Highly recommended",
  5: "Absolute paradise!",
};

function getLabelText(value) {
  return `${value} Star${value !== 1 ? "s" : ""}, ${labels[value]}`;
}

export default function StarRating({ value, onRatingChange, error }) {
  // const [value, setValue] = useState(-1);
  const [hover, setHover] = useState(-1);

  return (
    <Box sx={{ width: 350, display: "flex", alignItems: "center", my: 3 }}>
      <Rating
        name="rating"
        size="large"
        value={value}
        precision={0.5}
        getLabelText={getLabelText}
        onChange={(event, newValue) => {
          onRatingChange(newValue);
        }}
        onChangeActive={(event, newHover) => {
          setHover(newHover);
        }}
        emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
      />
      {value !== null && (
        <Box sx={{ ml: 2 }}>{labels[hover !== -1 ? hover : value]}</Box>
      )}
    </Box>
  );
}
