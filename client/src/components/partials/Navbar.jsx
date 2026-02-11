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
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#1e1e1e", // Semi-transparent white
        backdropFilter: "blur(10px)", // The "Glass" effect
        color: "#2d3436", // Darker text instead of white
        boxShadow: "none", // Remove the heavy Android shadow
        borderBottom: "1px solid rgba(0, 0, 0, 0.1)", // Subtle separator
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* LOGO - Desktop */}
          {/* <AdbIcon sx={{ display: { xs: "none", md: "flex" }, mr: 1 }} /> */}
          <Typography
            variant="h6"
            noWrap
            component={Link}
            to="/"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontWeight: 800, // Extra bold
              fontFamily: "'Inter', sans-serif", // Clean, modern font
              letterSpacing: "-0.05rem", // Tighter spacing feels more like a brand
              color: "primary.main", // Use your theme color
              textDecoration: "none",
              textTransform: "lowercase", // Modern brands often use lowercase
            }}
          >
            yelp<span style={{ color: "#d35400" }}>camp</span>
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
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontWeight: 800, // Extra bold
              fontFamily: "'Inter', sans-serif", // Clean, modern font
              letterSpacing: "-0.05rem", // Tighter spacing feels more like a brand
              color: "primary.main", // Use your theme color
              textDecoration: "none",
              textTransform: "lowercase", // Modern brands often use lowercase
            }}
          >
            yelp<span style={{ color: "#d35400" }}>camp</span>
          </Typography>

          {/* CENTER PAGES (Desktop) */}
          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            {pages.map((page) => (
              <Button
                key={page.name}
                component={Link}
                to={page.path}
                sx={{
                  my: 2,
                  mx: 1, // Add side spacing
                  color: "#c6cdcf",
                  fontWeight: 500,
                  textTransform: "none", // Remove the ALL CAPS (classic Android look)
                  "&:hover": {
                    backgroundColor: "rgba(255, 247, 247, 0.04)",
                    borderRadius: "8px",
                  },
                }}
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
                <Button
                  component={Link}
                  to="/login"
                  sx={{
                    my: 2,
                    mx: 1, // Add side spacing
                    color: "#c6cdcf",
                    fontWeight: 500,
                    textTransform: "none", // Remove the ALL CAPS (classic Android look)
                    "&:hover": {
                      backgroundColor: "rgba(255, 247, 247, 0.04)",
                      borderRadius: "8px",
                    },
                  }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/registration"
                  sx={{
                    my: 2,
                    mx: 1, // Add side spacing
                    color: "#c6cdcf",
                    fontWeight: 500,
                    textTransform: "none", // Remove the ALL CAPS (classic Android look)
                    "&:hover": {
                      backgroundColor: "rgba(255, 247, 247, 0.04)",
                      borderRadius: "8px",
                    },
                  }}
                >
                  Registration
                </Button>
              </Box>
            )}

            {/* 2. User Menu (Avatar shows on all screens if logged in, or can be mobile-only) */}
            <Tooltip title="Open settings">
              <IconButton
                onClick={handleOpenUserMenu}
                sx={{
                  p: 0,
                  display: currentUser ? "flex" : { xs: "flex", md: "none" },
                }}
              >
                <Avatar
                  alt={currentUser?.username || "Guest"}
                  sx={{ bgcolor: currentUser ? "secondary.main" : "grey.500" }}
                >
                  {currentUser ? currentUser.username[0].toUpperCase() : null}
                </Avatar>
              </IconButton>
            </Tooltip>
            <Menu
              PaperProps={{
                elevation: 0,
                sx: {
                  mt: 1.5,
                  borderRadius: "12px",
                  filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.15))",
                  overflow: "visible",
                  "&:before": {
                    content: '""',
                    display: "block",
                    position: "absolute",
                    top: 0,
                    right: 14,
                    width: 10,
                    height: 10,
                    bgcolor: "background.paper",
                    transform: "translateY(-50%) rotate(45deg)",
                    zIndex: 0,
                  },
                },
              }}
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={handleCloseUserMenu}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              {currentUser
                ? // LOGGED IN VIEW
                  [
                    <>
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
                    </>,
                  ]
                : [
                    <MenuItem
                      key="login"
                      component={Link}
                      to="/login"
                      onClick={handleCloseUserMenu}
                    >
                      <Typography>Login</Typography>
                    </MenuItem>,
                    <MenuItem
                      key="reg"
                      component={Link}
                      to="/registration"
                      onClick={handleCloseUserMenu}
                    >
                      <Typography>Registration</Typography>
                    </MenuItem>,
                  ]}
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default NavBar;
