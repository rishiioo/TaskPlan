// src/components/Navbar.jsx
// Navbar component with title "Social" and user avatar menu with logout option

import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Box,
  Badge,
} from "@mui/material";
import { Notifications as NotificationsIcon, Star as StarIcon } from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate("/login");
  };

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ justifyContent: "space-between", py: 1 }}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 800, letterSpacing: 0.5 }}>
            Social
          </Typography>
        </Box>

        <Box display="flex" alignItems="center" gap={2}>
          {/* Rewards points badge inspired by TaskPlanet */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              bgcolor: "#0B0F1A",
              border: "1px solid #1E2740",
              px: 1.5,
              py: 0.5,
              borderRadius: 8,
              gap: 0.8,
            }}
          >
            <Typography variant="body2" sx={{ fontWeight: 700, color: "#F5B301" }}>
              50
            </Typography>
            <StarIcon sx={{ color: "#F5B301", fontSize: 18 }} />
          </Box>

          <IconButton
            size="large"
            aria-label="account of current user"
            aria-controls="menu-appbar"
            aria-haspopup="true"
            onClick={handleMenuOpen}
            color="inherit"
            sx={{ p: 0.5 }}
          >
            <Avatar
              sx={{
                bgcolor: "#2F80ED",
                width: 38,
                height: 38,
                fontWeight: 700,
                border: "2px solid #F5B301",
              }}
              src={user?.avatar}
            >
              {user?.username ? user.username.charAt(0).toUpperCase() : "U"}
            </Avatar>
          </IconButton>

          <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            keepMounted
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            sx={{
              "& .MuiPaper-root": {
                backgroundColor: "#121829",
                border: "1px solid #1E2740",
                borderRadius: 2,
                mt: 1.5,
                minWidth: 160,
              },
            }}
          >
            <MenuItem disabled sx={{ opacity: 1, color: "text.primary" }}>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                @{user?.username || "user"}
              </Typography>
            </MenuItem>
            <MenuItem onClick={handleLogout} sx={{ color: "#ff4d4f", fontWeight: 600 }}>
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;