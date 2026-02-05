import { useEffect, useState } from "react";

export default function App() {
  const [leaders, setLeaders] = useState([]);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/leaderboard")
      .then(res => res.json())
      .then(setLeaders)
      .catch(console.error);

    fetch("http://localhost:5000/candidates")
      .then(res => res.json())
      .then(setCandidates)
      .catch(console.error);
  }, []);

  return (
    <div style={{ padding: 40, fontFamily: "Arial" }}>

      {/* ================= Leaderboard ================= */}
      <h2>🏆 Leaderboard</h2>

      {leaders.length === 0 ? (
        <p>Loading leaderboard...</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {leaders.map((c, i) => (
              <tr key={i}>
                <td>{c.rank_position}</td>
                <td>{c.name}</td>
                <td>{c.total_score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ================= Candidate Cards ================= */}
      <h2 style={{ marginTop: 40 }}>👤 Candidate Cards</h2>

      {candidates.length === 0 ? (
        <p>Loading candidates...</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 15 }}>
          {candidates.slice(0, 12).map((c) => (
            <div
              key={c.id}
              style={{
                border: "1px solid #ccc",
                padding: 12,
                width: 250,
                borderRadius: 8
              }}
            >
              <b>{c.name}</b>
              <p>Experience: {c.years_experience} yrs</p>
              <p>{c.skills}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}



