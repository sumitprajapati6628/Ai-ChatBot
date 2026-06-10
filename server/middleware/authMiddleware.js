// import jwt from "jsonwebtoken";

// export function authMiddleware(req, res, next) {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ error: "No token provided" });
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded; // { id, email }
//     next();
//   } catch (err) {
//     console.error("Auth Error:", err);
//     return res.status(401).json({ error: "Invalid token" });
//   }
// }

// // 👇 If you prefer "protect", export alias
// export const protect = authMiddleware;






import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export async function authMiddleware(req, res, next) {
  try {
    const a = req.headers.authorization || req.query.token || req.headers["x-access-token"];
    if (!a) return res.status(401).json({ error: "No token provided" });
    const token = a.startsWith("Bearer ") ? a.slice(7) : a;
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    // payload contains id,email,role
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized" });
  }
}
