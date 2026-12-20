// src/components/CreatePost.jsx
// CreatePost component: allows adding text and an image with client-side compression.

import React, { useState } from "react";
import {
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  IconButton,
  Typography,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import { Image as ImageIcon, Send as SendIcon, Close as CloseIcon } from "@mui/icons-material";
import API from "../api/axios";
import { compressImage } from "../utils/helpers";

const CreatePost = ({ onPostCreated }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    compressImage(file, (base64) => {
      setImage(base64);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() && !image) {
      setSnackbar({ open: true, message: "Please add text or an image to post", severity: "error" });
      return;
    }

    setLoading(true);
    try {
      await API.post("/posts", { text, image });
      setText("");
      setImage(null);
      setSnackbar({ open: true, message: "Post published successfully!", severity: "success" });
      if (onPostCreated) onPostCreated();
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.error || "Failed to create post. Please try again.",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2, color: "white" }}>Create Post</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            placeholder="What's on your mind?"
            multiline
            rows={3}
            fullWidth
            value={text}
            onChange={(e) => setText(e.target.value)}
            sx={{ mb: 2 }}
          />
          {image && (
            <Box sx={{ position: "relative", mb: 2, display: "inline-block" }}>
              <Box
                component="img"
                src={image}
                alt="preview"
                sx={{ maxHeight: 200, maxWidth: "100%", borderRadius: 2 }}
              />
              <IconButton
                onClick={() => setImage(null)}
                sx={{ position: "absolute", top: 8, right: 8, bgcolor: "rgba(0,0,0,0.6)" }}
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          )}
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <IconButton color="primary" component="label" sx={{ "&:hover": { bgcolor: "rgba(47,128,237,0.1)" } }}>
              <ImageIcon />
              <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
            </IconButton>
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
              sx={{ bgcolor: "#2F80ED", px: 3 }}
            >
              Post
            </Button>
          </Box>
        </form>
      </CardContent>
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Card>
  );
};

export default CreatePost;