// src/components/CommentSection.jsx
// CommentSection component: displays comments and input for a specific post.

import React, { useState } from "react";
import { Box, Card, CardContent, TextField, Button, Typography, Avatar, IconButton, Divider } from "@mui/material";
import { Send as SendIcon, Close as CloseIcon } from "@mui/icons-material";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

// Helper for "time ago"
const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
};

const CommentSection = ({ postId, comments, onCommentAdded, onClose }) => {
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    setLoading(true);
    try {
      await API.post(`/posts/${postId}/comment`, { text: commentText });
      setCommentText("");
      onCommentAdded();
    } catch (err) {
      console.error("Failed to add comment", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ mt: 2, borderRadius: 2, overflow: "hidden" }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#2F80ED" }}>
            Comments ({comments.length})
          </Typography>
          <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
        </Box>
        
        {comments.length === 0 ? (
          <Typography variant="body2" color="text.secondary" textAlign="center" py={2}>
            No comments yet. Be the first to comment!
          </Typography>
        ) : (
          <Box sx={{ maxHeight: 200, overflowY: "auto" }}>
            {comments.map((comment, idx) => (
              <Box
                key={idx}
                sx={{
                  display: "flex",
                  gap: 1,
                  mb: 2,
                  pb: 1,
                  borderBottom: "1px solid #1E2740",
                }}
              >
                <Avatar sx={{ width: 32, height: 32, bgcolor: "#2F80ED", fontSize: 14 }}>
                  {comment.username?.charAt(0).toUpperCase()}
                </Avatar>
                <Box flex={1}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, fontSize: "0.85rem" }}>
                    @{comment.username}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.primary", mt: 0.5 }}>
                    {comment.text}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {timeAgo(comment.createdAt)}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}
        
        <Divider sx={{ my: 2 }} />
        <form onSubmit={handleSubmit}>
          <TextField
            placeholder="Add a comment..."
            fullWidth
            size="small"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            variant="outlined"
            multiline
            rows={2}
          />
          <Box textAlign="right" mt={1}>
            <Button type="submit" variant="contained" size="small" disabled={loading} sx={{ bgcolor: "#2F80ED" }}>
              {loading ? "Posting..." : "Post"}
            </Button>
          </Box>
        </form>
      </CardContent>
    </Card>
  );
};

export default CommentSection;