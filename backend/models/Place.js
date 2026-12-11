const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    name: {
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

    location: {
      type: String,
      required: true,
      trim: true
    },

    era: {
      type: String,
      enum: ["Pharaonic", "Greco-Roman", "Coptic", "Islamic"],
      required: true
    },

    type: {
      type: String,
      default: ""
    },

    guide: {
      type: String,
      enum: ["Not attached", "Available¹"],
      default: "Not attached"
    },

    model: {
      type: String,
      enum: ["Unavailable", "Processing", "Available¹"],
      default: "Unavailable"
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

const Place = mongoose.model("Place", placeSchema);

module.exports = Place;