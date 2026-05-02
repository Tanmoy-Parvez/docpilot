import { Router } from "express";
import { uploadController } from "../controllers/upload.controller";
import { queryController } from "../controllers/query.controller";
import multer from "multer";

const router = Router();

const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), uploadController);

router.post("/ask", queryController);

export default router;
