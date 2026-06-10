// // server/routes/authRoutes.js
// import express from "express";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import pool from "../config/db.js";


// const router = express.Router();

// // Generate JWT
// function generateToken(id) {
//   return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
// }

// // ----------------------
// // REGISTER
// // ----------------------
// router.post("/register", async (req, res) => {
//   try {
//     const { role, email, mobile, password } = req.body;

//     if (!role || !email || !mobile || !password)
//       return res.status(400).json({ error: "All fields required" });

//     // Check existing user
//     const [exists] = await pool.query(
//       "SELECT id FROM users WHERE email = ?",
//       [email]
//     );
//     if (exists.length)
//       return res.status(400).json({ error: "Email already registered" });

//     // Hash password
//     const hash = await bcrypt.hash(password, 10);

//     // Insert new user
//     const [result] = await pool.query(
//       `INSERT INTO users (role, email, mobile, password_hash) 
//        VALUES (?, ?, ?, ?)`,
//       [role, email, mobile, hash]
//     );

//     const user = { id: result.insertId, role, email, mobile };
//     const token = generateToken(result.insertId);

//     res.json({ user, token });
//   } catch (err) {
//     console.error("Register Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// // ----------------------
// // LOGIN
// // ----------------------
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const [rows] = await pool.query(
//       "SELECT * FROM users WHERE email = ?",
//       [email]
//     );

//     if (!rows.length)
//       return res.status(400).json({ error: "Invalid email or password" });

//     const user = rows[0];

//     // Compare password
//     const isMatch = await bcrypt.compare(password, user.password_hash);
//     if (!isMatch)
//       return res.status(400).json({ error: "Invalid email or password" });

//     const token = generateToken(user.id);

//     res.json({
//       user: {
//         id: user.id,
//         role: user.role,
//         email: user.email,
//         mobile: user.mobile,
//       },
//       token,
//     });
//   } catch (err) {
//     console.error("Login Error:", err);
//     res.status(500).json({ error: "Server error" });
//   }
// });

// export default router;




import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { role, email, mobile, password } = req.body;
    if (!email || !password || !role || !mobile) return res.status(400).json({ error: "Missing fields" });

    const [exists] = await pool.query("SELECT id FROM users WHERE email=?", [email]);
    if (exists.length > 0) return res.status(400).json({ error: "User already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query("INSERT INTO users (role, email, mobile, password_hash) VALUES (?,?,?,?)",
      [role, email, mobile, hashed]);

    const user = { id: result.insertId, role, email, mobile };
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ user, token });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Missing fields" });

    const [rows] = await pool.query("SELECT * FROM users WHERE email=?", [email]);
    if (rows.length === 0) return res.status(400).json({ error: "User not found" });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: "Wrong password" });

    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ user: { id: user.id, role: user.role, email: user.email, mobile: user.mobile }, token });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;

