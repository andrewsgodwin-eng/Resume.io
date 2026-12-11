const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;
  try {
    const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/smart-resume-builder";
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000
    });
    isConnected = true;
    console.log(`[MongoDB] Connected successfully to: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[MongoDB] Warning: Could not connect to MongoDB (${error.message}). Running in in-memory / local fallback mode.`);
  }
};

const getStatus = () => isConnected;

module.exports = { connectDB, getStatus };
