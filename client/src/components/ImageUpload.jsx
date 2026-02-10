import { Box, Button, Typography } from "@mui/material";
import { useRef, useState } from "react";

export default function ImageUpload({
  label = "Upload Image",
  onChange,
  error,
  helperText,
}) {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleClick = () => {
    fileInputRef.current.click();
  };
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setFileName(
      files.length > 1 ? `${files.length} files selected` : files[0].name,
    );
    onChange?.(files);
  };

  return (
    <Box>
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        hidden
        multiple
        onChange={handleFileChange}
      />
      <Button
        variant="outlined"
        onClick={handleClick}
        error={error ? "error" : "primary"}
      >
        {label}
      </Button>
      {fileName && (
        <Typography variant="body2" sx={{ mt: 1 }}>
          Selected: {fileName}
        </Typography>
      )}
      {helperText && (
        <Typography variant="caption" sx={{ mt: 0.5 }}>
          {helperText}
        </Typography>
      )}
    </Box>
  );
}
