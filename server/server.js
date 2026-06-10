
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";

// import pool from "./config/db.js"; 
// import authRoutes from "./routes/authRoutes.js";
// import chatRoutes from "./routes/chatRoutes.js";
// import fileRoutes from "./routes/fileRoutes.js";

// dotenv.config();

// const app = express();

// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   })
// );

// app.use(express.json());

// async function testDB() {
//   try {
//     await pool.query("SELECT 1");
//     console.log("🟢 MySQL Connected Successfully");
//   } catch (err) {
//     console.error("🔴 MySQL Connection Error:", err);
//   }
// }
// testDB();
// app.use("/api/auth", authRoutes);
// app.use("/api/chat", chatRoutes);
// app.use("/api/files", fileRoutes);

// app.use((req, res) => {
//   res.status(404).json({ error: "Route not found" });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));






import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import pool from "./config/db.js"; // ensure DB initializes

dotenv.config();

const app = express();
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/files", fileRoutes);

// default 404 handler for API
app.use((req,res) => res.status(404).json({error:"Not found"}));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
