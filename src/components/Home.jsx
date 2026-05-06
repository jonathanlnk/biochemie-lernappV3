import { builtinTopics } from "../data/topics.js";

export default function Home({ onLearn, onQuiz, onFlash, onGenerator, stats }) {
  const pct = stats.totalQuestions > 0 ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) : 0;

  return (
    <div style={{ minHeight:"100svh", display:"flex", flexDirection:"column", background:"#080d1a", color:"#e2e8f0" }}>
      {/* Header */}
      <div style={{ background:"linear-gradient(160deg,#0f172a 0%,#1a0a2e 60%,#0f172a 100%)", padding:"52px 22px 20px", paddingTop:"max(52px,env(safe-area-inset-top,52px))", borderBottom:"1px solid rgba(255,255,255,0.07)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(ellipse at 20% 70%, rgba(139,92,246,0.18) 0%, transparent 55%), radial-gradient(ellipse at 80% 10%, rgba(6,182,212,0.12) 0%, transparent 45%)", pointerEvents:"none" }} />
        <div style={{ position:"relative" }}>
          <div style={{ fontSize:10, letterSpacing:"0.3em", color:"#a78bfa", textTransform:"uppercase", marginBottom:6, fontFamily:"monospace" }}>Deine persönliche</div>
          <h1 style={{ margin:0, fontSize:28, fontWeight:300, letterSpacing:"-0.03em" }}>
            Biochemie <span style={{ color:"#a78bfa", fontStyle:"italic", fontWeight:400 }}>Lern-App</span>
          </h1>
          <p style={{ margin:"4px 0 0", color:"#64748b", fontSize:11 }}>7 Themen · Quiz · Karteikarten · KI-Generator</p>
        </div>
        {stats.totalQuizzes > 0 && (
          <div style={{ position:"relative", display:"flex", gap:8, marginTop:14 }}>
            {[{ label:"Quizze", val:stats.totalQuizzes, c:"#6366f1" }, { label:"Richtig", val:`${pct}%`, c:"#10b981" }, { label:"Fragen", val:stats.totalQuestions, c:"#f59e0b" }].map(s => (
              <div key={s.label} style={{ flex:1, background:"rgba(255,255,255,0.05)", borderRadius:10, padding:"9px 6px", textAlign:"center", border:"1px solid rgba(255,255,255,0.07)" }}>
                <div style={{ fontSize:17, fontWeight:700, color:s.c }}>{s.val}</div>
                <div style={{ fontSize:10, color:"#64748b", marginTop:2 }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ flex:1, overflowY:"auto", WebkitOverflowScrolling:"touch", padding:"16px 14px", paddingBottom:40 }}>
        {/* Generator CTA */}
        <button onClick={onGenerator} style={{ width:"100%", background:"linear-gradient(135deg,rgba(99,102,241,0.2),rgba(6,182,212,0.2))", border:"1px solid rgba(99,102,241,0.4)", borderRadius:16, padding:"16px", cursor:"pointer", WebkitTapHighlightColor:"transparent", display:"flex", alignItems:"center", gap:14, marginBottom:20, textAlign:"left" }}>
          <span style={{ fontSize:30 }}>✨</span>
          <div>
            <div style={{ fontSize:15, fontWeight:600, color:"#e2e8f0" }}>Neues Thema erstellen</div>
            <div style={{ fontSize:11, color:"#64748b", marginTop:2 }}>KI generiert Quiz, Karteikarten oder Übersicht</div>
          </div>
          <div style={{ marginLeft:"auto", color:"#6366f1", fontSize:20 }}>›</div>
        </button>

        <div style={{ fontSize:11, color:"#475569", letterSpacing:"0.1em", textTransform:"uppercase", marginBottom:10, paddingLeft:2 }}>Eingebaute Themen ({builtinTopics.length})</div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {builtinTopics.map(t => (
            <div key={t.id} style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:16, padding:"14px", borderLeft:`3px solid ${t.color}` }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <span style={{ fontSize:26 }}>{t.icon}</span>
                <div>
                  <div style={{ fontWeight:600, fontSize:14, color:"#e2e8f0" }}>{t.name}</div>
                  <div style={{ fontSize:10, color:"#64748b", marginTop:1 }}>{t.description}</div>
                </div>
              </div>
              <div style={{ display:"flex", gap:6 }}>
                <button onClick={() => onLearn(t)} style={{ flex:1, background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"9px 4px", fontSize:12, color:"#e2e8f0", cursor:"pointer", WebkitTapHighlightColor:"transparent", fontFamily:"inherit" }}>📖 Lernen</button>
                <button onClick={() => onFlash(t)} style={{ flex:1, background:`rgba(${t.color==='#f59e0b'?'245,158,11':t.color==='#8b5cf6'?'139,92,246':t.color==='#ec4899'?'236,72,153':t.color==='#10b981'?'16,185,129':t.color==='#3b82f6'?'59,130,246':t.color==='#a78bfa'?'167,139,250':'6,182,212'},0.15)`, border:`1px solid ${t.color}44`, borderRadius:10, padding:"9px 4px", fontSize:12, color:t.color, cursor:"pointer", WebkitTapHighlightColor:"transparent", fontFamily:"inherit" }}>🃏 Karten</button>
                <button onClick={() => onQuiz(t)} style={{ flex:1, background:t.color, border:"none", borderRadius:10, padding:"9px 4px", fontSize:12, color:"#0a0f1e", cursor:"pointer", WebkitTapHighlightColor:"transparent", fontWeight:600, fontFamily:"inherit" }}>🎯 Quiz</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
