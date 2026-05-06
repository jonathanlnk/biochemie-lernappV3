import { useState } from "react";

const MODES = [
  { id:"quiz", label:"Quiz", icon:"🎯", desc:"Multiple-Choice-Fragen mit Erklärungen", color:"#6366f1" },
  { id:"flash", label:"Karteikarten", icon:"🃏", desc:"Frage/Antwort-Karten zum Üben", color:"#10b981" },
  { id:"overview", label:"Übersicht", icon:"📋", desc:"Strukturierte Lernübersicht", color:"#f59e0b" },
];

const EXAMPLES = ["Glykolyse","Citratzyklus","β-Oxidation","Atmungskette","Glukoneogenese","Hämsynthese","Cholesterinstoffwechsel","Vitamine","Hormone","Blutgerinnung"];

export default function Generator({ onBack, onQuiz, onFlash }) {
  const [mode, setMode] = useState("quiz");
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [overviewText, setOverviewText] = useState("");

  const prompts = {
    quiz: `Du bist ein Biochemie-Lernassistent. Erstelle 8 Multiple-Choice-Fragen zum Thema: "${topic}"
Antworte NUR mit einem JSON-Array, kein Text davor/danach, keine Markdown-Backticks:
[{"q":"Frage?","options":["A","B","C","D"],"correct":0,"explain":"Erklärung 1-2 Sätze"}]
Regeln: 4 Antworten, correct = Index 0-3, Seminar-Niveau, Deutsch, klinisch relevant.`,

    flash: `Du bist ein Biochemie-Lernassistent. Erstelle 10 Karteikarten zum Thema: "${topic}"
Antworte NUR mit einem JSON-Array, kein Text davor/danach, keine Markdown-Backticks:
[{"front":"Kurze Frage/Begriff","back":"Präzise Antwort\\nKann mehrere Zeilen haben"}]
Regeln: front max 60 Zeichen, back präzise mit Merksätzen, Deutsch, Seminar-Niveau.`,

    overview: `Du bist ein Biochemie-Lernassistent. Erstelle eine strukturierte Lernübersicht zum Thema: "${topic}"
Gliedere klar in: Grundprinzip, Schlüsselenzyme (mit Kofaktoren), Regulation, Klinik (Krankheiten + Medikamente).
Präzise und prüfungsrelevant. Nutze ➤ für Punkte und → für Reaktionen. Ca. 300-400 Wörter. Auf Deutsch.`,
  };

  async function generate() {
    if (!topic.trim()) return;
    setLoading(true); setError(null); setResult(null); setOverviewText("");

    try {
      // Calls our own Vercel serverless function — no CORS issues
      const resp = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 2000,
          messages: [{ role: "user", content: prompts[mode] }],
        }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.error || `Status ${resp.status}`);
      }

      const data = await resp.json();
      const text = data.content[0].text.trim();

      if (mode === "overview") {
        setOverviewText(text);
        setResult({ type: "overview", topic });
      } else {
        const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
        const newTopic = {
          id: `gen_${Date.now()}`,
          name: topic,
          icon: "✨",
          color: "#6366f1",
          description: `KI-generiert · ${parsed.length} ${mode === "quiz" ? "Fragen" : "Karten"}`,
          type: "generated",
          ...(mode === "quiz" ? { questions: parsed } : { flashcards: parsed }),
        };
        setResult({ type: mode, topic: newTopic });
      }
    } catch (e) {
      setError("Fehler: " + (e.message || "Bitte erneut versuchen."));
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight:"100svh", background:"#080d1a", color:"#e2e8f0", fontFamily:"-apple-system,Georgia,serif", display:"flex", flexDirection:"column", maxWidth:430, margin:"0 auto" }}>
      <div style={{ background:"linear-gradient(160deg,#0f172a,#1a0a2e,#0f172a)", padding:"52px 20px 20px", paddingTop:"max(52px,env(safe-area-inset-top,52px))", borderBottom:"1px solid rgba(255,255,255,0.07)", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(ellipse at 20% 70%, rgba(99,102,241,0.18) 0%, transparent 55%)", pointerEvents:"none" }} />
        <div style={{ position:"relative" }}>
          <button onClick={onBack} style={{ background:"none", border:"none", color:"#64748b", fontSize:14, cursor:"pointer", padding:"0 0 10px", fontFamily:"inherit" }}>← Zurück</button>
          <h1 style={{ margin:0, fontSize:26, fontWeight:300 }}>✨ <span style={{ color:"#a78bfa", fontStyle:"italic" }}>KI-Generator</span></h1>
          <p style={{ margin:"4px 0 0", color:"#64748b", fontSize:12 }}>Quiz · Karteikarten · Lernübersicht</p>
        </div>
      </div>

      <div style={{ flex:1, overflowY:"auto", WebkitOverflowScrolling:"touch", padding:"20px 16px", paddingBottom:40 }}>
        <div style={{ fontSize:11, color:"#64748b", marginBottom:8, letterSpacing:"0.05em" }}>WAS SOLL ERSTELLT WERDEN?</div>
        <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:20 }}>
          {MODES.map(m => (
            <button key={m.id} onClick={() => { setMode(m.id); setResult(null); setOverviewText(""); }} style={{ background:mode===m.id?`rgba(${m.color==='#6366f1'?'99,102,241':m.color==='#10b981'?'16,185,129':'245,158,11'},0.15)`:"rgba(255,255,255,0.04)", border:`1px solid ${mode===m.id?m.color:"rgba(255,255,255,0.08)"}`, borderRadius:12, padding:"12px 14px", cursor:"pointer", WebkitTapHighlightColor:"transparent", display:"flex", alignItems:"center", gap:12, textAlign:"left", fontFamily:"inherit" }}>
              <span style={{ fontSize:22 }}>{m.icon}</span>
              <div>
                <div style={{ fontSize:14, fontWeight:600, color:mode===m.id?m.color:"#e2e8f0" }}>{m.label}</div>
                <div style={{ fontSize:11, color:"#64748b", marginTop:1 }}>{m.desc}</div>
              </div>
              {mode===m.id && <div style={{ marginLeft:"auto", width:8, height:8, borderRadius:"50%", background:m.color }} />}
            </button>
          ))}
        </div>

        <div style={{ fontSize:11, color:"#64748b", marginBottom:8, letterSpacing:"0.05em" }}>BIOCHEMIE-THEMA</div>
        <input value={topic} onChange={e => setTopic(e.target.value)} onKeyDown={e => e.key==="Enter" && generate()}
          placeholder="z.B. Glykolyse, Citratzyklus, Fettsäuresynthese..."
          style={{ width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:14, padding:"14px 16px", fontSize:16, color:"#e2e8f0", outline:"none", fontFamily:"inherit", boxSizing:"border-box", marginBottom:12 }} />

        <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:20 }}>
          {EXAMPLES.map(ex => (
            <button key={ex} onClick={() => setTopic(ex)} style={{ background:"rgba(99,102,241,0.1)", border:"1px solid rgba(99,102,241,0.25)", borderRadius:20, padding:"5px 12px", fontSize:11, color:"#a5b4fc", cursor:"pointer", WebkitTapHighlightColor:"transparent", fontFamily:"inherit" }}>{ex}</button>
          ))}
        </div>

        {error && (
          <div style={{ background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:12, padding:"12px 14px", fontSize:13, color:"#fca5a5", marginBottom:12 }}>⚠️ {error}</div>
        )}

        {result && result.type !== "overview" && (
          <div style={{ background:"rgba(16,185,129,0.1)", border:"1px solid rgba(16,185,129,0.3)", borderRadius:14, padding:16, marginBottom:16 }}>
            <div style={{ fontSize:14, fontWeight:600, color:"#10b981", marginBottom:4 }}>✓ Erfolgreich generiert!</div>
            <div style={{ fontSize:13, color:"#cbd5e1", marginBottom:12 }}>
              {result.type==="quiz" ? `${result.topic.questions?.length} Fragen` : `${result.topic.flashcards?.length} Karteikarten`} zu „{result.topic.name}"
            </div>
            <button onClick={() => result.type==="quiz" ? onQuiz(result.topic) : onFlash(result.topic)} style={{ width:"100%", background:result.type==="quiz"?"#6366f1":"#10b981", border:"none", borderRadius:12, padding:"13px", fontSize:14, fontWeight:600, color:"white", cursor:"pointer", fontFamily:"inherit" }}>
              {result.type==="quiz" ? "🎯 Quiz starten" : "🃏 Karteikarten starten"}
            </button>
          </div>
        )}

        {overviewText && (
          <div style={{ background:"rgba(245,158,11,0.08)", border:"1px solid rgba(245,158,11,0.3)", borderRadius:14, padding:16, marginBottom:16 }}>
            <div style={{ fontSize:13, fontWeight:600, color:"#f59e0b", marginBottom:12 }}>📋 Übersicht: {topic}</div>
            <div style={{ fontSize:13, color:"#cbd5e1", lineHeight:1.75, whiteSpace:"pre-line" }}>{overviewText}</div>
          </div>
        )}

        <button onClick={generate} disabled={loading || !topic.trim()} style={{ width:"100%", background:loading||!topic.trim()?"rgba(99,102,241,0.25)":"linear-gradient(135deg,#6366f1,#8b5cf6)", border:"none", borderRadius:14, padding:"16px", fontSize:16, fontWeight:600, color:"white", cursor:loading||!topic.trim()?"default":"pointer", fontFamily:"inherit", transition:"all 0.2s" }}>
          {loading ? "⏳ Wird generiert..." : `✨ ${MODES.find(m=>m.id===mode)?.label} generieren`}
        </button>

        <div style={{ marginTop:16, background:"rgba(99,102,241,0.06)", border:"1px solid rgba(99,102,241,0.15)", borderRadius:12, padding:"12px 14px", fontSize:12, color:"#64748b", lineHeight:1.6 }}>
          💡 <strong style={{ color:"#a5b4fc" }}>Tipp:</strong> Erst Übersicht lesen, dann Karteikarten üben, dann Quiz machen.
        </div>
      </div>
    </div>
  );
}
