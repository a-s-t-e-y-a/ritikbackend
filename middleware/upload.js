import multer from "multer";

const storage = multer.memoryStorage(); // no file save, just memory
export const upload = multer({ storage });