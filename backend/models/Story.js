const mongoose = require("mongoose");

const storySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    era: {
      type: String,
      enum: ["Pharaonic", "Coptic", "Islamic", "Greco-Roman"],
      required: true
    },

    place: {
      type: String,
      required: true,
      trim: true
    },

    language: {
      type: String,
      enum: ["English", "Arabic"],
      default: "English"
    },

    summary: {
      type: String,
      default: ""
    },

    image: {
      type: String,
      default: ""
    },

    alt: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: ["Draft", "Published", "Archived"],
      default: "Draft"
    }
  },
  {
    timestamps: true
  }
);

const Story = mongoose.model("Story", storySchema);

module.exports = Story;