const express = require("express");
const router = express.Router();

const Place = require("../models/Place");

// Get published places for Homepage
router.get("/", async (req, res) => {
  try {
    const places = await Place.find({ status: "Published" })
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: places.length,
      data: {
        places: places.map((place) => ({
          id: place._id,
          name: place.name,
          region: place.location,
          era: place.era,
          image: place.image,
          alt: place.alt || place.name
        }))
      }
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch places",
      error: error.message
    });
  }
});

module.exports = router;