// src/components/PostCard.jsx
// PostCard component: displays post details with avatar, time, text, image, and action bar.

import React from "react";
import { Card, CardContent, Box, Avatar, Typography, IconButton, Divider } from "@mui/material";
import { FavoriteBorder as FavoriteIcon, ChatBubbleOutline as ChatIcon, Share as ShareIcon } from "@mui/icons-material";

// Helper for "time ago"
const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
};

const PostCard = ({ post }) => {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box display="flex" alignItems="center" mb={2} gap={1.5}>
          <Avatar sx={{ bgcolor: "primary.main" }}>{post.username?.charAt(0).toUpperCase()}</Avatar>
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>@{post.username}</Typography>
            <Typography variant="caption" color="text.secondary">{timeAgo(post.createdAt)}</Typography>
          </Box>
        </Box>
        <Typography variant="body1" sx={{ mb: 2 }}>{post.text}</Typography>
        {post.image && <Box component="img" src={post.image} sx={{ width: "100%", borderRadius: 2, mb: 2 }} />}
        <Divider sx={{ my: 1 }} />
        <Box display="flex" justifyContent="space-around">
          <IconButton><FavoriteIcon /> <Typography variant="caption" sx={{ ml: 1 }}>{post.likesCount}</Typography></IconButton>
          <IconButton><ChatIcon /> <Typography variant="caption" sx={{ ml: 1 }}>{post.commentsCount}</Typography></IconButton>
          <IconButton><ShareIcon /></IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};

export default PostCard;