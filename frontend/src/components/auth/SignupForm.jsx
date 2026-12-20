// src/components/auth/SignupForm.jsx
// SignupForm component: handles user registration with username, email, password, validation, and snackbar.

import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  InputAdornment,
  IconButton,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AuthLayout from "./AuthLayout";

const SignupForm = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "error" });

  const { signup } = useAuth();
  const navigate = useNavigate();

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !email || !password) {
      setError("Please fill in all required fields");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setLoading(true);
    try {
      await signup(username, email, password);
      navigate("/");
    } catch (err) {
      const errMsg = err.response?.data?.error || "Failed to sign up. Username or email may already exist.";
      setError(errMsg);
      setSnackbar({ open: true, message: errMsg, severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Box>
        <Typography variant="h5" sx={{ fontWeight: 800, color: "white", mb: 0.5 }}>
          Create Account
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 3 }}>
          Sign up to join TaskPlanet Social and earn rewards
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            label="Username"
            type="text"
            fullWidth
            margin="normal"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            sx={{ mb: 2 }}
          />
          <TextField
            label="Email Address"
            type="email"
            fullWidth
            margin="normal"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            sx={{ mb: 2 }}
          />
          <TextField
            label="Password"
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() => setShowPassword(!showPassword)}
                    edge="end"
                    sx={{ color: "text.secondary" }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />
          <Button
            type="submit"
            variant="contained"
            fullWidth
            size="large"
            disabled={loading}
            sx={{
              height: 52,
              borderRadius: 26,
              bgcolor: "#2F80ED",
              fontSize: "1rem",
              fontWeight: 700,
              boxShadow: "0 4px 14px rgba(47, 128, 237, 0.4)",
              "&:hover": { bgcolor: "#1f6fd8" },
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Sign Up"}
          </Button>
        </form>
      </Box>

      {/* Footer / Switch link */}
      <Box textAlign="center" mt={2}>
        <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#2F80ED", fontWeight: 700, textDecoration: "none" }}>
            Sign In
          </Link>
        </Typography>

        <Typography variant="caption" sx={{ color: "text.secondary", display: "block", px: 2, lineHeight: 1.5 }}>
          By continuing, you agree to our{" "}
          <a href="#terms" onClick={(e) => e.preventDefault()} style={{ color: "#2F80ED", textDecoration: "none" }}>Terms</a> &{" "}
          <a href="#privacy" onClick={(e) => e.preventDefault()} style={{ color: "#2F80ED", textDecoration: "none" }}>Privacy Policy</a>
        </Typography>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </AuthLayout>
  );
};

export default SignupForm;