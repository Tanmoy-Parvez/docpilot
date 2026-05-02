import mongoose from "mongoose";

const chunkSchema = new mongoose.Schema(
  {
    fileId: { type: String, required: true },
    text: { type: String, required: true },
    embedding: { type: [Number], required: true },
  },
  { timestamps: true },
);

export const ChunkModel = mongoose.model("Chunk", chunkSchema);
