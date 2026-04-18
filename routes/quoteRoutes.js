import express from "express";
import { sendQuote } from "../controllers/quoteController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/", upload.single("file"), sendQuote);

export default router;