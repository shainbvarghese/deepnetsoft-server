const mongoose = require("mongoose");

const MenuSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["food", "drinks", "brunch"],
      default: "food",
      trim: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Menu", MenuSchema);

