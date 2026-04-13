const mongoose = require("mongoose");
const Movies = require("./src/model/movies.model");
require("dotenv").config();

const sampleMovies = [
  {
    title: "Inception",
    genres: ["Sci-Fi", "Action"],
    duration: "148 min",
    thumbnailImage: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
    releaseDate: new Date("2010-07-16"),
    rating: 4.8,
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O."
  },
  {
    title: "Interstellar",
    genres: ["Sci-Fi", "Adventure"],
    duration: "169 min",
    thumbnailImage: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_.jpg",
    releaseDate: new Date("2014-11-07"),
    rating: 4.9,
    description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival."
  },
  {
    title: "The Dark Knight",
    genres: ["Action", "Crime"],
    duration: "152 min",
    thumbnailImage: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg",
    releaseDate: new Date("2008-07-18"),
    rating: 4.9,
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice."
  }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Movies.deleteMany({});
    await Movies.insertMany(sampleMovies);
    console.log("Sample movies added successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Database connection failed", err);
    process.exit(1);
  });
