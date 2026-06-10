import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";

app.use("/api/auth", authRoutes);

dotenv.config();  // Load all variables from .env
const express = require('express');
const app = express();

console.log(app)

app.listen(8080, () => {
      console.log('server listening on port 8080')
})