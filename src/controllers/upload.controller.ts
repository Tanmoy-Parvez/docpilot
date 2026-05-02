import { Request, Response } from "express";
import fs from "fs";
import pdfParse from "pdf-parse-new";
import { v4 as uuidv4 } from "uuid";

import { ChunkModel } from "../models/chunk.model";

import { getEmbedding } from "../services/embedding.service";
import chunkText from "../utils/chunkText";

export const uploadController = async (req: Request, res: Response) => {
  const file = req.file;

  if (!file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const fileId = uuidv4();

  try {
    const buffer = fs.readFileSync(file.path);
    const pdfData = await pdfParse(buffer);
    const text = pdfData.text;

    const chunks = chunkText(text, 500);

    const embeddedChunks = await Promise.all(
      chunks.map(async (chunk) => ({
        text: chunk,
        embedding: await getEmbedding(chunk),
      })),
    );

    await ChunkModel.insertMany(
      embeddedChunks.map((chunk) => ({
        fileId,
        text: chunk.text,
        embedding: chunk.embedding,
      })),
    );

    fs.unlinkSync(file.path);

    res.json({
      message: "File processed successfully",
      fileId,
      chunks: chunks.length,
    });
  } catch (error) {
    console.error(error);

    if (file && fs.existsSync(file.path)) {
      fs.unlinkSync(file.path);
    }

    res.status(500).json({ message: "Upload + processing failed" });
  }
};
