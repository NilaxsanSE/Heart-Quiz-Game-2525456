import React from "react";
import { useNavigate } from "react-router-dom";
import "./HowToPlay.css";

const HowToPlay = () => {
  const navigate = useNavigate();

  return (
    <div className="howto-container">
      <button className="home-btn" onClick={() => navigate("/")}>
        🏠
        <span>Home</span>
      </button>

      <div className="howto-card">
        <h1 className="howto-title">🎮 HOW TO PLAY</h1>
        <p className="howto-intro">
          Welcome, player! Follow these simple steps to play the Heart Puzzle & Quiz Challenge Game:
        </p>

        <ol className="howto-steps">
          <li>Click <strong>Start Game 🚀</strong> on the home page.</li>
          <li>You’ll first enter the <strong>Feed the Bunny 🐰</strong> challenge.</li>
          <li>Look carefully and <strong>count the carrots Before the Times Out🥕</strong> shown in the puzzle image.</li>
          
          <li>Enter your answer in the box and submit.</li>
          <li>
            If your answer is <strong>correct</strong> ✅ you’ll move to the <strong>Quiz Challenge 🎯</strong>.
          </li>
          <li>
            If your answer is <strong>wrong</strong> ❌ the game restarts from the beginning so try again!
          </li>
          <li>
            In the Quiz Challenge, choose the right answer to earn extra points.
          </li>
          <li>
            Quiz have 3 chances, You can continue your game untill you lost your all chances.
          </li>
          <li>
            <strong>Scoring system:</strong>
            <ul>
              <li>🎯 Both answers correct = <strong>+10 points</strong></li>
              <li>🥕 Only bunny challenge correct = <strong>+5 points</strong></li>
            </ul>
            <li> If you got Both Answer are correct the game level <strong>increse </strong>one, The timer 
              seconds will <strong>decrease</strong></li>
          </li>
          <li>
            Keep playing to beat your highest score and reach the top of the 🏆 Leaderboard!
          </li>
        </ol>

        <button className="start-btn" onClick={() => navigate("/game")}>
          Start Game 🚀
        </button>
      </div>
    </div>
  );
};

export default HowToPlay;
