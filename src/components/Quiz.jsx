import { useState } from "react";
import { harnstoffQuestions, purinQuestions, pyrimidinQuestions } from "../data/topics.js";

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export default function Quiz({ topic, onBack, onDone }) {
  const baseQuestions = topic?.id === "harnstoff" ? harnstoffQuestions
    : topic?.id === "purin" ? purinQuestions
    : topic?.id === "pyrimidin" ? pyrimidinQuestions
    : topic?.questions || [];

  const [questions] = useState(() => shuffle(baseQuestions));
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [wrong, setWrong] = useState([]);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const q = questions[idx];

  function handleAnswer(i) {
    if (selected !== null) return;
    setSelected(i);
    if (i === q.correct) {
      const ns = streak + 1;
      setStreak(ns);
      if (ns > bestStreak) setBestStreak(ns);
      setScore(s => s + 1);
    } else {
      setStreak(0);
      setWrong(w => [...w, q]);
    }
  }

  function next() {
    if (idx + 1 >= questions.length) { setDone(true); onDone(score + (selected === q.correct ? 1 : 0), questions.length); return; }
    setIdx(i => i + 1); setSelected(null);
  }

  const finalScore = score + (done ? 0 : 0);
  const pct = Math.round((score / questions.length) * 100);
  const grade = pct >= 90 ? { label: "Ausgezeichnet!", emoji: "🏆", c: "#10b981" }
    : pct >= 75 ? { label: "Sehr gut!", emoji: "⭐", c: "#6366f1" }
    : pct >= 60 ? { label: "Gut!", emoji: "👍", c: "#f59e0b" }
    : { label: "Noch üben!", emoji: "📚", c: "#ec4899" };

  if (done) return (
    <div style={{ minHeight: "100svh", background: "#080d1a", color: "#e2e8f0", fontFamily: "-apple-system, Georgia, serif", display: "flex", flexDirection: "column", maxWidth: 430, margin: "0 auto" }}>
      <div style={{ background: "linear-gradient(160deg, #0f172a, #1a0a2e, #0f172a)", padding: "52px 24px 32px", paddingTop: "max(52px, env(safe-area-inset-top, 52px))", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 10 }}>{grade.emoji}</div>
        <div style={{ fontSize: 26, fontWeight: 300, color: grade.c }}>{grade.label}</div>
        <div style={{ fontSize: 48, fontWeight: 700, marginTop: 8 }}>{score}<span style={{ fontSize: 22, color: "#64748b" }}>/{questions.length}</span></div>
        <div style={{ fontSize: 14, color: "#64748b", marginTop: 4 }}>{pct}% richtig · Streak 🔥{bestStreak}</div>
      </div>
      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {wrong.length > 0 && (
          <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 14, padding: 14 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#f87171", marginBottom: 10 }}>📖 Nochmal anschauen</div>
            {wrong.map((wq, i) => (
              <div key={i} style={{ padding: "8px 0", borderBottom: i < wrong.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
                <div style={{ fontSize: 12, color: "#cbd5e1" }}>{wq.q}</div>
                <div style={{ fontSize: 11, color: "#10b981", marginTop: 4 }}>✓ {wq.options[wq.correct]}</div>
              </div>
            ))}
          </div>
        )}
        <button onClick={onBack} style={{ background: topic?.color, border: "none", borderRadius: 14, padding: "15px", fontSize: 15, fontWeight: 600, color: "#0a0f1e", cursor: "pointer", fontFamily: "inherit" }}>← Zurück zur Übersicht</button>
      </div>
    </div>
  );

  const progress = (idx / questions.length) * 100;

  return (
    <div style={{ minHeight: "100svh", background: "#080d1a", color: "#e2e8f0", fontFamily: "-apple-system, Georgia, serif", display: "flex", flexDirection: "column", maxWidth: 430, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(160deg, #0f172a, #1a0a2e, #0f172a)", padding: "52px 20px 14px", paddingTop: "max(52px, env(safe-area-inset-top, 52px))", borderBottom: "1px solid rgba(255,255,255,0.07)", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <button onClick={onBack} style={{ background: "none", border: "none", color: "#64748b", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}>← Abbrechen</button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {streak >= 2 && <span style={{ fontSize: 12, color: "#f59e0b" }}>🔥 {streak}</span>}
            <span style={{ fontSize: 13, color: "#64748b" }}>{idx + 1}/{questions.length}</span>
          </div>
        </div>
        <div style={{ height: 4, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
          <div style={{ height: "100%", width: `${progress}%`, background: `linear-gradient(90deg, ${topic?.color}, ${topic?.color}99)`, borderRadius: 2, transition: "width 0.4s ease" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          <span style={{ fontSize: 11, color: "#10b981" }}>✓ {score}</span>
          <span style={{ fontSize: 11, color: "#f87171" }}>✗ {idx - score}</span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch", padding: "20px 16px", paddingBottom: 100 }}>
        <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "20px 18px", marginBottom: 18 }}>
          <div style={{ fontSize: 17, fontWeight: 400, color: "#e2e8f0", lineHeight: 1.55 }}>{q.q}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {q.options.map((opt, i) => {
            const isCorrect = i === q.correct;
            const isSelected = i === selected;
            const revealed = selected !== null;
            let bg = "rgba(255,255,255,0.04)", border = "rgba(255,255,255,0.08)", color = "#e2e8f0", icon = null;
            if (revealed) {
              if (isCorrect) { bg = "rgba(16,185,129,0.15)"; border = "#10b981"; color = "#6ee7b7"; icon = "✓"; }
              else if (isSelected) { bg = "rgba(239,68,68,0.15)"; border = "#f87171"; color = "#fca5a5"; icon = "✗"; }
              else { color = "#475569"; }
            }
            return (
              <button key={i} onClick={() => handleAnswer(i)} style={{ background: bg, border: `1px solid ${border}`, borderRadius: 14, padding: "14px 16px", cursor: revealed ? "default" : "pointer", WebkitTapHighlightColor: "transparent", display: "flex", alignItems: "center", gap: 12, textAlign: "left", transition: "all 0.25s", fontFamily: "inherit" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: revealed && isCorrect ? "#10b981" : revealed && isSelected ? "#ef4444" : "rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: icon ? 13 : 11, fontWeight: 700, color: revealed ? "white" : "#64748b", flexShrink: 0 }}>
                  {icon || String.fromCharCode(65 + i)}
                </div>
                <span style={{ fontSize: 14, color, lineHeight: 1.45, flex: 1 }}>{opt}</span>
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div style={{ marginTop: 14, background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 14, padding: 14 }}>
            <div style={{ fontSize: 11, color: "#6366f1", fontWeight: 700, marginBottom: 6, letterSpacing: "0.08em" }}>ERKLÄRUNG</div>
            <p style={{ margin: 0, fontSize: 14, color: "#cbd5e1", lineHeight: 1.65 }}>{q.explain}</p>
          </div>
        )}
      </div>

      {selected !== null && (
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, background: "rgba(8,13,26,0.95)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderTop: "1px solid rgba(255,255,255,0.08)", padding: "12px 16px", paddingBottom: "max(12px, env(safe-area-inset-bottom, 12px))", zIndex: 100 }}>
          <button onClick={next} style={{ width: "100%", background: selected === q.correct ? "#10b981" : "#6366f1", border: "none", borderRadius: 14, padding: "15px", fontSize: 15, fontWeight: 600, color: "white", cursor: "pointer", fontFamily: "inherit" }}>
            {idx + 1 >= questions.length ? "Ergebnis sehen 🏁" : "Weiter →"}
          </button>
        </div>
      )}
    </div>
  );
}
