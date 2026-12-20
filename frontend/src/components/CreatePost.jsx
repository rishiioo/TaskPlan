// src/components/CreatePost.jsx
// CreatePost component: allows adding text and an image, with client-side compression to base64.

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

const CreatePost = ({ onPostCreated }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null); // base64 string
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  // Compress image to base64 (JPEG 70%, max 800px)
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let { width, height } = img;
        if (width > 800) {
          height *= 800 / width;
          width = 800;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        setImage(canvas.toDataURL("image/jpeg", 0.7));
      };
    };
  };

  const handleSubmit = async () => {
    if (!text.trim() && !image) {
      setSnackbar({ open: true, message: "Add text or image to post", severity: "error" });
      return;
    }

    setLoading(true);
    try {
      await API.post("/posts", { text, image });
      setText("");
      setImage(null);
      setSnackbar({ open: true, message: "Post created successfully!", severity: "success" });
      onPostCreated();
    } catch (err) {
      setSnackbar({ open: true, message: "Failed to post", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 2 }}>Create Post</Typography>
        <TextField
          placeholder="What's on your mind?"
          multiline rows={3} fullWidth value={text} onChange={(e) => setText(e.target.value)}
          sx={{ mb: 2 }}
        />
        {image && (
          <Box sx={{ position: "relative", mb: 2, display: "inline-block" }}>
            <img src={image} alt="preview" style={{ maxHeight: 200, borderRadius: 8 }} />
            <IconButton onClick={() => setImage(null)} sx={{ position: "absolute", top: 0, right: 0, bgcolor: "rgba(0,0,0,0.5)" }}><CloseIcon /></IconButton>
          </Box>
        )}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <IconButton component="label" color="primary"><ImageIcon /><input type="file" hidden accept="image/*" onChange={handleImageUpload} /></IconButton>
          <Button variant="contained" endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />} onClick={handleSubmit} disabled={loading}>
            Post
          </Button>
        </Box>
      </CardContent>
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar({ ...snackbar, open: false })}>
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>
    </Card>
  );
};

export default CreatePost;