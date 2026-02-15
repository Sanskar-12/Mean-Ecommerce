import mongoose from "mongoose";

const schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    maxLength: 50,
  },
  parentCategory: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Categories",
    },
  ],
  level: {
    type: Number,
    required: true,
  },
});

export const Categories = mongoose.model("Categories", schema);
