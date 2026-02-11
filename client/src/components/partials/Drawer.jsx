import { useContext } from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import { Link } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";

const pages = ["Home", "Campgrounds", "New Campgrounds"];

export default function NavDrawer({ isOpen, closeDrawer }) {
  const { currentUser } = useContext(AuthContext);
  const pages = currentUser
    ? [
        { name: "Home", path: "/" },
        { name: "Campgrounds", path: "/campgrounds" },
        { name: "New Campgrounds", path: "/new-campgrounds" },
      ]
    : [
        { name: "Home", path: "/" },
        { name: "Campgrounds", path: "/campgrounds" },
      ];

  const DrawerList = (
    <Box
      sx={{
        width: "auto",
        backgroundColor: "#1e1e1e",
        color: "white",
        pb: 2,
      }}
      role="presentation"
      onClick={closeDrawer}
    >
      <List>
        {pages.map((page) => (
          <ListItem key={page.name} disablePadding>
            <ListItemButton
              component={Link}
              to={page.path}
              sx={{ textAlign: "center", py: 2 }}
            >
              <ListItemText
                primary={page.name}
                primaryTypographyProps={{
                  fontSize: "1.1rem",
                  fontWeight: 500,
                  fontFamily: "'Inter', sans-serif",
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <div>
      <Drawer
        anchor="top"
        open={isOpen}
        onClose={closeDrawer}
        PaperProps={{
          sx: {
            backgroundColor: "#1e1e1e",
            boxShadow: "10px 0 15px -3px rgba(0,0,0,0.5)",
          },
        }}
      >
        {DrawerList}
      </Drawer>
    </div>
  );
}
