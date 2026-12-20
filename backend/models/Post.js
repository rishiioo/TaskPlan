// models/Post.js
// Post model for the social post app

const mongoose = require("mongoose");
const User = require("./User");

const PostSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    image: {
      type: String,
      default: "",
    },
    likes: {
      type: [
        {
          userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
          },
          username: {
            type: String,
          },
        },
      ],
      default: [],
    },
    comments: {
      type: [
        {
          userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
          },
          username: {
            type: String,
          },
          text: {
            type: String,
            required: true,
            trim: true,
          },
          createdAt: {
            type: Date,
            default: Date.now,
          },
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Validation: at least one of text or image must be present
PostSchema.post("validate", function (doc, next) {
  if (!doc.text && !doc.image) {
    next(new Error("Post must have either text or image"));
  } else {
    next();
  }
});

// Unlike a post (remove like)
PostSchema.methods.unlike = function (userId) {
  this.likes = this.likes.filter(
    (like) => like.userId.toString() !== userId.toString()
  );
};

// Add a like
PostSchema.methods.like = async function (userId, username) {
  // Check if user already liked
  const alreadyLiked = this.likes.some(
    (like) => like.userId.toString() === userId.toString()
  );

  if (alreadyLiked) return;

  this.likes.push({ userId, username });
  await this.save();
};

// Add a comment
PostSchema.methods.addComment = async function (userId, username, commentText) {
  this.comments.push({ userId, username, text: commentText });
  await this.save();
};

module.exports = mongoose.model("Post", PostSchema);