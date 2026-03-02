const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    console.log(`MongoDB Atlas Connected:`);
  } catch (error) {
    console.error("Database connection failed:", error.message);
    console.error("Fix: Add your IP to MongoDB Atlas Network Access whitelist");
    console.error("See: https://cloud.mongodb.com/ -> Network Access -> Add IP Address");
  }
};

module.exports = connectDB;