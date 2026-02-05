console.log("🚀 Starting AI evaluation...");

const mysql = require('mysql2/promise');

function randomScore() {
  // realistic AI-like scores (60–100)
  return Math.floor(Math.random() * 41) + 60;
}

async function run() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'Singhsi@324',
      database: 'recycling_manager'
    });

    console.log("✅ Connected to MySQL");

    // get all candidates
    const [candidates] = await connection.query(
      "SELECT id FROM candidates"
    );

    // clear old evaluations
    await connection.query("DELETE FROM evaluations");
    await connection.query("DELETE FROM rankings");

    console.log("Evaluating candidates...");

    // generate AI scores
    for (const c of candidates) {
      const crisis = randomScore();
      const sustainability = randomScore();
      const motivation = randomScore();

      const total = crisis + sustainability + motivation;

      await connection.query(
        `INSERT INTO evaluations
        (candidate_id, crisis_management, sustainability, team_motivation, total_score)
        VALUES (?, ?, ?, ?, ?)`,
        [c.id, crisis, sustainability, motivation, total]
      );
    }

    console.log("✅ Evaluations inserted!");

    // ranking (highest score first)
    await connection.query(`
      INSERT INTO rankings (candidate_id, rank_position)
      SELECT candidate_id,
             RANK() OVER (ORDER BY total_score DESC)
      FROM evaluations
    `);

    console.log("✅ Rankings calculated!");

    await connection.end();

    console.log("🎉 Done!");

  } catch (err) {
    console.error("❌ ERROR:", err);
  }
}

run();