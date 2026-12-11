const mongoose = require("mongoose");

const timelineSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    era: {
      type: String,
      required: true,
      trim: true
    },

    dateLabel: {
      type: String,
      default: ""
    },

    certainty: {
      type: String,
      enum: ["Approximate", "Verified", "Uncertain"],
      default: "Approximate"
    },

    place: {
      type: String,
      default: ""
    },

    story: {
      type: String,
      default: ""
    },

    summary: {
      type: String,
      default: ""
    },

    description: {
      type: String,
      default: ""
    },

    image: {
      type: String,
      default: ""
    },

    imageDescription: {
      type: String,
      default: ""
    },

    order: {
      type: Number,
      default: 0
    },

    orderLabel: {
      type: String,
      default: ""
    },

    sourceNote: {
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

const Timeline = mongoose.model("Timeline", timelineSchema);

module.exports = Timeline;