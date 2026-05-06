// ── BUILTIN TOPICS ───────────────────────────────────────────
export const builtinTopics = [
  { id: "harnstoff",    name: "Harnstoffzyklus",        icon: "🔄", color: "#f59e0b", description: "Ornithin-Zyklus · 5 Enzyme · Ammoniakentgiftung" },
  { id: "purin",        name: "Purinsynthese",           icon: "🅰️", color: "#8b5cf6", description: "de novo · Salvage · Abbau · Harnsäure" },
  { id: "pyrimidin",    name: "Pyrimidinsynthese",       icon: "🅱️", color: "#ec4899", description: "CPS II · DHODH · UMP · dTMP" },
  { id: "dna",          name: "DNA — Rep./Transk./Transl.", icon: "🧬", color: "#10b981", description: "Zentrales Dogma · Enzyme · Antibiotika" },
  { id: "aminosaeuren", name: "Aminosäurestoffwechsel",  icon: "⚗️", color: "#3b82f6", description: "Abbau · Einzelwege · PKU · MSUD · Homocystinurie" },
  { id: "protein",      name: "Proteinfaltung",          icon: "🔮", color: "#a78bfa", description: "1°–4° · Chaperone · Amyloid · Prionen · Klinik" },
  { id: "enzym",        name: "Enzymkinetik",            icon: "📐", color: "#06b6d4", description: "Michaelis-Menten · Hemmtypen · Allosterie · Pharmaka" },
];

// ── QUIZ QUESTIONS ────────────────────────────────────────────
export const quizData = {
  harnstoff: [
    { q: "Welches Enzym ist der Schrittmacher des Harnstoffzyklus?", options: ["OTC", "CPS I", "Arginase I", "ASS"], correct: 1, explain: "CPS I ist der geschwindigkeitsbestimmende Schritt, aktiviert durch N-Acetylglutamat (NAG)." },
    { q: "Woher stammt das 2. Stickstoffatom im Harnstoff?", options: ["NH₄⁺ direkt", "Glutamin", "Aspartat", "Glycin"], correct: 2, explain: "Das 2. N-Atom kommt vom Aspartat, eingebaut durch die Argininosuccinat-Synthetase (ASS)." },
    { q: "Welcher Defekt verursacht die häufigste Harnstoffzyklusstörung?", options: ["CPS I", "Arginase I", "OTC", "ASS"], correct: 2, explain: "OTC-Mangel ist X-chromosomal und die häufigste Störung. Diagnostisch: ↑ Orotsäure im Urin." },
    { q: "Wie viele energiereiche Phosphate verbraucht ein Harnstoffmolekül?", options: ["2 ~P", "3 ~P", "4 ~P", "6 ~P"], correct: 2, explain: "4 ~P gesamt: 2 ATP bei CPS I + 1 ATP bei ASS (→ AMP = 2 ~P)." },
    { q: "Welches Molekül verknüpft Harnstoff- und Citratzyklus?", options: ["Malat", "Fumarat", "Succinat", "OAA"], correct: 1, explain: "Fumarat (aus ASL) → Malat → OAA → Aspartat. Krebs-Henseleit-Bicycle." },
    { q: "Was aktiviert NAG-Synthase (Feed-forward)?", options: ["Ornithin", "Arginin", "ATP", "Citrullin"], correct: 1, explain: "Arginin aktiviert NAG-Synthase → ↑ NAG → ↑ CPS I → ↑ Harnstoffsynthese." },
    { q: "Welcher Kofaktor braucht Arginase I?", options: ["Zn²⁺", "Fe²⁺", "Mn²⁺", "Cu²⁺"], correct: 2, explain: "Arginase I ist Mn²⁺-abhängig und leberspezifisch." },
    { q: "Welche 2 Kompartimente sind am Harnstoffzyklus beteiligt?", options: ["ER + Zytosol", "Kern + Mito", "Mitochondrium + Zytosol", "Lysosom + Zytosol"], correct: 2, explain: "CPS I + OTC im Mitochondrium; ASS, ASL, Arginase I im Zytosol." },
  ],
  purin: [
    { q: "Welches Prinzip gilt für die Purinsynthese de novo?", options: ["Ring frei, dann an Ribose", "Ring direkt auf PRPP aufgebaut", "Nur Salvage relevant", "Ribose am Ende"], correct: 1, explain: "Purinsynthese: Ring wird Schritt für Schritt direkt auf PRPP aufgebaut." },
    { q: "Welches Enzym ist der committed step der Purinsynthese?", options: ["PRPP-Synthase", "GPAT", "IMP-Dehydrogenase", "Adenylosuccinat-Synthase"], correct: 1, explain: "GPAT ist der committed step, gehemmt durch AMP/GMP/IMP, aktiviert durch PRPP." },
    { q: "Welcher Baustein liefert C4, C5 und N7 des Purinrings?", options: ["Aspartat", "Glutamin", "Glycin", "CO₂"], correct: 2, explain: "Glycin liefert C4, C5 und N7 — drei Atome auf einmal." },
    { q: "Was ist besonders an der AMP-Synthese aus IMP?", options: ["Benötigt GTP", "Läuft im Mitochondrium", "Braucht B12", "Reversibel"], correct: 0, explain: "Reziproke Regulation: AMP-Synthese braucht GTP, GMP-Synthese braucht ATP." },
    { q: "Welche Krankheit entsteht durch HGPRT-Mangel?", options: ["Gicht", "Lesch-Nyhan-Syndrom", "ADA-SCID", "Orotacidurie"], correct: 1, explain: "HGPRT-Mangel (X-linked): kein Salvage → ↑ Harnsäure + Selbstverstümmelung." },
    { q: "Welches Medikament hemmt IMP-Dehydrogenase?", options: ["Methotrexat", "Allopurinol", "Mycophenolat", "5-FU"], correct: 2, explain: "Mycophenolat hemmt IMP-DH → ↓ GMP → Immunsuppression." },
    { q: "Was baut Purinbasen zu Harnsäure ab?", options: ["HGPRT", "Xanthinoxidase", "Adenosinkinase", "PNP"], correct: 1, explain: "Xanthinoxidase: Hypoxanthin → Xanthin → Harnsäure. Allopurinol hemmt dieses Enzym." },
    { q: "ADA-Mangel führt zu SCID. Warum?", options: ["↑ Harnsäure", "↑ dATP hemmt Ribonukleotid-Reduktase", "↓ ATP allgemein", "OTC-Defekt"], correct: 1, explain: "ADA-Mangel → ↑ dATP in Lymphozyten → hemmt RNR → keine DNA-Synthese." },
  ],
  pyrimidin: [
    { q: "Welches Prinzip gilt für Pyrimidinsynthese?", options: ["Ring auf PRPP", "Ring zuerst fertig, dann Ribose", "Nur Salvage", "Ribosefrei"], correct: 1, explain: "Pyrimidine: Ring zuerst vollständig synthetisiert (Orotat), dann an PRPP geknüpft." },
    { q: "Welcher Baustein liefert die meisten Pyrimidin-Ringatome?", options: ["Glutamin", "CO₂", "Aspartat", "Glycin"], correct: 2, explain: "Aspartat liefert N1, C4, C5, C6 — 4 von 6 Ringatomen!" },
    { q: "Was unterscheidet CPS II von CPS I?", options: ["CPS II mitochondrial, NH₄⁺", "CPS II zytosolisch, Glutamin, UTP-gehemmt", "CPS II nur Erythrozyten", "CPS II im Harnstoffzyklus"], correct: 1, explain: "CPS I: Mito, NH₄⁺, NAG → Harnstoffzyklus. CPS II: Zytosol, Gln, UTP-inhibiert → Pyrimidine." },
    { q: "Welcher Schritt ist der einzige mitochondriale der Pyrimidinsynthese?", options: ["CPS II", "ATCase", "DHODH", "ODC"], correct: 2, explain: "DHODH liegt in der inneren Mitochondrienmembran. Ziel von Leflunomid." },
    { q: "Was katalysiert das trifunktionelle Enzym CAD?", options: ["Schritte 4–6", "CPS II + ATCase + Dihydroorotase", "OPRT + ODC + DHODH", "Alle 7 Schritte"], correct: 1, explain: "CAD: CPS II + ATCase + Dihydroorotase (Schritte 1–3)." },
    { q: "Welche Krankheit entsteht durch UMP-Synthase-Mangel?", options: ["Lesch-Nyhan", "Gicht", "Hereditäre Orotacidurie", "SCID"], correct: 2, explain: "Orotacidurie: ↑ Orotsäure im Urin, megaloblastische Anämie. Therapie: Uridin." },
    { q: "Welches Medikament hemmt Thymidylat-Synthase?", options: ["Methotrexat", "5-Fluorouracil", "Hydroxyurea", "Allopurinol"], correct: 1, explain: "5-FU → 5-FdUMP → hemmt Thymidylat-Synthase → kein dTMP (Krebstherapie)." },
    { q: "Wie enden Pyrimidine beim Abbau?", options: ["Harnsäure (schwer löslich)", "β-Alanin + CO₂ + NH₃ (löslich)", "Xanthin", "Orotat"], correct: 1, explain: "Pyrimidine → β-Alanin + CO₂ + NH₃ — alles löslich, keine Kristalle." },
  ],
  dna: [
    { q: "Was beschreibt das semikonservative Prinzip?", options: ["Beide Stränge neu", "1 alter + 1 neuer Strang", "Nur Leitstrang neu", "Fragmentweise"], correct: 1, explain: "Jede Tochterzelle erhält einen alten und einen neuen DNA-Strang (Meselson-Stahl)." },
    { q: "Warum braucht DNA-Pol einen Primer?", options: ["Zu langsam ohne", "Kann keine neue Kette beginnen (kein freies 3'-OH)", "Nur für den Folgestrang", "Stabilitätsgründe"], correct: 1, explain: "DNA-Polymerasen können nur verlängern — sie brauchen eine freie 3'-OH-Gruppe." },
    { q: "Was hat DNA-Pol III, das DNA-Pol I fehlt?", options: ["5'→3' Exonuklease", "3'→5' Exonuklease (Proofreading)", "Nichts — gleich", "Ringschluss-Aktivität"], correct: 1, explain: "Alle DNA-Pols haben 3'→5' Proofreading. Pol I hat zusätzlich 5'→3' Exonuklease für Primer-Entfernung." },
    { q: "Welche RNA-Polymerase synthetisiert mRNA?", options: ["RNA-Pol I", "RNA-Pol II", "RNA-Pol III", "Primase"], correct: 1, explain: "RNA-Pol II → mRNA + snRNA + miRNA. CTD-Schwanz wird bei Initiation phosphoryliert." },
    { q: "Was gehört zur eukaryotischen mRNA-Prozessierung?", options: ["5'-Cap + Poly-A + Spleißen", "Nur Poly-A", "Nur Spleißen", "Shine-Dalgarno"], correct: 0, explain: "Eukaryoten: 5'-7-Methylguanosin-Cap + Poly-A-Tail + Spleißen (Introns raus)." },
    { q: "Was sind die drei Stoppcodons?", options: ["UAA, UAG, UGA", "UAA, UAG, UGG", "UAA, UGA, UGG", "UGA, UAG, AUG"], correct: 0, explain: "UAA (Ocher), UAG (Amber), UGA (Opal/Umber) — kein tRNA-Äquivalent, Release-Faktoren." },
    { q: "Wie viel Energie kostet eine Aminosäure bei Translation?", options: ["1 ATP", "2 GTP", "1 ATP + 2 GTP = 4 ~P", "1 GTP"], correct: 2, explain: "1 ATP für AS-Aktivierung (→AMP = 2~P) + 2 GTP für Elongation = 4 ~P pro AS." },
    { q: "Welcher Antibiotika-Typ hemmt die 30S-Untereinheit?", options: ["Erythromycin", "Chloramphenicol", "Tetracyclin", "Linezolid"], correct: 2, explain: "Tetracyclin + Aminoglykoside hemmen 30S. Erythromycin + Chloramphenicol hemmen 50S." },
  ],
  aminosaeuren: [
    { q: "Welcher Kofaktor ist für alle Transaminierungen essenziell?", options: ["NAD⁺", "PLP (Vit. B6)", "FAD", "Biotin"], correct: 1, explain: "Pyridoxalphosphat (PLP, Vit. B6) ist der universelle Kofaktor aller Aminotransferasen." },
    { q: "Was bedeutet ein erhöhter ALT/AST-Spiegel im Blut?", options: ["Nierenschaden", "Leberzellschaden", "Muskelnekrose isoliert", "Herzinfarkt isoliert"], correct: 1, explain: "ALT ist leberspezifischer als AST. De-Ritis-Quotient AST/ALT > 2 → alkoholische Hepatitis." },
    { q: "Welche AS sind rein ketogen?", options: ["Leu, Lys", "Phe, Tyr", "Ile, Thr", "Trp, Val"], correct: 0, explain: "Nur Leu und Lys sind rein ketogen — sie können kein Succinyl-CoA bilden." },
    { q: "PKU — welches Enzym fehlt?", options: ["Tyrosin-Aminotransferase", "Phenylalanin-Hydroxylase (PAH)", "Tyrosinase", "DOPA-Decarboxylase"], correct: 1, explain: "PAH-Mangel (autosomal-rezessiv) → ↑ Phe → Phenylpyruvat → geistige Behinderung." },
    { q: "Welche Krankheit entsteht durch BCKDH-Mangel?", options: ["PKU", "Ahornsirupkrankheit (MSUD)", "Homocystinurie", "Alkaptonurie"], correct: 1, explain: "BCKDH-Mangel → ↑ BCAA (Leu, Ile, Val) → süßlicher Urin, Enzephalopathie." },
    { q: "Homocystinurie — welche klinische Trias?", options: ["Linsentrübung, Taubin, Ikterus", "Linsenluxation, Thrombose, geistige Behinderung", "Mikrozephalie, Vitiligo, Krampf", "Hydrops, Anämie, Ikterus"], correct: 1, explain: "CBS-Mangel → ↑ Homocystein → Linsenluxation (nach unten!), Thrombophilie, geistige Behinderung." },
    { q: "Was ist SAM und wofür wird es gebraucht?", options: ["Substrat für GDH", "Universeller Methyldonor (aus Met)", "Gluconeogenese-Intermediat", "Häm-Vorläufer"], correct: 1, explain: "S-Adenosylmethionin (SAM) ist der universelle Methyldonor für DNA, Histone, Neurotransmitter, Phospholipide." },
    { q: "Alkaptonurie — welches Enzym fehlt?", options: ["PAH", "Tyrosinase", "Homogentisat-Oxidase", "CBS"], correct: 2, explain: "Homogentisat-Oxidase-Mangel → ↑ Homogentisinsäure → Urin wird an Luft schwarz (Alkapton)." },
  ],
  protein: [
    { q: "Was bestimmt laut Anfinsen-Dogma die Proteinstruktur?", options: ["Temperatur", "pH-Wert", "Aminosäuresequenz", "Ribosomgeschwindigkeit"], correct: 2, explain: "Anfinsen-Dogma: Die Aminosäuresequenz enthält alle Information für die native 3D-Struktur." },
    { q: "Welche stabilisierende Kraft ist in der Tertiärstruktur dominant?", options: ["H-Brücken", "Van-der-Waals", "Hydrophober Effekt", "Ionische WW"], correct: 2, explain: "Der hydrophobe Effekt (Entropiegewinn durch Wasserausschluss) ist die dominierende Kraft." },
    { q: "Wie viele AS hat eine α-Helix pro Windung?", options: ["2,6", "3,6", "4,6", "5,6"], correct: 1, explain: "3,6 Aminosäuren pro Windung. H-Brücke zwischen C=O(i) und N-H(i+4)." },
    { q: "Welches Chaperon bildet einen Faltungskäfig?", options: ["Hsp70", "Hsp90", "GroEL/GroES", "PDI"], correct: 2, explain: "GroEL/GroES (Chaperonin): Barrel-förmig mit Käfig — Protein faltet isoliert darin." },
    { q: "Was charakterisiert Amyloid-Fibrillen?", options: ["α-Helix-reich", "Zufällige Knäuelstruktur", "β-Faltblatt-reich + kreuzförmig", "Kollagen-ähnlich"], correct: 2, explain: "Amyloid: β-Faltblatt-reich, kreuzförmige Struktur senkrecht zur Fibrillachse. Kongorot → apfelgrüne Doppelbrechung." },
    { q: "Prionen — was ist das Besondere?", options: ["RNA-Viren", "DNA-Viren", "Proteine ohne Nukleinsäure (infektiös)", "Bakterien ohne Zellwand"], correct: 2, explain: "Prionen = infektiöse Proteine (PrPˢᶜ) ohne Nukleinsäure. PrPˢᶜ zwingt PrPᶜ zur Fehlfaltung." },
    { q: "Mukoviszidose (CFTR ΔF508) — welcher Mechanismus?", options: ["Nonsense-Mutation → Stoppcodon", "Faltungsdefekt → ERAD → kein CFTR an Membran", "Spleißmutation → kein mRNA", "Promotormutation → keine Transkription"], correct: 1, explain: "CFTR ΔF508 → Faltungsdefekt → Retention im ER → ERAD-Abbau → kein funktionelles CFTR." },
    { q: "Osteogenesis imperfecta — welche Mutation?", options: ["Elastin-Defekt", "Kollagen: Gly → andere AS im Gly-X-Y-Triplett", "Fibrillin-Mutation", "Lamin-A-Defekt"], correct: 1, explain: "Gly ist in jeder 3. Position der Triple-Helix nötig (kleinste AS). Austausch → instabiles Kollagen." },
  ],
  enzym: [
    { q: "Bei welcher Substratkonzentration gilt v = Vmax/2?", options: ["[S] = 2·Km", "[S] = Km/2", "[S] = Km", "[S] = Vmax"], correct: 2, explain: "Definition von Km: die Substratkonzentration, bei der v = Vmax/2." },
    { q: "Was beschreibt kcat?", options: ["Substrataffinität", "Maximale Umsätze/Enzym/Sekunde", "Inhibitorkonstante", "Diffusionsrate"], correct: 1, explain: "kcat = Wechselzahl/turnover number = Produktmoleküle pro Enzymaktivstelle pro Sekunde." },
    { q: "Kompetitive Hemmung: was ändert sich im Lineweaver-Burk?", options: ["Vmax ↓, Km=", "Km ↑, Vmax=", "Beide ↓ gleich", "Km ↓, Vmax ↓"], correct: 1, explain: "Kompetitiv: Km↑ (erschwerter Substratzutritt), Vmax unverändert (Hemmung überwindbar). Gemeinsamer Y-Achsenabschnitt." },
    { q: "Unkompetitive Hemmung — welches LWB-Merkmal?", options: ["Gemeinsamer Y-Achsenabschnitt", "Gemeinsamer X-Achsenabschnitt", "Parallele Geraden", "Identische Kurven"], correct: 2, explain: "Unkompetitiv: Km↓ und Vmax↓ um gleichen Faktor → parallele Geraden im LWB." },
    { q: "Aspirin hemmt COX wie?", options: ["Kompetitiv reversibel", "Unkompetitiv", "Irreversibel kovalent (Acetylierung)", "Allosterisch"], correct: 2, explain: "Aspirin acetyliert Ser530 der COX irreversibel. Thrombozyten haben keine Neusynthese → lang anhaltend." },
    { q: "Welches Zeichen hat ein allosterisches Enzym in der v/[S]-Kurve?", options: ["Hyperbolisch (MM)", "Sigmoidal (S-förmig)", "Linear", "Exponentiell"], correct: 1, explain: "Allosterische Enzyme: sigmoidale Kurve durch Kooperativismus. Hill-Koeffizient n>1." },
    { q: "Was ist ein Zymogen?", options: ["Aktives Enzym", "Inaktive Enzymvorstufe", "Allosterischer Inhibitor", "Cofaktor"], correct: 1, explain: "Zymogene sind inaktive Vorstufen (z.B. Trypsinogen → Trypsin durch proteolytische Aktivierung)." },
    { q: "Statine hemmen HMG-CoA-Reduktase. Welcher Hemmtyp?", options: ["Irreversibel", "Unkompetitiv", "Kompetitiv", "Nicht-kompetitiv"], correct: 2, explain: "Statine sind kompetitive Inhibitoren (Strukturanalogon von HMG-CoA), aber mit höherer Affinität." },
  ],
};

// ── FLASHCARDS ────────────────────────────────────────────────
export const flashcardData = {
  harnstoff: [
    { front: "Schrittmacher des Harnstoffzyklus?", back: "CPS I (Carbamoylphosphat-Synthase I)\nAktiviert durch NAG (N-Acetylglutamat)\nMitochondrial" },
    { front: "Was aktiviert die NAG-Synthase?", back: "Arginin → Feed-forward Aktivierung\n↑ Protein → ↑ Arg → ↑ NAG → ↑ CPS I" },
    { front: "Woher kommen die 2 N-Atome im Harnstoff?", back: "1. N: NH₄⁺ direkt (via CPS I)\n2. N: Aspartat (via ASS)" },
    { front: "Energiebilanz Harnstoffzyklus", back: "4 ~P pro Harnstoff\n2 ATP bei CPS I\n1 ATP bei ASS (→ AMP = 2~P)" },
    { front: "Krebs-Henseleit-Bicycle", back: "Fumarat (aus ASL)\n→ Malat → OAA → Aspartat\nVerbindet Harnstoff- mit Citratzyklus" },
    { front: "OTC-Mangel — klinische Besonderheit", back: "Häufigste Harnstoffzyklusstörung\nX-chromosomal vererbt\nDiagnostik: ↑ Orotsäure im Urin" },
    { front: "HHH-Syndrom", back: "Hyperammonämie\nHyperornithinämie\nHomocitrullinurie\n→ ORC1/SLC25A15-Defekt" },
    { front: "Enzyme im Mitochondrium vs. Zytosol", back: "Mito: CPS I, OTC\nZytosol: ASS, ASL, Arginase I" },
  ],
  purin: [
    { front: "Prinzip der Purinsynthese de novo", back: "Ring wird DIREKT auf PRPP aufgebaut\n(Schritt für Schritt am Zucker)" },
    { front: "GPAT — warum committed step?", back: "Allosterisch gehemmt durch AMP, GMP, IMP\nAktiviert durch PRPP\nErste schrittspezifische Reaktion" },
    { front: "Welche 5 Quellen bauen den Purinring?", back: "Glycin → C4, C5, N7\nAspartat → N1\nGlutamin → N3, N9\nCO₂ → C6\nFormyl-THF → C2, C8" },
    { front: "IMP → AMP vs. IMP → GMP", back: "IMP → AMP: braucht GTP\nIMP → GMP: braucht ATP\n(Reziproke Regulation)" },
    { front: "Lesch-Nyhan-Syndrom", back: "HGPRT-Mangel (X-linked)\n↑ Harnsäure + ↑ de novo\nSelbstverstümmelung, Choreoathetose" },
    { front: "Purinabbau — Endprodukt", back: "Hypoxanthin / Guanin\n→ Xanthin (Xanthinoxidase)\n→ Harnsäure (beim Menschen)" },
    { front: "Allopurinol — Mechanismus", back: "Hemmt Xanthinoxidase\nSubstrat: wird zu Alloxanthin (Suizidsubstrat)\nTherapie: Gicht, Hyperurikämie" },
    { front: "ADA-SCID — Mechanismus", back: "ADA-Mangel → ↑ dATP in Lymphozyten\n→ hemmt Ribonukleotid-Reduktase\n→ keine DNA-Synthese → T+B-Zell-Versagen" },
  ],
  pyrimidin: [
    { front: "Prinzip der Pyrimidinsynthese", back: "Ring ZUERST fertigstellen (→ Orotat)\nDANN an PRPP anhängen\n(Gegenteil von Purinen!)" },
    { front: "CPS I vs. CPS II", back: "CPS I: Mito · NH₄⁺ · NAG → Harnstoff\nCPS II: Zytosol · Gln · UTP-inhibiert → Pyrimidine" },
    { front: "Herkunft der Pyrimidin-Ringatome", back: "Aspartat → N1, C4, C5, C6 (4 von 6!)\nCO₂/HCO₃⁻ → C2\nGlutamin (Amid) → N3" },
    { front: "DHODH — Besonderheit", back: "Einziger mitochondrialer Schritt!\nIn innerer Mitochondrienmembran\nZiel von Leflunomid (Rheuma-Therapie)" },
    { front: "CAD-Komplex", back: "Trifunktionelles Enzym in Eukaryoten:\nCPS II + ATCase + Dihydroorotase\n(Schritte 1–3)" },
    { front: "Hereditäre Orotacidurie", back: "UMP-Synthase-Mangel\n↑ Orotsäure im Urin\nMegaloblastische Anämie\nTherapie: orales Uridin" },
    { front: "5-Fluorouracil (5-FU) — Mechanismus", back: "5-FU → 5-FdUMP\n→ hemmt Thymidylat-Synthase irreversibel\n→ kein dTMP → ↓ DNA-Synthese" },
    { front: "Pyrimidinabbau — Endprodukte", back: "C, U → β-Alanin\nT → β-Aminoisobutyrat\n+ CO₂ + NH₃ (alles löslich!)" },
  ],
  dna: [
    { front: "Replikationsprinzip", back: "Semikonservativ: 1 alt + 1 neu\nBidirektional vom oriC\nNur 5'→3' Synthese" },
    { front: "Leit- vs. Folgestrang", back: "Leitstrang: kontinuierlich 5'→3'\nFollgestrang: Okazaki-Fragmente\n(diskontinuierlich, rückwärts)" },
    { front: "Funktion DNA-Pol I vs. III (Prok.)", back: "Pol III: Replikation (Hauptenzym)\nPol I: Primerentsfernung + Lückenfüllung\n(5'→3' Exonuklease!)" },
    { front: "RNA-Pol I / II / III", back: "I → rRNA (28S, 18S, 5.8S)\nII → mRNA + snRNA\nIII → tRNA + 5S-rRNA" },
    { front: "mRNA-Prozessierung (Eukaryoten)", back: "5'-7-Methylguanosin-Cap\nPoly-A-Tail (~200 A)\nSpleißen: Introns raus, Exons bleiben" },
    { front: "Genetischer Code — Eigenschaften", back: "Triplett · Nicht-überlappend\nDegeneriert (64 Codons, 20 AS)\nUniversell (fast alle Organismen)" },
    { front: "Ribosomen: 70S vs. 80S", back: "70S (Prok.): 50S + 30S\n80S (Euk.): 60S + 40S\nAntibiotika-Ziele: 30S und 50S" },
    { front: "DNA-Reparatur — 4 Wege", back: "BER: Einzelbasenschäden\nNER: bulky adducts (UV)\nMMR: Fehlpaarungen → Lynch-Syndrom\nDSBR: Doppelstrangbrüche → BRCA" },
  ],
  aminosaeuren: [
    { front: "Allgemeiner Abbauweg von Aminosäuren", back: "AS + α-KG → Glutamat (Transaminierung, PLP)\nGlutamat → NH₄⁺ (GDH, mitochondrial)\nNH₄⁺ → Harnstoffzyklus (Leber)" },
    { front: "ALT vs. AST — klinische Bedeutung", back: "ALT: leberspezifischer\nAST: auch Herz, Muskel\nDe-Ritis AST/ALT > 2 → alkloh. Hepatitis" },
    { front: "Rein ketogene Aminosäuren", back: "Nur LEU und LYS\nBilden kein Succinyl-CoA\n→ nur Acetyl-CoA / Acetoacetat" },
    { front: "PKU — Pathophysiologie + Therapie", back: "PAH-Mangel → ↑ Phe → Phenylpyruvat\n→ Mäuse-Geruch, geistige Behinderung\nTherapie: Phe-arme Diät + Sapropterin (BH4)" },
    { front: "MSUD — Ursache + Merkmal", back: "BCKDH-Mangel (Leu, Ile, Val-Abbau)\n↑ BCKA → süßlicher Ahornsirupgeruch\nTherapie: BCAA-arme Diät + Thiamin" },
    { front: "Homocystinurie — 3 Therapiesäulen", back: "Vit. B6 (PLP, wenn responsiv)\nFolsäure + Vit. B12 (↑ Remethylierung)\nMethionin-arme Diät" },
    { front: "SAM — Funktion + Synthese", back: "S-Adenosylmethionin = universeller Methyldonor\nMethionin + ATP → SAM\nMethyliert: DNA, Histone, NT, Phospholipide" },
    { front: "Katecholamin-Syntheseweg", back: "Tyr → DOPA (TH, BH4)\n→ Dopamin (AADC, PLP)\n→ Noradrenalin (DβH, VitC)\n→ Adrenalin (PNMT, SAM)" },
  ],
  protein: [
    { front: "Anfinsen-Dogma", back: "Die native Struktur ist durch die\nAminosäuresequenz vollständig bestimmt\n→ thermodynamisches Energieminimum" },
    { front: "α-Helix — Kennzahlen", back: "3,6 AS pro Windung\nH-Brücke: C=O(i) → N-H(i+4)\nRechtsgängig · Planar · Trans bevorzugt" },
    { front: "Hydrophober Effekt — warum dominant?", back: "Entropiegewinn durch Freisetzung\nvon Wassermolekülen aus dem Kern\n→ hydrophobe Reste innen, hydrophile außen" },
    { front: "Hsp70 — Funktion", back: "Bindet hydrophobe naszierende Peptide\nVerhindert Aggregation am Ribosom\nATP → ADP → Konformationsänderung → Freisetzung\nCochaperon: Hsp40 (DnaJ)" },
    { front: "GroEL/GroES — Prinzip", back: "Barrel-Käfig: GroEL (2×7 UE)\nGroES-Deckel: isolierter Faltungsraum\nProtein faltet ohne Aggregationsgefahr\nATP-abhängig" },
    { front: "Amyloid — Diagnostik", back: "Kongorot → apfelgrüne Doppelbrechung\nim polarisierten Licht\nThioflavin T: Fluoreszenz\nAmyloid-PET (in vivo)" },
    { front: "Ubiquitin-Proteasom — Schritte", back: "E1: Ubiquitin-Aktivierung (ATP)\nE2: Ubiquitin-Konjugation\nE3: Substrat-Erkennung + Transfer\n26S-Proteasom: Degradation" },
    { front: "Mukoviszidose — molekularer Defekt", back: "CFTR ΔF508 → Faltungsdefekt\n→ Retention im ER → ERAD-Abbau\n→ kein CFTR an Zelloberfläche\nTherapie: Trikafta® (ETI)" },
  ],
  enzym: [
    { front: "Michaelis-Menten-Gleichung", back: "v = Vmax · [S] / (Km + [S])\nGilt im Steady-State\nFür Einsubstratreaktionen" },
    { front: "Km — Bedeutung", back: "[S] bei v = Vmax/2\nNiedriges Km = hohe Affinität\nKm ≈ Kd wenn k₂ << k₋₁" },
    { front: "kcat/Km — Bedeutung", back: "Katalytische Effizienz\n(Spezifitätskonstante)\nMax. Wert: ~10⁸–10⁹ M⁻¹s⁻¹ (diffusionslimitiert)" },
    { front: "Kompetitive Hemmung — LWB", back: "Km ↑ · Vmax unverändert\nGemeinsamer Y-Achsenabschnitt\nDurch hohe [S] überwindbar" },
    { front: "Unkompetitive Hemmung — LWB", back: "Km ↓ · Vmax ↓ (gleicher Faktor)\nParallele Geraden im LWB\nNICHT durch [S] überwindbar" },
    { front: "Nicht-kompetitive vs. gemischte Hemmung", back: "Nicht-komp.: Ki = Ki' (bindet E + ES gleich)\nGemischt: Ki ≠ Ki'\nBeide: Km bleibt (näherungsweise), Vmax ↓" },
    { front: "Aspirin — Mechanismus", back: "Acetyliert Ser530 der COX irreversibel\nThrombozyten: keine Neusynthese\nWirkdauer = Thrombozytenlebensdauer (8–10 d)" },
    { front: "Allosterie vs. Michaelis-Menten", back: "MM: hyperbolische v/[S]-Kurve\nAllosterie: sigmoidal (S-förmig)\nHill-Koeffizient n>1 = positiv kooperativ" },
  ],
};

// ── HARNSTOFF STEPS (used by Learn.jsx) ──────────────────────
export const harnstoffSteps = [
  { id:1, short:"CPS I", enzyme:"Carbamoylphosphat-Synthase I", location:"Mitochondrium", locationColor:"#f59e0b", substrat:"NH₄⁺ + CO₂ + 2 ATP", produkt:"Carbamoylphosphat", kofaktor:"N-Acetylglutamat (Aktivator)", energie:"2 ATP", detail:"Erster und geschwindigkeitsbestimmender Schritt. CPS I fixiert Ammoniak zu Carbamoylphosphat. Strikt mitochondrial, benötigt NAG als allosterischen Aktivator.", color:"#f59e0b", clinical:"CPS-I-Mangel → Hyperammonämie Typ I" },
  { id:2, short:"OTC", enzyme:"Ornithin-Transcarbamylase", location:"Mitochondrium", locationColor:"#f59e0b", substrat:"Carbamoylphosphat + Ornithin", produkt:"Citrullin + Pᵢ", kofaktor:"—", energie:"—", detail:"OTC überträgt die Carbamoylgruppe auf Ornithin. Citrullin wird über einen Antiporter in das Zytosol exportiert. Häufigster Harnstoffzyklusdefekt (X-chromosomal).", color:"#f59e0b", clinical:"OTC-Mangel → häufigste Störung (X-linked)" },
  { id:3, short:"ASS", enzyme:"Argininosuccinat-Synthetase", location:"Zytosol", locationColor:"#6366f1", substrat:"Citrullin + Aspartat + ATP", produkt:"Argininosuccinat + AMP + PPᵢ", kofaktor:"ATP", energie:"ATP → AMP + PPᵢ", detail:"Im Zytosol kondensiert ASS Citrullin mit Aspartat — hier tritt der zweite Stickstoff ein. Hydrolyse von Pyrophosphat macht die Reaktion irreversibel.", color:"#6366f1", clinical:"ASS-Mangel → Citrullinämie Typ I" },
  { id:4, short:"ASL", enzyme:"Argininosuccinat-Lyase", location:"Zytosol", locationColor:"#6366f1", substrat:"Argininosuccinat", produkt:"Arginin + Fumarat", kofaktor:"—", energie:"—", detail:"Spaltung von Argininosuccinat. Fumarat verbindet den Harnstoffzyklus mit dem Citratzyklus — das Krebs-Henseleit-Bicycle.", color:"#6366f1", clinical:"ASL-Mangel → Argininosuccinatuirie" },
  { id:5, short:"ARG1", enzyme:"Arginase I", location:"Zytosol (Leber)", locationColor:"#10b981", substrat:"Arginin + H₂O", produkt:"Ornithin + Harnstoff", kofaktor:"Mn²⁺", energie:"—", detail:"Hydrolyse von Arginin durch die leberspezifische Arginase I (Mn²⁺-abhängig). Harnstoff ins Blut, renale Ausscheidung. Ornithin zurück in Mitochondrien.", color:"#10b981", clinical:"Arginase-Mangel → Argininämie" },
];

// ── NAMED QUESTION EXPORTS (used by Quiz.jsx) ────────────────
export const harnstoffQuestions = quizData.harnstoff;
export const purinQuestions     = quizData.purin;
export const pyrimidinQuestions = quizData.pyrimidin;
