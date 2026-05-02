import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import router from "./routes";

const app: Application = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Welcome to RAG API 🚀",
    status: "running",
  });
});

app.use("/api/v1", router);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: "Route Not Found!",
    path: req.originalUrl,
  });
});

export default app;
