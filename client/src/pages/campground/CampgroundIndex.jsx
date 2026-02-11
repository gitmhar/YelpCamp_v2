import { useEffect, useState } from "react";
import { fetchCampgrounds } from "../../api/campgrounds";
import Grid from "@mui/material/Grid";
import CampCards from "../../components/CampCards";
import ClusterMap from "../../components/ClusterMap";
import { Container, Typography } from "@mui/material";

export default function CampgroundIndex() {
  const [campground, setCampground] = useState([]);

  useEffect(() => {
    document.title="All Campgrounds | YelpCamp"
    const getCamps = async () => {
      const data = await fetchCampgrounds();
      setCampground(data);
    };
    getCamps();
  }, []);

  const geoJsonFeatures = campground.map((camp) => ({
    type: "Feature",
    geometry: camp.geometry,
    properties: {
      popUpMarkUp: camp.properties?.popUpMarkUp,
    },
  }));
  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <ClusterMap features={geoJsonFeatures} />
        <Grid container spacing={2}>
          {campground.map((camp) => (
            <Grid size={{ xs: 12, md: 3 }} key={camp._id}>
              <CampCards campData={camp} />
            </Grid>
          ))}
        </Grid>
    </Container>
  );
}
