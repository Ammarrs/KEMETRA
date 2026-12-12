const express = require("express");
const router = express.Router();

const Story = require("../models/Story");

// Get published stories for Homepage
router.get("/", async (req, res) => {
  try {
    const stories = await Story.find({ status: "Published" })
      .sort({ createdAt: -1 });

    res.status(200).json({
      status: "success",
      results: stories.length,
      data: {
        stories: stories.map((story) => ({
          id: story._id,
          slug: story.slug,
          era: story.era,
          title: story.title,
          excerpt: story.summary,
          image: story.image,
          alt: story.alt
        }))
      }
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch stories",
      error: error.message
    });
  }
});

module.exports = router;