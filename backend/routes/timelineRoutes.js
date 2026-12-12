const express = require("express");
const router = express.Router();

const Timeline = require("../models/Timeline");

// Get published timeline events for Homepage
router.get("/", async (req, res) => {
  try {
    const events = await Timeline.find({ status: "Published" })
      .sort({ order: 1, createdAt: 1 });

    res.status(200).json({
      status: "success",
      results: events.length,
      data: {
        timeline: events.map((event) => ({
          id: event._id,
          title: event.title,
          subtitle: event.dateLabel || event.era,
          era: event.era,
          summary: event.summary,
          description: event.description,
          image: event.image,
          imageDescription: event.imageDescription
        }))
      }
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch timeline",
      error: error.message
    });
  }
});

module.exports = router;