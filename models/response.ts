import mongoose from "mongoose";

const responseSchema = new mongoose.Schema({
  response: {
    type: String,
    required: true,
  },
});

export const Response =
  mongoose.models.Response || mongoose.model("Response", responseSchema);