// pages/api/schools.js
import db from "../../db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const [rows] = await db.query("SELECT id, name, address, image FROM schools");
      res.status(200).json({ schools: rows });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Database query failed" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
