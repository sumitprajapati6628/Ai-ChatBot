// import pool from "../config/db.js";
// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";
// dotenv.config();

// const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

// export async function register(req, res) {
//   try {
//     const { role, email, mobile, password } = req.body;
//     if (!role || !email || !mobile || !password) return res.status(400).json({ error: "Missing fields" });

//     const hash = await bcrypt.hash(password, 10);
//     const [result] = await pool.query(
//       "INSERT INTO users (role, email, mobile, password_hash) VALUES (?, ?, ?, ?)",
//       [role, email, mobile, hash]
//     );
//     const userId = result.insertId;
//     const token = jwt.sign({ id: userId, email, role }, JWT_SECRET, { expiresIn: "7d" });
//     return res.json({ ok: true, token, user: { id: userId, email, role, mobile } });
//   } catch (err) {
//     console.error(err);
//     if (err?.code === "ER_DUP_ENTRY") return res.status(400).json({ error: "Email already exists" });
//     return res.status(500).json({ error: "Server error" });
//   }
// }

// export async function login(req, res) {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) return res.status(400).json({ error: "Missing fields" });

//     const [rows] = await pool.query("SELECT id, role, email, password_hash, mobile FROM users WHERE email = ?", [email]);
//     if (!rows.length) return res.status(400).json({ error: "Invalid credentials" });

//     const user = rows[0];
//     const ok = await bcrypt.compare(password, user.password_hash);
//     if (!ok) return res.status(400).json({ error: "Invalid credentials" });

//     const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
//     return res.json({ ok: true, token, user: { id: user.id, email: user.email, role: user.role, mobile: user.mobile } });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ error: "Server error" });
//   }
// }





import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import pool from "../config/db.js";
dotenv.config();

function makeToken(user) {
  return jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

export async function registerUser(req, res) {
  try {
    const { role = "student", email, mobile = "", password } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const [exists] = await pool.query("SELECT id FROM users WHERE email = ?", [email]);
    if (exists.length > 0) return res.status(400).json({ error: "User already exists" });

    const hash = await bcrypt.hash(password, 10);
    const [result] = await pool.query("INSERT INTO users (role, email, mobile, password_hash) VALUES (?,?,?,?)", [role, email, mobile, hash]);

    const user = { id: result.insertId, role, email, mobile };
    const token = makeToken(user);
    res.json({ user, token });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Registration failed" });
  }
}

export async function loginUser(req, res) {
  try {
    const { email, password } = req.body;
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
    if (rows.length === 0) return res.status(400).json({ error: "User not found" });

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const safeUser = { id: user.id, email: user.email, role: user.role, mobile: user.mobile };
    const token = jwt.sign({ id: user.id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ user: safeUser, token });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
}
