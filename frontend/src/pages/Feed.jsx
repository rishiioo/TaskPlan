// src/pages/Feed.jsx
// Feed page with CreatePost, PostCards, filter chips, and infinite scroll pagination.

import React, { useState, useEffect, useRef } from "react";
import { Container, Skeleton, Box, Typography, Button, IconButton } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("latest");
  const observer = useRef();

  const fetchPosts = async (pageNum = 1, sortBy = sort) => {
    setLoading(true);
    try {
      const res = await API.get(`/posts?page=${pageNum}&limit=10&sort=${sortBy}`);
      const newPosts = res.data.data || [];
      
      if (pageNum === 1) {
        setPosts(newPosts);
      } else {
        setPosts(prev => [...prev, ...newPosts]);
      }
      
      setHasMore(newPosts.length === 10);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Reset to first page when sort changes
    setPage(1);
    setPosts([]);
    fetchPosts(1);
  }, [sort]);

  // Infinite scroll observer
  const lastPostRef = (node) => {
    if (loading || !hasMore) return;
    
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setPage(prev => prev + 1);
        fetchPosts(page + 1);
      }
    }, { threshold: 0.5 });
    
    if (node) observer.current.observe(node);
  };

  const handlePostUpdate = (updatedPost) => {
    setPosts(posts.map(p => p._id === updatedPost._id ? updatedPost : p));
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Navbar />
      <Container maxWidth="sm" sx={{ pt: 3, pb: 6 }}>
        {/* Floating Create Post Button */}
        <Box
          sx={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 1000,
          }}
        >
          <IconButton
            onClick={() => {
              const createPostElement = document.getElementById('create-post');
              if (createPostElement) {
                createPostElement.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            size="large"
            sx={{ bgcolor: "#2F80ED", color: "white", boxShadow: 3 }}
          >
            <AddIcon sx={{ fontSize: 28 }} />
          </IconButton>
        </Box>

        {/* Filter Chips */}
        <Box sx={{ mb: 3, display: "flex", flexWrap: "wrap", gap: 1 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={() => { setSort("latest"); }}
            sx={{ borderRadius: 20, px: 2, py: 0.5 }}
          >
            All Posts
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => { setSort("liked"); }}
            sx={{ borderRadius: 20, px: 2, py: 0.5 }}
          >
            Most Liked
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => { setSort("commented"); }}
            sx={{ borderRadius: 20, px: 2, py: 0.5 }}
          >
            Most Commented
          </Button>
        </Box>

        {/* Create Post Section */}
        <Box id="create-post" sx={{ mb: 3 }}>
          <CreatePost onPostCreated={fetchPosts} />
        </Box>

        {/* Posts List */}
        {posts.map((post, index) => (
          <div key={post._id} ref={index === posts.length - 1 ? lastPostRef : null}>
            <PostCard post={post} onPostUpdate={handlePostUpdate} />
          </div>
        ))}

        {/* Loading Spinner */}
        {loading && (
          <Box display="flex" justifyContent="center" py={4}>
            <Skeleton variant="circular" width={40} height={40} />
          </Box>
        )}

        {/* No more posts message */}
        {!hasMore && posts.length > 0 && (
          <Typography textAlign="center" color="text.secondary" py={4}>
            No more posts to load.
          </Typography>
        )}
      </Container>
    </Box>
  );
};

export default Feed;