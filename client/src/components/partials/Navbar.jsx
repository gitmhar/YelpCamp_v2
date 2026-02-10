import { useContext, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import MenuItem from "@mui/material/MenuItem";
import AdbIcon from "@mui/icons-material/Adb";
import NavDrawer from "./Drawer";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../contexts/AuthContext";
import toast from "react-hot-toast";

const pages = ["Home", "Campgrounds", "New Campgrounds"];

function NavBar() {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [open, setOpen] = useState(false);

  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const authSettings = currentUser
    ? [
        {
          name: "Logout",
          path: "/login",
          onClick: () => {
            const name = currentUser?.username;
            logout();
            toast.success(`Bye-bye ${name ? ", " + name : ""}!`);
            navigate("/login");
          },
        },
      ]
    : [
        { name: "Login", path: "/login" },
        { name: "Registration", path: "/registration" },
      ];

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

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* LOGO - Desktop */}
          <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontFamily: "monospace",
              fontWeight: 700,
              letterSpacing: ".3rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            YELPCAMP
          </Typography>

          {/* MOBILE HAMBURGER (Left Side) */}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              onClick={() => setOpen(true)}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <NavDrawer isOpen={open} closeDrawer={() => setOpen(false)} />
          </Box>

          {/* LOGO - Mobile */}
          <Typography
            variant="h5"
            noWrap
            component={Link}
            to="/"
            sx={{
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontFamily: "monospace",
              fontWeight: 700,
              color: "inherit",
              textDecoration: "none",
            }}
          >
            YELPCAMP
          </Typography>

          {/* CENTER PAGES (Desktop) */}
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            {pages.map((page) => (
              <Button
                key={page.name}
                component={Link}
                to={page.path}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                {page.name}
              </Button>
            ))}
          </Box>

          {/* AUTH BUTTONS / AVATAR (Right Side) */}
          <Box sx={{ flexGrow: 0 }}>
            {/* 1. Desktop Auth Buttons (Only show Login/Registration if logged out) */}
            {!currentUser && (
              <Box sx={{ display: { xs: "none", md: "flex" } }}>
                <Button component={Link} to="/login" sx={{ color: "white" }}>
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/registration"
                  sx={{ color: "white" }}
                >
                  Registration
                </Button>
              </Box>
            )}

            {/* 2. User Menu (Avatar shows on all screens if logged in, or can be mobile-only) */}
            {currentUser && (
              <>
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar
                      alt={currentUser.username}
                      sx={{ bgcolor: "secondary.main" }}
                    >
                      {currentUser.username[0].toUpperCase()}
                    </Avatar>
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: "45px" }}
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                  anchorOrigin={{ vertical: "top", horizontal: "right" }}
                  transformOrigin={{ vertical: "top", horizontal: "right" }}
                >
                  <MenuItem disabled>
                    <Typography
                      sx={{ textAlign: "center", fontWeight: "bold" }}
                    >
                      {currentUser.username}
                    </Typography>
                  </MenuItem>
                  <hr />
                  {authSettings.map((setting) => (
                    <MenuItem
                      key={setting.name}
                      component={setting.path ? Link : "li"}
                      to={setting.path}
                      onClick={() => {
                        if (setting.onClick) setting.onClick();
                        handleCloseUserMenu();
                      }}
                    >
                      <Typography sx={{ textAlign: "center" }}>
                        {setting.name}
                      </Typography>
                    </MenuItem>
                  ))}
                </Menu>
              </>
            )}

            {/* 3. Mobile Guest Avatar (Optional: if you want a menu for logged-out mobile users) */}
            {!currentUser && (
              <Box sx={{ display: { xs: "flex", md: "none" } }}>
                <IconButton onClick={handleOpenUserMenu}>
                  <Avatar />
                </IconButton>
                {/* Re-use the Menu logic above for Login/Register mobile items */}
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default NavBar;
