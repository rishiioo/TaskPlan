// src/components/auth/AuthLayout.jsx
// AuthLayout component: wraps the auth screen with yellow carousel on top and overlapping navy sheet at bottom.

import React from "react";
import { Box, Container } from "@mui/material";
import AuthCarousel from "./AuthCarousel";

const AuthLayout = ({ children }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#E5B324",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      <Container
        maxWidth="xs"
        disableGutters
        sx={{
          width: "100%",
          maxWidth: "480px !important",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          bgcolor: "#E5B324",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Top Yellow Carousel Section */}
        <AuthCarousel />

        {/* Bottom Overlapping Navy Sheet */}
        <Box
          sx={{
            flex: 1,
            bgcolor: "#0B0F1A",
            borderTopLeftRadius: 40,
            borderTopRightRadius: 40,
            px: 4,
            pt: 4,
            pb: 4,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 -10px 30px rgba(0,0,0,0.3)",
            marginTop: "-30px",
            zIndex: 2,
          }}
        >
          {children}
        </Box>
      </Container>
    </Box>
  );
};

export default AuthLayout;