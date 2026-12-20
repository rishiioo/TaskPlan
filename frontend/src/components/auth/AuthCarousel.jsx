// src/components/auth/AuthCarousel.jsx
// Auto-sliding carousel component with 3 slides, illustrations, titles, subtitles, and dot indicators.

import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";

const slides = [
  {
    illustration: "🚀",
    title: "A Platform For Online Earners",
    subtitle: "Share posts, earn points, and unlock amazing rewards every single day.",
  },
  {
    illustration: "💬",
    title: "Connect & Engage",
    subtitle: "Like and comment on posts to earn bonus points and grow your network.",
  },
  {
    illustration: "🌟",
    title: "Earn From Your Team",
    subtitle: "Get rewarded every time your network completes tasks and engages.",
  },
];

const AuthCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box
      sx={{
        bgcolor: "#E5B324",
        height: { xs: "42vh", sm: "45vh" },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        px: 3,
        pt: 4,
        pb: 6,
        textAlign: "center",
        position: "relative",
      }}
    >
      {/* Slide Content */}
      <Box sx={{ maxWidth: 360, transition: "opacity 0.5s ease-in-out" }}>
        <Typography variant="h1" sx={{ fontSize: "3.5rem", mb: 2 }}>
          {slides[currentIndex].illustration}
        </Typography>
        <Typography variant="h5" sx={{ fontWeight: 800, color: "#111827", mb: 1 }}>
          {slides[currentIndex].title}
        </Typography>
        <Typography variant="body2" sx={{ color: "#374151", fontWeight: 500, px: 2 }}>
          {slides[currentIndex].subtitle}
        </Typography>
      </Box>

      {/* Dot Indicators */}
      <Box
        sx={{
          display: "flex",
          gap: 1.2,
          position: "absolute",
          bottom: 30,
        }}
      >
        {slides.map((_, index) => (
          <Box
            key={index}
            onClick={() => setCurrentIndex(index)}
            sx={{
              width: currentIndex === index ? 24 : 8,
              height: 8,
              borderRadius: 4,
              bgcolor: currentIndex === index ? "#2F80ED" : "rgba(0, 0, 0, 0.2)",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default AuthCarousel;