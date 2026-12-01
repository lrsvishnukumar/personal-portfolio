const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/vishnu_portfolio';

async function connectDB() {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  await mongoose.connect(MONGO_URI);
  console.log('MongoDB connection established successfully.');
  return mongoose.connection;
}

module.exports = { connectDB, mongoose };
