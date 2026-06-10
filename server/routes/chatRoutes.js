// // // import express from "express";
// // // import { protect } from "../middleware/authMiddleware.js";
// // // import {
// // //   getConversations,
// // //   createConversation,
// // //   getMessages,
// // //   postMessage,
// // //   postMessageStream,
// // //   deleteConversation
// // // } from "../controllers/chatController.js";

// // // const router = express.Router();

// // // router.get("/", protect, getConversations);
// // // router.post("/", protect, createConversation);
// // // router.get("/:id", protect, getMessages);
// // // router.post("/:id", protect, postMessage);
// // // router.post("/:id/stream", protect, postMessageStream);

// // // // ⭐ NEW
// // // router.delete("/:id", protect, deleteConversation);

// // // export default router;



// // import express from "express";
// // import { protect } from "../middleware/authMiddleware.js";
// // import {
// //   getConversations,
// //   createConversation,
// //   getMessages,
// //   postMessage,
// //   postMessageStream,
// //   getConversationById,
// // } from "../controllers/chatController.js";

// // const router = express.Router();

// // // GET all conversations
// // router.get("/", protect, getConversations);

// // // GET one conversation by ID
// // router.get("/:id", protect, getConversationById);

// // // Create a new conversation
// // router.post("/", protect, createConversation);

// // // Get messages of conversation
// // router.get("/:id/messages", protect, getMessages);

// // // Send message (normal)
// // router.post("/:id/message", protect, postMessage);

// // // Stream AI reply
// // router.post("/:id/stream", protect, postMessageStream);

// // export default router;




// import { Router } from "express";
// import { authMiddleware } from "../middleware/authMiddleware.js";
// import {
//   getConversations,
//   createConversation,
//   getMessages,
//   postMessage,
//   postMessageStream
// } from "../controllers/chatController.js";

// const router = Router();

// router.get("/", authMiddleware, getConversations);
// router.post("/", authMiddleware, createConversation);

// router.get("/:id/messages", authMiddleware, getMessages);
// router.post("/:id/message", authMiddleware, postMessage);

// router.post("/:id/stream", authMiddleware, postMessageStream);

// export default router;






import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  getConversations,
  createConversation,
  getMessages,
  postMessage,
  postMessageStream,
  deleteConversation
} from "../controllers/chatController.js";

const router = express.Router();

router.get("/", authMiddleware, getConversations);
router.post("/", authMiddleware, createConversation);
router.get("/:id/messages", authMiddleware, getMessages);
router.post("/:id/message", authMiddleware, postMessage);
router.post("/:id/stream", authMiddleware, postMessageStream); // streaming endpoint
router.delete("/:id", authMiddleware, deleteConversation);

export default router;
