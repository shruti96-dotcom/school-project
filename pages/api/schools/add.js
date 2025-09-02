// pages/api/schools/add.js
import multer from "multer";
import path from "path";
import fs from "fs";
import pool from "../../../lib/db";

// Ensure upload directory exists
const uploadDir = path.join(process.cwd(), "public/schoolImages");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage });

export const config = {
  api: {
    bodyParser: false, // ✅ Needed for multer to handle file uploads
  },
};

export default function handler(req, res) {
  if (req.method === "POST") {
    upload.single("image")(req, res, async (err) => {
      if (err) {
        console.error("Upload error:", err);
        return res
          .status(500)
          .json({ error: "Upload error: " + err.message });
      }

      try {
        // Debug logs
        console.log("req.body:", req.body);
        console.log("req.file:", req.file);

        const { name, address, city, state, contact, email_id } = req.body;
        const image = req.file ? req.file.filename : null;

        // Insert into DB
        await pool.query(
          "INSERT INTO schools (name, address, city, state, contact, email_id, image) VALUES (?, ?, ?, ?, ?, ?, ?)",
          [name, address, city, state, contact, email_id, image]
        );

        res
          .status(200)
          .json({ success: true, message: "School added successfully!" });
      } catch (dbError) {
        console.error("DB Error:", dbError);
        res.status(500).json({ error: "Database error" });
      }
    });
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
