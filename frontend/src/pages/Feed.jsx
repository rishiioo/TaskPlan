// src/pages/Feed.jsx
// Feed page with CreatePost and a list of PostCards, including skeletons for loading states.

import React, { useState, useEffect } from "react";
import { Container, Skeleton, Box, Typography } from "@mui/material";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await API.get("/posts");
      setPosts(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", pt: 2 }}>
      <Navbar />
      <Container maxWidth="sm" sx={{ mt: 3 }}>
        <CreatePost onPostCreated={fetchPosts} />
        
        {loading ? (
          [1, 2].map((i) => <Skeleton key={i} variant="rectangular" height={200} sx={{ mb: 2, borderRadius: 2 }} />)
        ) : posts.length === 0 ? (
          <Typography textAlign="center" color="text.secondary">No posts yet.</Typography>
        ) : (
          posts.map((post) => <PostCard key={post._id} post={post} />)
        )}
      </Container>
    </Box>
  );
};

export default Feed;