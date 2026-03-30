const mongoose = require("mongoose");

async function connectDB() {
  const uri =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/menu_app";

  // Mongoose 9+ disables some legacy behaviors by default.
  mongoose.set("strictQuery", true);

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  // eslint-disable-next-line no-console
  console.log("[server] connected to MongoDB");
}

module.exports = { connectDB };

