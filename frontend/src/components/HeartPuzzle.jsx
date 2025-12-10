import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./HeartPuzzle.css";
import Swal from "sweetalert2";

const HeartPuzzle = () => {
  const [puzzle, setPuzzle] = useState(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(true);
  const [timer, setTimer] = useState(5);
  const [progress, setProgress] = useState(100);
  const [score, setScore] = useState(
    () => Number(localStorage.getItem("score")) || 0
  );
  const [level, setLevel] = useState(
    () => Number(localStorage.getItem("level")) || 1
  );
  const [chances, setChances] = useState(
    () => Number(localStorage.getItem("chances")) || 3
  );
  const navigate = useNavigate();

  // Set timer dynamically based on level
  useEffect(() => {
    let timeLimit = 10 - (level - 1);
    if (timeLimit < 5) timeLimit = 5;
    setTimer(timeLimit);
  }, [level]);

  // Fetch puzzle
  useEffect(() => {
    const fetchPuzzle = async () => {
      try {
        const url = "https://marcconrad.com/uob/heart/api.php";
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network error");
        const data = await response.json();
        setPuzzle(data);
      } catch (error) {
        setFeedback("⚠️ Could not load puzzle. Please refresh.");
      } finally {
        setLoading(false);
      }
    };
    fetchPuzzle();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (loading || feedback) return;
    if (timer === 0) {
      showGameOver("⏰ Time's up!");
      return;
    }
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
      setProgress((prev) => prev - 100 / timer);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer, loading, feedback]);

  /* chatgpt generated */
  const showGameOver = (msg) => {
    Swal.fire({
      title: "GAME OVER 💣!",
      text: msg + " Try again next time!",
      icon: "error",
      iconColor: "#ff0000ff",
      background: "linear-gradient(135deg, #dc3737e9, #0000009e)",
      color: "#ffffff",
      width: "350px",
      padding: "1.5em",
    allowOutsideClick: false,
    allowEscapeKey: false, 
      confirmButtonColor: "#ff8c00ff",
      confirmButtonText: "Restart",
      showClass: {
        popup: "animate__animated animate__bounceIn",
      },
      hideClass: {
        popup: "animate__animated animate__fadeOut",
      },
      customClass: {
        popup: "gameover-popup",
        confirmButton: "gameover-btn",
        title: "gameover-title",
      },
    }).then(() => {
      
      localStorage.setItem("score", 0);
      localStorage.setItem("level", 1);
      localStorage.setItem("chances", 3);
      navigate("/");
      
    });
  };

  // Check answer
  const checkAnswer = async () => {
    if (!puzzle) return;

    const correct = Number(userAnswer) === puzzle.carrots;

    if (correct) {
      const newScore = score + 5;

      // Update score & highest score 
      setScore(newScore);
      localStorage.setItem("score", newScore);
      localStorage.setItem("level", level);
      localStorage.setItem("chances", chances);

      const highestScore = Number(localStorage.getItem("highestScore")) || 0;
      if (newScore > highestScore) {
        localStorage.setItem("highestScore", newScore);
      }

      // update in backend if user logged in
      const user = JSON.parse(localStorage.getItem("user"));
      if (user?.email) {
        await fetch("http://localhost:4000/api/score/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email, score: newScore }),
        });
      }

      setFeedback("🐰 Correct! +5 points!");
      setTimeout(() => navigate("/quiz"), 1500);
    } else {
      showGameOver(`The correct answer was ${puzzle.carrots}.`);
    }
  };

  return (
    <div className="hp-root">
      <div className="top-bar">
        <button className="home-btn" onClick={() => navigate("/")}>
          🏠 Home
        </button>
      </div>

      <div className="hp-container">
        <div className="hp-left">
          <div className="rabbit bounce">🐰</div>
          <h1 className="hp-title">Feed the Bunny!</h1>
          <p className="hp-subtitle">
            Count the carrots before time runs out 🥕
          </p>

          <div className="timer-bar">
            <div
              className="progress"
              style={{
                width: `${(timer / (10 - Math.min(level - 1, 5))) * 100}%`,
              }}
            ></div>
          </div>
          <p className="timer-text">⏱️ {timer}s left</p>

          <div className="hud-container">
            <div className="hud-item hud-score">⭐ Score: {score}</div>
            <div className="hud-item hud-level">🏅 Level: {level}</div>
            <div className="hud-item hud-chances">❤️ Chances: {chances}</div>
          </div>
        </div>

        <div className="hp-right">
          {loading ? (
            <p className="hp-loading">Loading puzzle...</p>
          ) : (
            puzzle && (
              <div className="hp-card">
                <img
                  src={puzzle.question}
                  alt="Heart Puzzle"
                  className="hp-image"
                />
                <input
                  type="number"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Enter carrot count"
                  className="hp-input"
                />
                <button onClick={checkAnswer} className="hp-check-btn">
                  Submit Answer
                </button>
                {feedback && <p className="hp-feedback">{feedback}</p>}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default HeartPuzzle;
