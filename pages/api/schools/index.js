import pool from "../../../lib/db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const [rows] = await pool.query("SELECT id, name, address, city, image FROM schools ORDER BY id DESC");

      const data = rows.map((row) => ({
        ...row,
        image: row.image ? `/schoolImages/${row.image}` : null,
      }));

      res.status(200).json({ schools: data });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Database query failed" });
    }
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
