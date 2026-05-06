import { useState } from "react";
import { flashcardData } from "../data/topics.js";

function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

export default function Flashcards({ topic, onBack }) {
  const base = topic?.flashcards || (topic?.id ? flashcardData[topic.id] : null) || [];
  const [cards] = useState(() => shuffle(base));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState([]);
  const [unknown, setUnknown] = useState([]);
  const [done, setDone] = useState(false);

  if (!cards.length) return (
    <div style={{ minHeight:"100svh", background:"#080d1a", color:"#e2e8f0", fontFamily:"-apple-system,Georgia,serif", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24 }}>
      <div style={{ fontSize:40, marginBottom:16 }}>🃏</div>
      <div style={{ fontSize:18, color:"#64748b" }}>Keine Karteikarten verfügbar</div>
      <button onClick={onBack} style={{ marginTop:24, background:"#6366f1", border:"none", borderRadius:14, padding:"14px 28px", color:"white", fontSize:15, cursor:"pointer", fontFamily:"inherit" }}>← Zurück</button>
    </div>
  );

  const card = cards[idx];
  const progress = (idx / cards.length) * 100;

  function handleKnown(k) {
    if (k) setKnown(p => [...p, card]);
    else setUnknown(p => [...p, card]);
    if (idx + 1 >= cards.length) { setDone(true); return; }
    setIdx(i => i + 1);
    setFlipped(false);
  }

  if (done) {
    const pct = Math.round((known.length / cards.length) * 100);
    return (
      <div style={{ minHeight:"100svh", background:"#080d1a", color:"#e2e8f0", fontFamily:"-apple-system,Georgia,serif", display:"flex", flexDirection:"column", maxWidth:430, margin:"0 auto" }}>
        <div style={{ background:"linear-gradient(160deg,#0f172a,#1a0a2e,#0f172a)", padding:"52px 24px 32px", paddingTop:"max(52px,env(safe-area-inset-top,52px))", textAlign:"center" }}>
          <div style={{ fontSize:52, marginBottom:10 }}>{pct >= 80 ? "🏆" : pct >= 60 ? "⭐" : "📚"}</div>
          <div style={{ fontSize:26, fontWeight:300, color: pct >= 80 ? "#10b981" : pct >= 60 ? "#6366f1" : "#ec4899" }}>
            {pct >= 80 ? "Super!" : pct >= 60 ? "Gut!" : "Weiter üben!"}
          </div>
          <div style={{ fontSize:44, fontWeight:700, marginTop:8 }}>{known.length}<span style={{ fontSize:20, color:"#64748b" }}>/{cards.length}</span></div>
          <div style={{ fontSize:13, color:"#64748b", marginTop:4 }}>{pct}% gewusst</div>
        </div>
        <div style={{ padding:"16px", display:"flex", flexDirection:"column", gap:12 }}>
          {unknown.length > 0 && (
            <div style={{ background:"rgba(239,68,68,0.08)", border:"1px solid rgba(239,68,68,0.25)", borderRadius:14, padding:14 }}>
              <div style={{ fontSize:13, fontWeight:600, color:"#f87171", marginBottom:8 }}>📖 Nochmal anschauen ({unknown.length})</div>
              {unknown.map((c, i) => (
                <div key={i} style={{ padding:"8px 0", borderBottom:"1px solid rgba(255,255,255,0.06)", fontSize:12, color:"#94a3b8" }}>{c.front}</div>
              ))}
            </div>
          )}
          <button onClick={() => { setIdx(0); setFlipped(false); setKnown([]); setUnknown([]); setDone(false); }} style={{ background:`${topic?.color || "#6366f1"}`, border:"none", borderRadius:14, padding:"15px", fontSize:15, fontWeight:600, color:"#0a0f1e", cursor:"pointer", fontFamily:"inherit" }}>🔄 Nochmal</button>
          <button onClick={onBack} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:14, padding:"14px", fontSize:14, color:"#94a3b8", cursor:"pointer", fontFamily:"inherit" }}>← Zurück</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight:"100svh", background:"#080d1a", color:"#e2e8f0", fontFamily:"-apple-system,Georgia,serif", display:"flex", flexDirection:"column", maxWidth:430, margin:"0 auto" }}>
      {/* Header */}
      <div style={{ background:"linear-gradient(160deg,#0f172a,#1a0a2e,#0f172a)", padding:"52px 20px 14px", paddingTop:"max(52px,env(safe-area-inset-top,52px))", borderBottom:"1px solid rgba(255,255,255,0.07)", flexShrink:0 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
          <button onClick={onBack} style={{ background:"none", border:"none", color:"#64748b", fontSize:13, cursor:"pointer", fontFamily:"inherit" }}>← Abbrechen</button>
          <span style={{ fontSize:13, color:"#64748b" }}>{idx + 1} / {cards.length}</span>
        </div>
        <div style={{ height:4, background:"rgba(255,255,255,0.08)", borderRadius:2 }}>
          <div style={{ height:"100%", width:`${progress}%`, background:`linear-gradient(90deg,${topic?.color || "#6366f1"},${topic?.color || "#6366f1"}99)`, borderRadius:2, transition:"width 0.4s ease" }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:6, fontSize:11 }}>
          <span style={{ color:"#10b981" }}>✓ {known.length} gewusst</span>
          <span style={{ color:"#f87171" }}>✗ {unknown.length} nicht</span>
        </div>
      </div>

      {/* Card area */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"24px 20px", gap:20 }}>

        {/* Flip card */}
        <div onClick={() => setFlipped(f => !f)} style={{ width:"100%", minHeight:280, background: flipped ? `rgba(${topic?.color==='#f59e0b'?'245,158,11':topic?.color==='#8b5cf6'?'139,92,246':topic?.color==='#10b981'?'16,185,129':topic?.color==='#3b82f6'?'59,130,246':topic?.color==='#a78bfa'?'167,139,250':topic?.color==='#06b6d4'?'6,182,212':'99,102,241'},0.12)` : "rgba(255,255,255,0.05)", border:`1px solid ${flipped ? (topic?.color || "#6366f1") : "rgba(255,255,255,0.1)"}`, borderRadius:20, padding:"28px 24px", cursor:"pointer", WebkitTapHighlightColor:"transparent", transition:"all 0.3s", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center" }}>
          <div style={{ fontSize:11, color: flipped ? (topic?.color || "#6366f1") : "#475569", letterSpacing:"0.15em", textTransform:"uppercase", marginBottom:20, fontFamily:"monospace" }}>
            {flipped ? "ANTWORT" : "FRAGE — Tippe zum Aufdecken"}
          </div>
          <div style={{ fontSize: flipped ? 15 : 18, color:"#e2e8f0", lineHeight:1.65, fontWeight: flipped ? 400 : 500, whiteSpace:"pre-line" }}>
            {flipped ? card.back : card.front}
          </div>
          {!flipped && (
            <div style={{ marginTop:24, fontSize:12, color:"#334155" }}>👆 Tippe zum Umdrehen</div>
          )}
        </div>

        {/* Action buttons (only when flipped) */}
        {flipped && (
          <div style={{ display:"flex", gap:12, width:"100%" }}>
            <button onClick={() => handleKnown(false)} style={{ flex:1, background:"rgba(239,68,68,0.15)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:14, padding:"16px", fontSize:15, color:"#f87171", cursor:"pointer", WebkitTapHighlightColor:"transparent", fontFamily:"inherit", fontWeight:600 }}>
              ✗ Nochmal
            </button>
            <button onClick={() => handleKnown(true)} style={{ flex:1, background:"rgba(16,185,129,0.15)", border:"1px solid rgba(16,185,129,0.3)", borderRadius:14, padding:"16px", fontSize:15, color:"#10b981", cursor:"pointer", WebkitTapHighlightColor:"transparent", fontFamily:"inherit", fontWeight:600 }}>
              ✓ Gewusst
            </button>
          </div>
        )}

        {!flipped && (
          <div style={{ fontSize:12, color:"#334155", textAlign:"center" }}>
            Nach dem Umdrehen: bewerte ob du es wusstest
          </div>
        )}
      </div>
    </div>
  );
}
