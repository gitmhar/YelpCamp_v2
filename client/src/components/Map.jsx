import { useRef, useEffect } from "react";
import mapboxgl from "mapbox-gl";
import { Box } from "@mui/material";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function Map({ coordinates, title, location }) {
  const mapContainer = useRef(null);
  const map = useRef(null);

  useEffect(() => {
    if (!mapContainer.current) return;
    if (map.current) {
      map.current = null;
    }

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/standard",
      center: coordinates,
      zoom: 9,
    });

    map.current.addControl(new mapboxgl.NavigationControl());

    new mapboxgl.Marker()
      .setLngLat(coordinates)
      .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
          `<h3>${title}</h3> <p>${location}</p>`,
        ),
      )
      .addTo(map.current);
    return () => map.current?.remove();
  }, [coordinates, title]);

  return (
    <Box
      ref={mapContainer}
      sx={{
        height: "400px",
        width: "100%",
        borderRadius: "8px",
        overflow: "hidden",
        mb: 3,
        boxShadow: 3,
      }}
    />
  );
}
