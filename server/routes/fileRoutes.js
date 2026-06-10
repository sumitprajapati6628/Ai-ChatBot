// import express from "express";
// import multer from "multer";
// import { protect } from "../middleware/authMiddleware.js";
// import { uploadFile } from "../controllers/fileController.js";

// const router = express.Router();

// // -------- Multer Setup ----------
// const upload = multer({
//   dest: "uploads/",
//   limits: { fileSize: 20 * 1024 * 1024 } // 20MB
// });

// // -------- Routes ----------
// router.post("/upload", protect, upload.single("file"), uploadFile);

// export default router;


import express from "express";
import multer from "multer";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { uploadFile } from "../controllers/fileController.js";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/upload", authMiddleware, upload.single("file"), uploadFile);

export default router;
