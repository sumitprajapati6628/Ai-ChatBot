// import fs from "fs";
// import pool from "../config/db.js";
// import Tesseract from "tesseract.js";

// // ✅ Use pdf-parse safely in ES Modules
// import { createRequire } from "module";
// const require = createRequire(import.meta.url);
// const pdfParse = require("pdf-parse");

// /**
//  * Upload + Extract PDF or Image
//  */
// export async function uploadFile(req, res) {
//   try {
//     const userId = req.user.id;
//     const file = req.file;

//     if (!file) {
//       return res.status(400).json({ error: "No file uploaded" });
//     }

//     let extractedText = "";
//     let fileType = "";
//     const filePath = file.path;

//     // -------------------------------
//     // 📄 PDF Extraction
//     // -------------------------------
//     if (file.mimetype === "application/pdf") {
//       const buffer = fs.readFileSync(filePath);
//       const data = await pdfParse(buffer); 
//       extractedText = data.text;
//       fileType = "pdf";
//     }

//     // -------------------------------
//     // 🖼️ IMAGE (OCR)
//     // -------------------------------
//     else if (file.mimetype.startsWith("image/")) {
//       const result = await Tesseract.recognize(filePath, "eng");
//       extractedText = result.data.text;
//       fileType = "image";
//     }

//     // -------------------------------
//     // ❌ Unsupported
//     // -------------------------------
//     else {
//       return res.status(400).json({
//         error: "Only PDF and Image files are supported."
//       });
//     }

//     // -------------------------------
//     // 💾 Save Document in DB
//     // -------------------------------
//     await pool.query(
//       `INSERT INTO documents (user_id, filename, original_name, file_type, extracted_text)
//        VALUES (?, ?, ?, ?, ?)`,
//       [
//         userId,
//         file.filename,
//         file.originalname,
//         fileType,
//         extractedText
//       ]
//     );

//     return res.json({
//       ok: true,
//       message: "File uploaded & processed successfully!",
//       preview: extractedText.slice(0, 500) + "..."
//     });

//   } catch (err) {
//     console.error("❌ File Upload Error:", err);
//     return res.status(500).json({ error: "Server error" });
//   }
// }





import fs from "fs";
import path from "path";
import { extractPDF } from "../utils/pdfParser.js";
import pool from "../config/db.js";

export async function uploadFile(req, res) {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "No file uploaded" });

    const filePath = path.join("uploads", file.filename);
    const ext = path.extname(file.originalname).toLowerCase();

    let extracted_text = "";

    if (ext === ".pdf") {
      extracted_text = await extractPDF(filePath);
    } else {
      extracted_text = "Unsupported file format";
    }

    await pool.query(
      "INSERT INTO documents (user_id, filename, original_name, file_type, extracted_text) VALUES (?,?,?,?,?)",
      [req.user.id, file.filename, file.originalname, "pdf", extracted_text]
    );

    return res.json({ message: "File uploaded", extracted_text });
  } catch (err) {
    console.error("Upload Error:", err);
    res.status(500).json({ error: "File upload failed" });
  }
}
