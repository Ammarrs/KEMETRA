require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");

const Story = require("./models/Story");
const Place = require("./models/Place");
const Timeline = require("./models/Timeline");

const stories = [
  {
    slug: "giza",
    era: "Pharaonic",
    place: "Giza",
    title: "Giza: a horizon in stone",
    summary:
      "Look beyond the familiar silhouette to the landscape, craft and memory of the plateau.",
    image: "/images/giza-story.jpg",
    alt: "The pyramids of Giza rising above the desert",
    status: "Published",
  },
  {
    slug: "hanging-church",
    era: "Coptic",
    place: "The Hanging Church",
    title: "A sanctuary above the city",
    summary:
      "Enter the Hanging Church, where carved wood, light and devotion shape a quiet world.",
    image: "/images/hanging-church-story.jpg",
    alt: "Interior of the Hanging Church with carved wood and hanging lamps",
    status: "Published",
  },
  {
    slug: "sultan-hassan",
    era: "Islamic",
    place: "Sultan Hassan",
    title: "The art of the courtyard",
    summary:
      "Read the architecture of Sultan Hassan through its vast arches and intimate details.",
    image: "/images/sultan-hassan-story.jpg",
    alt: "The courtyard of the Sultan Hassan Mosque-Madrasa",
    status: "Published",
  },
];

const places = [
  {
    slug: "philae",
    name: "Philae Temple",
    location: "Agilkia Island · Aswan",
    era: "Pharaonic",
    image: "/images/philae-temple.jpg",
    alt: "Philae Temple reflected in the Nile",
    status: "Published",
  },
  {
    slug: "hanging-church",
    name: "The Hanging Church",
    location: "Old Cairo · Cairo",
    era: "Coptic",
    image: "/images/hanging-church-place.jpg",
    alt: "The nave of the Hanging Church",
    status: "Published",
  },
  {
    slug: "sultan-hassan",
    name: "Sultan Hassan",
    location: "Historic Cairo · Cairo",
    era: "Islamic",
    image: "/images/sultan-hassan-place.jpg",
    alt: "The vast courtyard of Sultan Hassan",
    status: "Published",
  },
];

const timeline = [
  {
    title: "Old Kingdom",
    era: "Pharaonic",
    dateLabel: "The pyramid landscape",
    order: 1,
    status: "Published",
  },
  {
    title: "New Kingdom",
    era: "Pharaonic",
    dateLabel: "Temples along the Nile",
    order: 2,
    status: "Published",
  },
  {
    title: "Coptic Egypt",
    era: "Coptic",
    dateLabel: "Faith, art and community",
    order: 3,
    status: "Published",
  },
  {
    title: "Islamic Egypt",
    era: "Islamic",
    dateLabel: "The city as a living archive",
    order: 4,
    status: "Published",
  },
];

const seedDatabase = async () => {
  try {
    await connectDB();

    for (const story of stories) {
      await Story.findOneAndUpdate(
        { slug: story.slug },
        story,
        { upsert: true, new: true, runValidators: true }
      );
    }

    for (const place of places) {
      await Place.findOneAndUpdate(
        { slug: place.slug },
        place,
        { upsert: true, new: true, runValidators: true }
      );
    }

    for (const event of timeline) {
      await Timeline.findOneAndUpdate(
        { title: event.title },
        event,
        { upsert: true, new: true, runValidators: true }
      );
    }

    console.log("Homepage data seeded successfully!");
    console.log("Stories:", stories.length);
    console.log("Places:", places.length);
    console.log("Timeline events:", timeline.length);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedDatabase();