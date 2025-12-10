import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import User from "./components/User";
import HeartPuzzle from "./components/HeartPuzzle";
import QuizChallenge from "./components/QuizChallenge";
import Leaderboard from "./components/LeaderBoard";
import Home from "./components/Home";
import HowToPlay from "./components/HowToPlay";

const App = () => {
  return (
    <Router>
      <AnimatedRoutes />
    </Router>
  );
};

// Animated Route Wrapper
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/user" element={<PageWrapper><User /></PageWrapper>} />
        <Route path="/game" element={<PageWrapper><HeartPuzzle /></PageWrapper>} />
        <Route path="/quiz" element={<QuizChallenge />}></Route>
        <Route path="/leaderboard" element={<PageWrapper><Leaderboard /></PageWrapper>} />
        <Route path="/howtoplay" element={<PageWrapper><HowToPlay /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

// Animation wrapper for each page
const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -30 }}
    transition={{ duration: 0.3, ease: "easeInOut" }}
    style={{ height: "100%" }}
  >
    {children}
  </motion.div>
);

export default App;
