// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// const MONGO_URI = "mongodb://127.0.0.1:27017/wanderlustnew";
// main()
//   .then(() => {
//     console.log("Connected to MongoDB");
//   })
//   .catch((err) => {
//     console.log("Error connecting to MongoDB", err);
//   });

// async function main() {
//   await mongoose.connect(MONGO_URI);
// }

// const initDB = async () => {
//   await Listing.deleteMany({});
//   initData = initData.data.map((obj) => ({
//     ...obj,
//     owner: "6acf2ac6ebcebab2bad2cf45",
//   }));
//   await Listing.insertMany(initData.data);
//   console.log("Database initialized with sample data");
// };
// initDB();
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URI = "mongodb://127.0.0.1:27017/wanderlustnew";

async function main() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB");
}

const initDB = async () => {
  await Listing.deleteMany({});
  const listings = initData.data.map((obj) => ({
    ...obj,
    owner: "6ae0ac52289fa7fc2860c302",
  }));
  await Listing.insertMany(listings);
  console.log("Database initialized with sample data");
};

main()
  .then(initDB)
  .catch((err) => {
    console.log("Error:", err);
  })
  .finally(() => mongoose.connection.close());
