// routes/postRoutes.js
// Post routes

const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");
const auth = require("../middleware/auth");

// @route   POST /api/posts
// @access  Private
router.post("/", auth, postController.createPost);

// @route   GET /api/posts
// @access  Public
router.get("/", postController.getPosts);

// @route   PUT /api/posts/:id/like
// @access  Private
router.put("/:id/like", auth, postController.likePost);

// @route   POST /api/posts/:id/comment
// @access  Private
router.post("/:id/comment", auth, postController.addComment);

module.exports = router;