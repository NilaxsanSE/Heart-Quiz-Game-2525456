import React, { useEffect, useState } from "react";
import "./Leaderboard.css";
import { useNavigate } from "react-router-dom";

const Leaderboard = () => {
  const [players, setPlayers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/score/leaderboard");
        const data = await res.json();
        if (data.success) setPlayers(data.leaderboard);
      } catch (error) {
        console.error("Error fetching leaderboard:", error);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="leaderboard-container">
      <button className="home-btn" onClick={() => navigate("/")}>🏠 Home</button>
      <h1 className="leaderboard-title">🏆 Leaderboard 🏆</h1>

      {players.length === 0 ? (
        <p>Loading leaderboard...</p>
      ) : (
        <>
          <div className="podium">
            {players[1] && (
              <div className="second place">
                <span className="medal">🥈</span>
                <p className="name">{players[1].name}</p>
                <p className="score">{players[1].highestScore || 0}</p>
              </div>
            )}

            {players[0] && (
              <div className="first place">
                <span className="medal">🥇</span>
                <p className="name">{players[0].name}</p>
                <p className="score">{players[0].highestScore || 0}</p>
              </div>
            )}

            {players[2] && (
              <div className="third place">
                <span className="medal">🥉</span>
                <p className="name">{players[2].name}</p>
                <p className="score">{players[2].highestScore || 0}</p>
              </div>
            )}
          </div>

          <div className="leaderboard-list">
            {players.slice(3).map((player, index) => (
              <div key={index} className="leaderboard-row">
                <span className="rank">{index + 4}</span>
                <span className="player-name">{player.name}</span>
                <span className="player-score">{player.highestScore || 0}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Leaderboard;
