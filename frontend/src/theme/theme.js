// src/theme/theme.js
// Custom MUI dark theme with consistent spacing and transitions

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#2F80ED",
      dark: "#1f6fd8",
      light: "#81c9fa",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#F5B301",
      dark: "#d99e00",
      light: "#ffdf80",
      contrastText: "#000000",
    },
    background: {
      default: "#0B0F1A",
      paper: "#121829",
    },
    divider: "#1E2740",
    text: {
      primary: "#E0E0E0",
      secondary: "#B0B0B0",
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#121829",
          border: "1px solid #1E2740",
          borderRadius: 16,
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
          borderRadius: 12,
          transition: "all 0.2s ease",
          "&:hover": {
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(47, 128, 237, 0.3)",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            backgroundColor: "#0B0F1A",
            "&:hover fieldset": {
              borderColor: "#2F80ED",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#2F80ED",
              borderWidth: 2,
            },
          },
          "& .MuiInputLabel-root": {
            color: "#B0B0B0",
            fontSize: "0.875rem",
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
    MuiSnackbar: {
      styleOverrides: {
        root: {
          bottom: 24,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: "all 0.2s ease",
          "&:hover": {
            backgroundColor: "rgba(47, 128, 237, 0.1)",
          },
        },
      },
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: "2.5rem", fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: "2rem", fontWeight: 700, lineHeight: 1.3 },
    h3: { fontSize: "1.75rem", fontWeight: 700, lineHeight: 1.4 },
    h4: { fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.5 },
    h5: { fontSize: "1.25rem", fontWeight: 600, lineHeight: 1.6 },
    h6: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.6 },
    body1: { fontSize: "1rem", lineHeight: 1.6, color: "#E0E0E0" },
    body2: { fontSize: "0.875rem", lineHeight: 1.5, color: "#B0B0B0" },
    caption: { fontSize: "0.75rem", color: "#757575" },
    subtitle1: { fontSize: "1rem", fontWeight: 500, color: "#E0E0E0" },
    subtitle2: { fontSize: "0.875rem", fontWeight: 500, color: "#B0B0B0" },
  },
});

export default theme;