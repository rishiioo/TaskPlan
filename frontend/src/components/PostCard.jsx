// src/components/PostCard.jsx
// PostCard component: displays post details with interactive like/comment features, tooltip, and comment section.

import React, { useState } from "react";
import { Card, CardContent, Box, Avatar, Typography, IconButton, Divider, Tooltip } from "@mui/material";
import { Favorite as FavoriteIcon, FavoriteBorder as FavoriteBorderIcon, ChatBubbleOutline as ChatIcon, Share as ShareIcon, MoreVert as MoreIcon } from "@mui/icons-material";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";
import CommentSection from "./CommentSection";

const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  return `${hours}h ago`;
};

const getLikedByTooltip = (likes, currentUserId) => {
  const likedByMe = likes.some((l) => l.userId === currentUserId);
  const otherLikes = likes.filter((l) => l.userId !== currentUserId);
  if (likedByMe && otherLikes.length > 0) return `You and ${otherLikes.length} others liked this`;
  if (likedByMe) return "You liked this";
  if (otherLikes.length > 0) return `${otherLikes.length} people liked this`;
  return "No likes yet";
};

const PostCard = ({ post, onPostUpdate }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(
    post.likes?.some((l) => l.userId === user?.id || l.userId === user?._id) || false
  );
  const [showComments, setShowComments] = useState(false);

  const handleLike = async () => {
    try {
      setIsLiked(!isLiked);
      const res = await API.put(`/posts/${post._id}/like`);
      onPostUpdate(res.data.data);
    } catch (err) {
      setIsLiked(!isLiked);
    }
  };

  return (
    <Card sx={{ mb: 2, transition: "transform 0.2s ease", "&:hover": { transform: "translateY(-2px)" } }}>
      <CardContent>
        <Box display="flex" alignItems="center" mb={2} gap={1.5}>
          <Avatar sx={{ bgcolor: "primary.main", fontWeight: 700, width: { xs: 32, sm: 40 }, height: { xs: 32, sm: 40 } }}>
            {post.username?.charAt(0).toUpperCase()}
          </Avatar>
          <Box flex={1}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "white" }}>
              @{post.username}
            </Typography>
            <Typography variant="caption" color="text.secondary">{timeAgo(post.createdAt)}</Typography>
          </Box>
          <IconButton size="small"><MoreIcon /></IconButton>
        </Box>

        <Typography variant="body1" sx={{ mb: 2, color: "text.primary" }}>
          {post.text}
        </Typography>
        {post.image && (
          <Box
            component="img"
            src={post.image}
            alt="Post attachment"
            sx={{ width: "100%", maxHeight: 350, objectFit: "cover", borderRadius: 2, mb: 2 }}
          />
        )}

        <Tooltip title={getLikedByTooltip(post.likes, user?.id)} placement="bottom" arrow>
          <IconButton onClick={handleLike} color={isLiked ? "error" : "default"} size="small" sx={{ mr: 1 }}>
            {isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
        <Typography variant="body2" color="text.secondary" sx={{ display: "inline-block", mr: 2 }}>
          {post.likesCount ?? post.likes?.length ?? 0}
        </Typography>
        
        <IconButton onClick={() => setShowComments(!showComments)} size="small" sx={{ mr: 1 }}>
          <ChatIcon />
        </IconButton>
        <Typography variant="body2" color="text.secondary" sx={{ display: "inline-block", mr: 2 }}>
          {post.commentsCount ?? post.comments?.length ?? 0}
        </Typography>
        <IconButton size="small"><ShareIcon /></IconButton>

        {showComments && (
          <CommentSection
            postId={post._id}
            comments={post.comments || []}
            onCommentAdded={onPostUpdate}
            onClose={() => setShowComments(false)}
          />
        )}
      </CardContent>
    </Card>
  );
};

export default PostCard;