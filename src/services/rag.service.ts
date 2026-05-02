import { ChunkModel } from "../models/chunk.model";
import { getEmbedding } from "./embedding.service";
import { cosineSimilarity } from "../utils/cosineSimilarity";
import openai from "../config/openai";

type QueryInput = {
  fileId: string;
  question: string;
};

export const runRAG = async ({ fileId, question }: QueryInput) => {
  const queryEmbedding = await getEmbedding(question);

  const chunks = await ChunkModel.find({ fileId });

  if (!chunks.length) {
    throw new Error("No chunks found for this file");
  }

  const scoredChunks = chunks.map((chunk) => ({
    text: chunk.text,
    score: cosineSimilarity(queryEmbedding!, chunk.embedding),
  }));

  const topChunks = scoredChunks.sort((a, b) => b.score - a.score).slice(0, 3);

  const context = topChunks.map((c) => c.text).join("\n\n");

  const response = await openai.chat.completions.create({
    model: "openai/gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are a helpful assistant. Answer only using the provided context. If the answer is not present, say 'I don't know'.",
      },
      {
        role: "user",
        content: `
        Context: ${context}
        Question: ${question}
        `,
      },
    ],
  });

  return {
    answer: response.choices[0]?.message?.content || "",
  };
};
