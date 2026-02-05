const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();

app.use(cors()); // VERY IMPORTANT (frontend ↔ backend)
app.use(express.json());

/* ==============================
   DATABASE CONNECTION
============================== */

const dbConfig = {
  host: "localhost",
  user: "root",
  password: "Singhsi@324", // ← put your MySQL password
  database: "recycling_manager",
};

let db;

async function connectDB() {
  db = await mysql.createConnection(dbConfig);
  console.log("✅ Connected to MySQL");
}

/* ==============================
   ROUTES
============================== */

/*
  GET /leaderboard
  Returns top 10 ranked candidates
*/
app.get("/leaderboard", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        c.name,
        e.total_score,
        r.rank_position
      FROM rankings r
      JOIN candidates c ON r.candidate_id = c.id
      JOIN evaluations e ON e.candidate_id = c.id
      ORDER BY r.rank_position ASC
      LIMIT 10
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Leaderboard query failed" });
  }
});


/*
  GET /candidates
  Returns all candidate profiles
*/
app.get("/candidates", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT id, name, years_experience, skills
      FROM candidates
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Candidates query failed" });
  }
});


/*
  GET /
  simple health check
*/
app.get("/", (req, res) => {
  res.send("Backend running ✅");
});


/* ==============================
   START SERVER
============================== */

const PORT = 5000;

async function start() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
  });
}

start();
