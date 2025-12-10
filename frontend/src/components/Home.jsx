import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [userName, setUserName] = useState("Guest Player");
  const [highestScore, setHighestScore] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user")) || { name: "Guest Player", email: null };
    setUserName(user.name);

    const fetchHighestScore = async () => {
      try {
        // If the user is logged in, fetch score from backend
        if (user.email) {
          const res = await fetch(`http://localhost:4000/api/score/leaderboard`);
          const data = await res.json();
          if (data.success && data.leaderboard.length > 0) {
            // Find this user's score in the leaderboard
            const currentUser = data.leaderboard.find(
              (p) => p.name === user.name || p.email === user.email
            );
            setHighestScore(currentUser ? currentUser.highestScore || 0 : 0);
          } else {
            setHighestScore(0);
          }
        } else {
          // Guest player
          const savedHighestScore = Number(localStorage.getItem("highestScore")) || 0;
          setHighestScore(savedHighestScore);
        }
      } catch (error) {
        console.error("Error fetching score:", error);
        setHighestScore(0);
      }
    };

    fetchHighestScore();
  }, []);

  const startGame = () => {
    navigate("/game");
  };

  const openLeaderboard = () => {
    navigate("/leaderboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/user";
  };

  return (
    <div className="home-container">
      
      <div className="top-bar">
        <span className="user-name">👋 {userName}</span>
        <div className="right-top">
          <button className="howtoplay" onClick={() => navigate("/howtoplay")}>
            ❔
          </button>
          <button className="leaderboard-btn" onClick={openLeaderboard}>
            🏆 Leaderboard
          </button>
          <button className="log-out" onClick={handleLogout}>
            LogOut
          </button>
        </div>
      </div>

      
      <div className="home-card">
        <h1>Welcome to the Challenge!</h1>
        <p className="subtitle">Are you ready to test your brain?</p>

        <div className="score-section">
          <h2>HIGHEST SCORE: {highestScore}</h2>
        </div>

        <button onClick={startGame} className="start-btn">
          Start Game 🚀
        </button>
      </div>
    </div>
  );
};

export default Home;
