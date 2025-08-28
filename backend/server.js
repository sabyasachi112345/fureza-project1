import express from "express";
import mysql from "mysql2";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "Sabya@143",       // your MySQL password
  database: "job_portal", // your DB name
});

db.connect((err) => {
  if (err) {
    console.error("❌ DB connection failed:", err);
    return;
  }
  console.log("✅ MySQL connected");
});

// ✅ API route: Save feedback
app.post("/feedback", (req, res) => {
  const { job_id, user_id, comments, rating } = req.body;

  if (!job_id || !user_id || !comments || !rating) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql = "INSERT INTO feedback (job_id, user_id, comments, rating) VALUES (?, ?, ?, ?)";
  db.query(sql, [job_id, user_id, comments, rating], (err, result) => {
    if (err) {
      console.error("❌ Insert error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ message: "✅ Feedback stored successfully", feedbackId: result.insertId });
  });
});

// ✅ API route: Fetch all feedback
app.get("/feedback", (req, res) => {
  db.query("SELECT * FROM feedback ORDER BY id DESC", (err, results) => {
    if (err) {
      console.error("❌ Fetch error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// ✅ Start server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
