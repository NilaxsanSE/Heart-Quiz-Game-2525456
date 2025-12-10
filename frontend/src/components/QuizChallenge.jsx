import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./QuizChallenge.css";
import Swal from 'sweetalert2';

const QuizChallenge = () => {
  const [quizData, setQuizData] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Game tracking
  const [score, setScore] = useState(
    () => Number(localStorage.getItem("score")) || 0
  );
  const [level, setLevel] = useState(
    () => Number(localStorage.getItem("level")) || 1
  );
  const [chances, setChances] = useState(
    () => Number(localStorage.getItem("chances")) || 3
  );

  // Fetch quiz
  useEffect(() => {
    fetchQuiz();
  }, []);

  const fetchQuiz = async () => {
    try {
      const res = await fetch(
        "https://opentdb.com/api.php?amount=1&type=multiple&category=18"
      );
      const data = await res.json();
      const questionData = data.results[0];
      const allAnswers = [
        ...questionData.incorrect_answers,
        questionData.correct_answer,
      ].sort(() => Math.random() - 0.5);
      setQuizData({
        question: questionData.question,
        correct_answer: questionData.correct_answer,
        answers: allAnswers,
      });
    } catch (error) {
      setFeedback("⚠️ Could not load quiz. Try again.");
    } finally {
      setLoading(false);
    }
  };

/* chatgpt generated */
  const showGameOver = (message) => {
    Swal.fire({
      title: "💔 GAME OVER!",
      text: message,
      icon: "error",
      iconColor: "#ff4b5c",
      background: "linear-gradient(135deg, #1c226bff, #b31111ff)",
      color: "#ffffff",
      width: "300px",
      padding: "1.5em",
    allowOutsideClick: false, 
    allowEscapeKey: false, 
      confirmButtonColor: "#ff8c00",
      confirmButtonText: "Restart",
      showClass: { popup: "animate__animated animate__fadeInDown" },
      hideClass: { popup: "animate__animated animate__fadeOutUp" },
      customClass: {
        popup: "quizover-popup",
        title: "quizover-title",
        confirmButton: "quizover-btn",
      },
    }).then((result) => {
      if(result.isConfirmed){
      
      localStorage.setItem("score", 0);
      localStorage.setItem("level", 1);
      localStorage.setItem("chances", 3);
      navigate("/");
      }
      
    });
  };

  const handleAnswer = async (answer) => {
    if (!quizData) return;
    setSelectedAnswer(answer);

    const correct = answer === quizData.correct_answer;

    if (correct) {
      const newScore = score + 5;
      const nextLevel = level + 1;

      setScore(newScore);
      setLevel(nextLevel);

      // updates
      localStorage.setItem("score", newScore);
      localStorage.setItem("level", nextLevel);
      localStorage.setItem("chances", chances);

      // Update highest score only on correct answer
      const highestScore = Number(localStorage.getItem("highestScore")) || 0;
      if (newScore > highestScore) {
        localStorage.setItem("highestScore", newScore);
      }


      setFeedback("🎉 Correct! +5 points!");
      setTimeout(() => navigate("/game"), 1500);
    } else {
      const remaining = chances - 1;

      if (remaining <= 0) {
        showGameOver(" You've lost all 3 chances!");
        setTimeout(() => {
          localStorage.setItem("score", 0);
          localStorage.setItem("level", 1);
          localStorage.setItem("chances", 3);
          navigate("/");
        }, 2000);
      } else {
        localStorage.setItem("chances", remaining);
        setChances(remaining);
        setFeedback(`❌ Wrong answer! ${remaining} chances left.`);
        setTimeout(() => navigate("/game"), 1500);
      }
    }
  };

  return (
    <div className="quiz-root">
      <button className="home-btn" onClick={() => navigate("/")}>
        🏠 Home
      </button>

      <div className="quiz-layout">
        <div className="quiz-left">
          <div className="quiz-emoji">🎯</div>
          <h1 className="quiz-title">Quiz Challenge</h1>
          <div className="quiz-subtitle">
            <div className="hud-item hud-score">⭐ Score: {score}</div>
            <div className="hud-item hud-chances">❤️ {chances} Left</div>
            <div className="hud-item hud-level">🏅 Level: {level}</div>
          </div>
        </div>

        <div className="quiz-right">
          {loading ? (
            <p className="quiz-loading">Loading question...</p>
          ) : (
            quizData && (
              <div className="quiz-card">
                <h2
                  className="quiz-question"
                  dangerouslySetInnerHTML={{ __html: quizData.question }}
                />
                <div className="quiz-answers">
                  {quizData.answers.map((answer, i) => (
                    <button
                      key={i}
                      onClick={() => handleAnswer(answer)}
                      className={`quiz-btn ${
                        selectedAnswer
                          ? answer === quizData.correct_answer
                            ? "correct"
                            : selectedAnswer === answer
                            ? "wrong"
                            : ""
                          : ""
                      }`}
                      dangerouslySetInnerHTML={{ __html: answer }}
                      disabled={!!selectedAnswer}
                    />
                  ))}
                </div>

                {feedback && (
                  <p
                    className={`quiz-feedback ${
                      feedback.includes("Correct")
                        ? "correct-text"
                        : "wrong-text"
                    }`}
                  >
                    {feedback}
                  </p>
                )}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizChallenge;
