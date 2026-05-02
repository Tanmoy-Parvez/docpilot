import openai from "../config/openai";

export const getEmbedding = async (
  text: string,
): Promise<number[] | undefined> => {
  try {
    if (!text || text.trim().length === 0) {
      throw new Error("Empty text for embedding");
    }

    const res = await openai.embeddings.create({
      model: "openai/text-embedding-3-small",
      input: text,
    });

    return res?.data[0]?.embedding;
  } catch (error) {
    console.error("Embedding error:", error);
    throw new Error("Failed to generate embedding");
  }
};
