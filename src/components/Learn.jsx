import { useState } from "react";
import { harnstoffSteps } from "../data/topics.js";

const purinAtomSources = [
  { c: "#3b82f6", label: "Aspartat", atoms: "N1" },
  { c: "#ec4899", label: "CO₂", atoms: "C6" },
  { c: "#10b981", label: "Glutamin (Amid)", atoms: "N3, N9" },
  { c: "#f59e0b", label: "Glycin", atoms: "C4, C5, N7" },
  { c: "#8b5cf6", label: "Formyl-THF", atoms: "C2, C8" },
];

const pyrimidinAtomSources = [
  { c: "#3b82f6", label: "Aspartat", atoms: "N1, C4, C5, C6" },
  { c: "#ec4899", label: "HCO₃⁻ / CO₂", atoms: "C2" },
  { c: "#10b981", label: "Glutamin (Amid)", atoms: "N3" },
];

export default function Learn({ topic, onBack, onQuiz }) {
  const [active, setActive] = useState(null);
  const [tab, setTab] = useState(topic?.id === "harnstoff" ? "zyklus" : "synthese");

  const isHarnstoff = topic?.id === "harnstoff";
  const isPurin = topic?.id === "purin";
  const isPyrimidin = topic?.id === "pyrimidin";

  const tabs = isHarnstoff
    ? [{ id: "zyklus", label: "Zyklus", icon: "⚗️" }, { id: "regulation", label: "Regulation", icon: "⚡" }, { id: "klinik", label: "Klinik", icon: "🏥" }]
    : isPurin
    ? [{ id: "synthese", label: "Synthese", icon: "🔬" }, { id: "salvage", label: "Salvage", icon: "♻️" }, { id: "klinik", label: "Klinik", icon: "🏥" }]
    : [{ id: "synthese", label: "Synthese", icon: "🔬" }, { id: "vergleich", label: "Vergleich", icon: "⚖️" }, { id: "klinik", label: "Klinik", icon: "🏥" }];

  return (
    <div style={{ minHeight: "100svh", display: "flex", flexDirection: "column", background: "#080d1a", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(160deg, #0f172a 0%, #1a0a2e 60%, #0f172a 100%)",
        padding: "52px 20px 16px",
        paddingTop: "max(52px, env(safe-area-inset-top, 52px))",
        borderBottom: "1px solid rgba(255,255,255,0.07)", flexShrink: 0,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(ellipse at 20% 70%, ${topic?.color}28 0%, transparent 55%)`, pointerEvents: "none" }} />
        <div style={{ position: "relative" }}>
          <button onClick={onBack} style={{ background: "none", border: "none", color: "#64748b", fontSize: 14, cursor: "pointer", padding: "0 0 10px", WebkitTapHighlightColor: "transparent", fontFamily: "inherit" }}>
            ← Zurück
          </button>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 300 }}>
            <span style={{ color: topic?.color }}>{topic?.icon} </span>{topic?.name}
          </h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: 12 }}>{topic?.description}</p>
        </div>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 6, marginTop: 14, position: "relative" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, background: tab === t.id ? topic?.color : "rgba(255,255,255,0.05)",
              border: "none", borderRadius: 8, padding: "7px 4px", fontSize: 11,
              color: tab === t.id ? "#0a0f1e" : "#94a3b8", cursor: "pointer",
              WebkitTapHighlightColor: "transparent", fontWeight: tab === t.id ? 700 : 400, fontFamily: "inherit",
            }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch", padding: "16px", paddingBottom: 100 }}>

        {/* ── HARNSTOFF ── */}
        {isHarnstoff && tab === "zyklus" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 14, padding: "12px 14px", fontFamily: "monospace", fontSize: 13, color: "#e2e8f0", lineHeight: 1.7 }}>
              <div style={{ fontSize: 10, color: "#6366f1", letterSpacing: "0.2em", marginBottom: 6 }}>NETTOREAKTION</div>
              NH₄⁺ + CO₂ + 3 ATP + Asp → <span style={{ color: "#10b981" }}>Harnstoff</span> + Fum + 4 ~P
            </div>
            {harnstoffSteps.map(s => (
              <div key={s.id} onClick={() => setActive(active === s.id ? null : s.id)} style={{
                background: active === s.id ? "rgba(245,158,11,0.1)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${active === s.id ? s.color : "rgba(255,255,255,0.08)"}`,
                borderRadius: 14, padding: "14px 16px", cursor: "pointer",
                WebkitTapHighlightColor: "transparent", borderLeft: `3px solid ${s.color}`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: "bold", color: "#0a0f1e", flexShrink: 0 }}>{s.id}</div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "#e2e8f0" }}>{s.enzyme}</div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 3 }}>
                      <span style={{ background: s.locationColor === "#f59e0b" ? "rgba(245,158,11,0.15)" : "rgba(99,102,241,0.15)", color: s.locationColor, padding: "1px 6px", borderRadius: 4, fontSize: 10 }}>{s.location}</span>
                      {" "}{s.produkt}
                    </div>
                  </div>
                  <div style={{ marginLeft: "auto", color: "#475569", flexShrink: 0 }}>{active === s.id ? "▲" : "▼"}</div>
                </div>
                {active === s.id && (
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
                    <div style={{ fontFamily: "monospace", fontSize: 11, color: "#94a3b8", marginBottom: 8, background: "rgba(0,0,0,0.2)", padding: "6px 10px", borderRadius: 6 }}>{s.substrat} → {s.produkt}</div>
                    <p style={{ margin: "0 0 10px", fontSize: 13, color: "#cbd5e1", lineHeight: 1.65 }}>{s.detail}</p>
                    <div style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#fcd34d" }}>⚕ {s.clinical}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {isHarnstoff && tab === "regulation" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 14, padding: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#f59e0b", marginBottom: 10 }}>⚡ N-Acetylglutamat (NAG)</div>
              <div style={{ background: "rgba(0,0,0,0.25)", borderRadius: 8, padding: "10px 12px", fontSize: 12, fontFamily: "monospace", color: "#fcd34d", lineHeight: 1.8 }}>
                ↑ Protein → ↑ Arginin → ↑ NAG-Synthase<br />→ ↑ NAG → ↑ CPS I → ↑ Harnstoff ✓
              </div>
            </div>
            <div style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", borderRadius: 14, padding: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#6366f1", marginBottom: 10 }}>📊 Hormonelle Regulation</div>
              {[
                { h: "Glucagon / Glucocorticoide", e: "↑ Enzyme (katabol)", c: "#fca5a5" },
                { h: "Insulin", e: "↓ Proteinabbau", c: "#86efac" },
                { h: "Proteinreiche Ernährung", e: "↑ CPS I + ARG1", c: "#fcd34d" },
                { h: "Proteinarme Ernährung", e: "↓ alle 5 Enzyme", c: "#94a3b8" },
              ].map(({ h, e, c }) => (
                <div key={h} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ fontSize: 13, color: "#cbd5e1", flex: 1 }}>{h}</span>
                  <span style={{ fontSize: 12, color: c, marginLeft: 8 }}>{e}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: 14, padding: 16 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#f87171", marginBottom: 10 }}>🔋 Energiebilanz: 4 ~P</div>
              <div style={{ display: "flex", gap: 10 }}>
                {[{ atp: "2 ATP", step: "CPS I" }, { atp: "1 ATP", step: "ASS→AMP" }, { atp: "= 4 ~P", step: "Gesamt", hi: true }].map(({ atp, step, hi }) => (
                  <div key={step} style={{ flex: 1, textAlign: "center", background: hi ? "rgba(239,68,68,0.15)" : "rgba(239,68,68,0.08)", borderRadius: 10, padding: "12px 6px", border: hi ? "1px solid rgba(239,68,68,0.4)" : "none" }}>
                    <div style={{ color: "#f87171", fontSize: 18, fontWeight: "bold" }}>{atp}</div>
                    <div style={{ color: "#64748b", fontSize: 11, marginTop: 4 }}>{step}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {isHarnstoff && tab === "klinik" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 14, padding: 14 }}>
              <div style={{ color: "#f87171", fontWeight: 600, fontSize: 14, marginBottom: 6 }}>⚠ Leitsymptom: Hyperammonämie</div>
              <div style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.6 }}>NH₃ → Blut-Hirn-Schranke → ↑ Glutamin in Astrozyten → Hirnödem → Lethargie, Koma.</div>
            </div>
            {harnstoffSteps.map(s => (
              <div key={s.id} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", background: s.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: "bold", color: "#0a0f1e", flexShrink: 0 }}>{s.short}</div>
                <div>
                  <div style={{ fontWeight: 600, color: "#e2e8f0", fontSize: 13 }}>{s.clinical}</div>
                  <div style={{ fontSize: 11, color: "#475569", marginTop: 3 }}>{s.enzyme}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── PURIN ── */}
        {isPurin && tab === "synthese" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 14, padding: "12px 14px" }}>
              <div style={{ fontSize: 10, color: "#a78bfa", letterSpacing: "0.2em", marginBottom: 6, fontFamily: "monospace" }}>PRINZIP</div>
              <div style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.6 }}>Ring wird <strong style={{ color: "#c4b5fd" }}>direkt auf PRPP</strong> aufgebaut. Schrittmacher: <strong>GPAT</strong>. Endprodukt: <strong>IMP</strong> → AMP / GMP.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 10, textAlign: "center" }}>Herkunft der Purin-Ringatome</div>
              {purinAtomSources.map(s => (
                <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.c, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: "#cbd5e1", flex: 1 }}>{s.label}</span>
                  <span style={{ fontSize: 12, color: "#64748b", fontFamily: "monospace" }}>{s.atoms}</span>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#f59e0b", marginBottom: 8 }}>⚡ GPAT-Regulation</div>
              <div style={{ fontSize: 12, fontFamily: "monospace", color: "#fcd34d", background: "rgba(0,0,0,0.25)", borderRadius: 8, padding: "10px 12px", lineHeight: 1.8 }}>
                ↑ PRPP → aktiviert ✓<br />↑ AMP / GMP / IMP → hemmen ✗<br /><br />Reziprok: AMP braucht GTP · GMP braucht ATP
              </div>
            </div>
          </div>
        )}

        {isPurin && tab === "salvage" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#10b981", marginBottom: 8 }}>♻️ Salvage-Enzyme</div>
              {[{ e: "HGPRT", r: "Hypoxanthin/Guanin + PRPP → IMP/GMP", c: "Lesch-Nyhan bei Defekt" }, { e: "APRT", r: "Adenin + PRPP → AMP", c: "—" }, { e: "Adenosin-Kinase", r: "Adenosin + ATP → AMP", c: "—" }].map(s => (
                <div key={s.e} style={{ background: "rgba(0,0,0,0.2)", borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
                  <div style={{ color: "#6ee7b7", fontWeight: 600, fontSize: 13 }}>{s.e}</div>
                  <div style={{ color: "#94a3b8", fontSize: 11, marginTop: 2, fontFamily: "monospace" }}>{s.r}</div>
                  {s.c !== "—" && <div style={{ color: "#fcd34d", fontSize: 11, marginTop: 4 }}>⚕ {s.c}</div>}
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(167,139,250,0.1)", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#a78bfa", marginBottom: 8 }}>🔻 Abbau → Harnsäure</div>
              <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 8, padding: "12px 14px", fontFamily: "monospace", fontSize: 12, color: "#cbd5e1", lineHeight: 1.9 }}>
                AMP → Adenosin → Inosin<br />GMP → Guanosin → Guanin<br />→ Hypoxanthin / Xanthin<br /><span style={{ color: "#f87171" }}>↓ Xanthinoxidase</span><br /><strong style={{ color: "#f87171" }}>HARNSÄURE</strong>
              </div>
              <div style={{ marginTop: 10, fontSize: 12, color: "#fca5a5", background: "rgba(239,68,68,0.1)", borderRadius: 8, padding: "8px 12px" }}>💊 Allopurinol hemmt Xanthinoxidase → Gicht-Therapie</div>
            </div>
          </div>
        )}

        {/* ── PYRIMIDIN ── */}
        {isPyrimidin && tab === "synthese" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "rgba(236,72,153,0.1)", border: "1px solid rgba(236,72,153,0.3)", borderRadius: 14, padding: "12px 14px" }}>
              <div style={{ fontSize: 10, color: "#ec4899", letterSpacing: "0.2em", marginBottom: 6, fontFamily: "monospace" }}>PRINZIP</div>
              <div style={{ fontSize: 13, color: "#e2e8f0", lineHeight: 1.6 }}>Erst <strong style={{ color: "#f9a8d4" }}>Ring fertig</strong>, dann an Ribose. Schrittmacher: <strong>CPS II</strong>. Endprodukt: <strong>UMP</strong> → CTP / dTMP.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#e2e8f0", marginBottom: 10, textAlign: "center" }}>Herkunft der Pyrimidin-Ringatome</div>
              {pyrimidinAtomSources.map(s => (
                <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: s.c, flexShrink: 0 }} />
                  <span style={{ fontSize: 13, color: "#cbd5e1", flex: 1 }}>{s.label}</span>
                  <span style={{ fontSize: 12, color: "#64748b", fontFamily: "monospace" }}>{s.atoms}</span>
                </div>
              ))}
              <div style={{ marginTop: 10, background: "rgba(99,102,241,0.1)", borderRadius: 8, padding: "8px 10px", fontSize: 12, color: "#a5b4fc" }}>
                💡 Aspartat liefert 4 von 6 Ringatomen!
              </div>
            </div>
            <div style={{ background: "rgba(236,72,153,0.08)", border: "1px solid rgba(236,72,153,0.25)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#ec4899", marginBottom: 8 }}>🧩 CAD-Komplex (Schritte 1–3)</div>
              <div style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.7 }}>CPS II + ATCase + Dihydroorotase — trifunktionell in Eukaryoten.<br /><span style={{ color: "#f9a8d4", fontSize: 12 }}>⚡ DHODH (Schritt 4) ist einziger Mito-Schritt → Ziel von Leflunomid</span></div>
            </div>
          </div>
        )}

        {isPyrimidin && tab === "vergleich" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#a78bfa", marginBottom: 10 }}>⚖ Purin vs. Pyrimidin</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0 }}>
                {[["", "Purin", "Pyrimidin"], ["Aufbau", "auf PRPP", "Ring zuerst"], ["Schrittm.", "GPAT", "CPS II"], ["Endprod.", "IMP", "UMP"], ["Mito?", "—", "DHODH"], ["N-Quelle", "Gln+Asp+Gly", "Gln+Asp"], ["Abbau", "Harnsäure", "β-Alanin"]].map((row, ri) => (
                  row.map((cell, ci) => (
                    <div key={`${ri}-${ci}`} style={{ padding: "8px 6px", borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: ri === 0 ? 11 : 12, fontWeight: ri === 0 ? 600 : 400, color: ci === 0 ? "#64748b" : ci === 1 ? "#c4b5fd" : "#f9a8d4", textAlign: ci === 0 ? "left" : "center", background: ri === 0 ? "rgba(255,255,255,0.04)" : "transparent" }}>
                      {cell}
                    </div>
                  ))
                ))}
              </div>
            </div>
            <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.25)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#fcd34d", marginBottom: 8 }}>⚠️ Prüfungsklassiker: CPS I vs CPS II</div>
              {[["", "CPS I", "CPS II"], ["Ort", "Mitochondrium", "Zytosol"], ["N-Quelle", "NH₄⁺", "Glutamin"], ["Aktivator", "NAG", "PRPP/ATP"], ["Inhibitor", "—", "UTP"], ["Funktion", "Harnstoffzyklus", "Pyrimidine"]].map((row, ri) => (
                <div key={ri} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "7px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ fontSize: 11, color: "#64748b" }}>{row[0]}</span>
                  <span style={{ fontSize: 12, color: "#f59e0b", textAlign: "center" }}>{row[1]}</span>
                  <span style={{ fontSize: 12, color: "#ec4899", textAlign: "right" }}>{row[2]}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── KLINIK (Purin + Pyrimidin) ── */}
        {(isPurin || isPyrimidin) && tab === "klinik" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {(isPurin ? [
              { title: "Gicht", color: "#f87171", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)", p: "↑ Harnsäure → Uratkristalle in Gelenken (Podagra: Großzehengrundgelenk).", t: "Allopurinol / Febuxostat (Xanthinoxidase-Hemmer); akut: NSAR, Colchicin" },
              { title: "Lesch-Nyhan-Syndrom", color: "#fcd34d", bg: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.3)", p: "HGPRT-Mangel (X-linked): kein Salvage → ↑↑ de novo → ↑ Harnsäure. Selbstverstümmelung, Choreoathetose.", t: "Allopurinol (↓ Harnsäure); keine kausale Neurotherapie" },
              { title: "ADA-Mangel → SCID", color: "#a5b4fc", bg: "rgba(99,102,241,0.1)", border: "rgba(99,102,241,0.3)", p: "↑ dATP hemmt Ribonukleotid-Reduktase → keine DNA-Synthese in Lymphozyten → schwerer Immundefekt.", t: "Stammzelltransplantation, Gentherapie, PEG-ADA" },
            ] : [
              { title: "Hereditäre Orotacidurie", color: "#f9a8d4", bg: "rgba(236,72,153,0.1)", border: "rgba(236,72,153,0.3)", p: "UMP-Synthase-Mangel → ↑ Orotsäure im Urin, megaloblastische Anämie, Wachstumsretardierung.", t: "Orales Uridin (umgeht den Block)" },
              { title: "Gicht", color: "#f87171", bg: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.3)", p: "↑ Harnsäure → Uratkristalle. Pyrimidine dagegen → lösliche β-Alanin-Metabolite.", t: "Allopurinol (Xanthinoxidase-Hemmer)" },
            ]).map(d => (
              <div key={d.title} style={{ background: d.bg, border: `1px solid ${d.border}`, borderRadius: 14, padding: 14 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: d.color, marginBottom: 8 }}>⚕ {d.title}</div>
                <div style={{ fontSize: 12, color: "#cbd5e1", lineHeight: 1.65, marginBottom: 8 }}>{d.p}</div>
                <div style={{ fontSize: 12, color: "#6ee7b7", background: "rgba(16,185,129,0.08)", borderRadius: 6, padding: "6px 10px" }}>💊 {d.t}</div>
              </div>
            ))}
            <div style={{ background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 14, padding: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#a78bfa", marginBottom: 8 }}>💊 Pharmakologie</div>
              {(isPurin ? [
                { d: "Methotrexat", t: "DHFR-Hemmer → ↓ Purin + dTMP" },
                { d: "6-Mercaptopurin", t: "Purinanalogon → ↓ Synthese" },
                { d: "Mycophenolat", t: "IMP-DH → ↓ GMP → Immunsuppression" },
                { d: "Hydroxyurea", t: "Ribonukleotid-Reduktase" },
              ] : [
                { d: "5-Fluorouracil", t: "Thymidylat-Synthase → ↓ dTMP" },
                { d: "Leflunomid", t: "DHODH → ↓ Pyrimidine (RA)" },
                { d: "Methotrexat", t: "DHFR → ↓ dTMP + Purine" },
              ]).map(p => (
                <div key={p.d} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  <span style={{ fontSize: 13, color: "#c4b5fd", fontWeight: 600 }}>{p.d}</span>
                  <span style={{ fontSize: 11, color: "#64748b", textAlign: "right", marginLeft: 8 }}>{p.t}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quiz CTA */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 430, background: "rgba(8,13,26,0.95)",
        backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "12px 16px", paddingBottom: "max(12px, env(safe-area-inset-bottom, 12px))", zIndex: 100,
      }}>
        <button onClick={onQuiz} style={{
          width: "100%", background: topic?.color, border: "none", borderRadius: 14,
          padding: "15px", fontSize: 15, fontWeight: 600, color: "#0a0f1e",
          cursor: "pointer", WebkitTapHighlightColor: "transparent", fontFamily: "inherit",
        }}>🎯 Quiz starten</button>
      </div>
    </div>
  );
}
