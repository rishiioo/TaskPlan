// controllers/postController.js
// Post controller functions

const Post = require("../models/Post");
const ErrorResponse = require("../utils/errorResponse");

// @desc    Get all posts (public feed with pagination and sorting)
// @route   GET /api/posts
// @access  Public
exports.getPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const sort = req.query.sort || "latest";

    // Build aggregation pipeline
    const sortMap = {
      latest: { createdAt: -1 },
      liked: { likes: -1 },
      commented: { comments: -1 },
    };

    const sortOption = sortMap[sort] || { createdAt: -1 };

    // Aggregation pipeline to sort by array size and add counts
    const pipeline = [
      { $addFields: {
        likesCount: { $size: { $ifNull: ["$likes", []] } },
        commentsCount: { $size: { $ifNull: ["$comments", []] } },
      }},
      { $sort: { ...sortOption, createdAt: -1, _id: -1 } },
      { $skip: (page - 1) * limit },
      { $limit: limit },
    ];

    // Get total count using aggregation count
    const countPipeline = [
      { $addFields: {
        likesCount: { $size: { $ifNull: ["$likes", []] } },
        commentsCount: { $size: { $ifNull: ["$comments", []] } },
      } },
    ];
    const total = await Post.aggregate(countPipeline).then(results => results.length);

    const totalPages = Math.ceil(total / limit);
    const hasMore = page < totalPages;

    // Get posts with sort, skip, limit
    const posts = await Post.aggregate(pipeline);

    res.status(200).json({
      success: true,
      data: posts,
      page,
      totalPages,
      hasMore,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new post
// @route   POST /api/posts
// @access  Private
exports.createPost = async (req, res, next) => {
  try {
    const { text, image } = req.body;

    // Validation: at least one of text or image must be present
    if (!text && !image) {
      return res.status(400).json({
        success: false,
        error: "Post must have either text or image",
      });
    }

    const post = await Post.create({
      text,
      image,
      user: req.user.id,
      username: req.user.username,
    });

    const postObj = post.toObject();
    postObj.likesCount = postObj.likes ? postObj.likes.length : 0;
    postObj.commentsCount = postObj.comments ? postObj.comments.length : 0;

    res.status(201).json({
      success: true,
      data: postObj,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle like for post
// @route   PUT /api/posts/:id/like
// @access  Private
exports.likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      });
    }

    // Check if user already liked
    const alreadyLiked = post.likes.some(
      (like) => like.userId.toString() === req.user.id.toString()
    );

    if (alreadyLiked) {
      // unlike (remove like)
      post.likes = post.likes.filter(
        (like) => like.userId.toString() !== req.user.id.toString()
      );
    } else {
      // like (add like)
      post.likes.push({
        userId: req.user.id,
        username: req.user.username,
      });
    }

    await post.save();

    const postObj = post.toObject();
    postObj.likesCount = postObj.likes.length;
    postObj.commentsCount = postObj.comments ? postObj.comments.length : 0;

    res.status(200).json({
      success: true,
      data: postObj,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to post
// @route   POST /api/posts/:id/comment
// @access  Private
exports.addComment = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        error: "Post not found",
      });
    }

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        error: "Please add comment text",
      });
    }

    post.comments.push({
      userId: req.user.id,
      username: req.user.username,
      text,
    });

    await post.save();

    const postObj = post.toObject();
    postObj.likesCount = postObj.likes ? postObj.likes.length : 0;
    postObj.commentsCount = postObj.comments ? postObj.comments.length : 0;

    res.status(200).json({
      success: true,
      data: postObj,
    });
  } catch (error) {
    next(error);
  }
};