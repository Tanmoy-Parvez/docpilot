import { Request, Response } from "express";
import { runRAG } from "../services/rag.service";

export const queryController = async (req: Request, res: Response) => {
  try {
    const { fileId, question } = req.body;

    const result = await runRAG({ fileId, question });

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Query failed",
    });
  }
};
