const mongoose = require("mongoose");

// User Schema
const userSchema = new mongoose.Schema(
  {
    // User's display name
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    // User's email address
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    // Hashed password (never store plain text)
    password: {
      type: String,
      required: [true, "Password is required"],
    },

    // Profile picture URL
    profilePic: {
      type: String,
      default: "",
    },

    // Short user bio
    bio: {
      type: String,
      default: "Hey there! I'm using NexChat Pro.",
    },

    // Online status
    isOnline: {
      type: Boolean,
      default: false,
    },

    // Last active time
    lastSeen: {
      type: Date,
      default: Date.now,
    },
  },
  {
    // Automatically adds createdAt & updatedAt
    timestamps: true,
  }
);

// Export User Model
module.exports = mongoose.model("User", userSchema);