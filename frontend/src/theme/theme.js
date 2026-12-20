// src/theme/theme.js
// Custom MUI dark theme inspired by TaskPlanet's Social page

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#2F80ED", // Blue
    },
    secondary: {
      main: "#F5B301", // Gold
    },
    background: {
      default: "#0B0F1A", // Dark blue background
      paper: "#121829", // Card background
    },
    divider: "#1E2740", // Border color
  },
  shape: {
    borderRadius: 16, // 16px border radius
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#121829",
          border: "1px solid #1E2740",
          borderRadius: 16,
          boxShadow: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 12,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            backgroundColor: "#0B0F1A",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#121829",
          borderBottom: "1px solid #1E2740",
          boxShadow: "none",
        },
      },
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: {
      fontWeight: 700,
    },
  },
});

export default theme;