import mongoose from "mongoose";

const missingSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    age: Number,
    gender: String,
    lastSeenLocation: String,
    description: String,
    image: String,
    status: {
      type: String,
      enum: ["Missing", "Found"],
      default: "Missing"
    },
    reportedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Missing", missingSchema);
