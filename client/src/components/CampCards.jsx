import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";

export default function CampCards({ campData }) {
  return (
    <Card
      sx={{ height: "100%", display: "flex", flexDirection: "column" }}
      elevation={2}
    >
      <CardMedia
        sx={{ height: 200 }}
        image={campData.images?.[0]?.url}
        alt="..."
      />
      <Stack spacing={1}>
        <CardContent>
          <Typography gutterBottom variant="subtitle1">
            {campData.title}
          </Typography>
          <Typography
            sx={{
              display: "-webkit-box",
              overflow: "hidden",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
            variant="body2"
          >
            {campData.description}
          </Typography>
          <Divider sx={{ my: 1 }} />
          <Typography sx={{ color: "text.secondary" }} variant="subtitle2">
            {campData.location}
          </Typography>
          <Divider sx={{ my: 1 }} />
          <Typography sx={{ color: "text.secondary" }} variant="subtitle2">
            {campData.author.username}
          </Typography>
          <Divider sx={{mt: 1}}/>
        </CardContent>
      </Stack>
      <CardActions sx={{ mt: -3 }}>
        <Button component={Link} to={`/campgrounds/${campData?._id}`}>
          View
        </Button>
      </CardActions>
    </Card>
  );
}
