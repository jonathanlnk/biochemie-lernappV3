import { useState, useEffect } from "react";
import Home from "./components/Home.jsx";
import Learn from "./components/Learn.jsx";
import Quiz from "./components/Quiz.jsx";
import Flashcards from "./components/Flashcards.jsx";
import Generator from "./components/Generator.jsx";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [currentTopic, setCurrentTopic] = useState(null);
  const [stats, setStats] = useState(() => {
    try { return JSON.parse(localStorage.getItem("lernapp_stats_v2")) || { totalQuizzes: 0, totalCorrect: 0, totalQuestions: 0 }; }
    catch { return { totalQuizzes: 0, totalCorrect: 0, totalQuestions: 0 }; }
  });

  useEffect(() => { localStorage.setItem("lernapp_stats_v2", JSON.stringify(stats)); }, [stats]);

  const go = (s, t = null) => { setScreen(s); setCurrentTopic(t); };

  function onQuizDone(score, total) {
    setStats(s => ({ ...s, totalQuizzes: s.totalQuizzes + 1, totalCorrect: s.totalCorrect + score, totalQuestions: s.totalQuestions + total }));
  }

  return (
    <div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100svh", background: "#080d1a" }}>
      {screen === "home"       && <Home onLearn={t => go("learn", t)} onQuiz={t => go("quiz", t)} onFlash={t => go("flash", t)} onGenerator={() => go("generator")} stats={stats} />}
      {screen === "learn"      && <Learn topic={currentTopic} onBack={() => go("home")} onQuiz={() => go("quiz", currentTopic)} onFlash={() => go("flash", currentTopic)} />}
      {screen === "quiz"       && <Quiz topic={currentTopic} onBack={() => go("home")} onDone={onQuizDone} />}
      {screen === "flash"      && <Flashcards topic={currentTopic} onBack={() => go("home")} />}
      {screen === "generator"  && <Generator onBack={() => go("home")} onQuiz={t => go("quiz", t)} onFlash={t => go("flash", t)} />}
    </div>
  );
}
