

console.log("🚀 Script starting...");

const { faker } = require('@faker-js/faker');
const mysql = require('mysql2/promise');

async function run() {
  try {
    const connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'YOUR_REAL_PASSWORD_HERE',
      database: 'recycling_manager'
    });

    console.log("✅ Connected to MySQL");

    const skillsPool = [
      "Lean Manufacturing",
      "Waste Management",
      "Safety Compliance",
      "Team Leadership",
      "Sustainability Strategy",
      "Process Optimization",
      "Logistics",
      "KPI Tracking"
    ];

    function randomSkills() {
      return skillsPool.sort(() => 0.5 - Math.random()).slice(0, 3).join(", ");
    }

    for (let i = 0; i < 40; i++) {
      await connection.query(
        "INSERT INTO candidates (name, years_experience, skills) VALUES (?, ?, ?)",
        [
          faker.person.fullName(),
          faker.number.int({ min: 2, max: 15 }),
          randomSkills()
        ]
      );
    }

    console.log("✅ 40 candidates inserted!");
    await connection.end();

  } catch (err) {
    console.error("❌ ERROR:", err);
  }
}

run();