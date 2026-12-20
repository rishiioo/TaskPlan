// src/pages/TestAuth.jsx
// Test component to verify auth context and API calls.

import React, { useState } from "react";
import { Button, Typography, Box } from "@mui/material";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const TestAuth = () => {
  const { user, token, login, signup, logout } = useAuth();
  const [testResult, setTestResult] = useState("");

  const handleLogin = async () => {
    try {
      const res = await login("test@example.com", "test123");
      setTestResult(`Login success: ${res.token}`);
    } catch (err) {
      setTestResult(`Login failed: ${err.message}`);
    }
  };

  const handleSignup = async () => {
    try {
      const res = await signup("newuser", "new@example.com", "password123");
      setTestResult(`Signup success: ${res.token}`);
    } catch (err) {
      setTestResult(`Signup failed: ${err.message}`);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setTestResult(`Posts loaded: ${res.data.data.length} posts`);
    } catch (err) {
      setTestResult(`Failed to load posts: ${err.message}`);
    }
  };

  return (
    <Box sx={{ p: 4, bgcolor: "#0B0F1A", minHeight: "100vh" }}>
      <Typography variant="h4" sx={{ color: "white", mb: 3 }}>Auth Test</Typography>
      {user && (
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ color: "white" }}>User: {user.username}</Typography>
          <Typography sx={{ color: "white" }}>Token: {token?.slice(0, 20)}...</Typography>
        </Box>
      )}
      <Box display="flex" gap={2}>
        <Button onClick={handleLogin} variant="contained">Login</Button>
        <Button onClick={handleSignup} variant="contained">Signup</Button>
        <Button onClick={fetchPosts} variant="contained">Load Posts</Button>
        <Button onClick={logout} variant="contained" color="secondary">Logout</Button>
      </Box>
      {testResult && (
        <Typography sx={{ mt: 2, color: "#2F80ED" }}>{testResult}</Typography>
      )}
    </Box>
  );
};

export default TestAuth;