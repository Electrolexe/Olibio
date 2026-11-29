import { QuizQuestion } from "@/types/quiz";

export const SEED_QUESTIONS: QuizQuestion[] = [
  {
    id: "seed-ch8-kinetics-t3",
    chapterNumber: 8,
    chapterTitle: "An Introduction to Metabolism",
    unitNumber: 2,
    subtopic: "Michaelis-Menten kinetics (Km and Vmax) and Lineweaver-Burk plots",
    usaboCategory: "Cell Biology & Biochemistry",
    tier: 3,
    format: "mcq",
    stem: `A biochemist assays a purified cytosolic enzyme ($[E]_T = 10\\text{ nM}$) in the absence of inhibitor and in the presence of $5\\text{ }\\mu\\text{M}$ of two newly isolated fungal metabolites, **Compound X** and **Compound Y**. Initial reaction velocities ($v_0$, in $\\mu\\text{mol}\\cdot\\text{min}^{-1}$) are measured across substrate concentrations $[S]$:

| $[S]$ ($\\text{mM}$) | Control $v_0$ | $+\\text{ Compound X}$ $v_0$ | $+\\text{ Compound Y}$ $v_0$ |
| :---: | :---: | :---: | :---: |
| $0.25$ | $20.0$ | $8.3$ | $14.3$ |
| $0.50$ | $33.3$ | $15.4$ | $20.0$ |
| $1.00$ | $50.0$ | $26.7$ | $25.0$ |
| $5.00$ | $83.3$ | $65.2$ | $31.3$ |
| $50.0$ | $98.0$ | $94.9$ | $33.1$ |

Assuming classical reversible Michaelis-Menten behavior ($v_0 = \\frac{V_{\\max}[S]}{K_m + [S]}$), which statement accurately characterizes **Compound X** and **Compound Y**?`,
    options: [
      {
        label: "A",
        text: "Compound X binds exclusively to the free enzyme active site ($K_m^{\\text{app}} > K_m$), whereas Compound Y binds exclusively to the enzyme-substrate ($ES$) complex ($K_m^{\\text{app}} < K_m$ and $V_{\\max}^{\\text{app}} < V_{\\max}$).",
        isCorrect: true,
        rationale:
          "Correct! Control data fit $V_{\\max} = 100$ and $K_m = 1.0\\text{ mM}$ (since $v_0 = 50$ at $[S] = 1.0\\text{ mM}$). With Compound X, $V_{\\max}$ still approaches $100$ at saturating $[S]$, while $K_m^{\\text{app}} \\approx 2.75\\text{ mM}$ (competitive inhibition). With Compound Y, $V_{\\max}^{\\text{app}} \\approx 33.3$ ($\\div 3$) AND $K_m^{\\text{app}} \\approx 0.33\\text{ mM}$ ($\\div 3$), the hallmark parallel-line signature of **uncompetitive** inhibition (binding only $ES$).",
      },
      {
        label: "B",
        text: "Compound X is a competitive inhibitor, whereas Compound Y is a pure noncompetitive inhibitor that binds free $E$ and $ES$ with identical affinity.",
        isCorrect: false,
        rationale:
          "Trap! A pure noncompetitive inhibitor lowers $V_{\\max}$ without changing $K_m$. At $[S] = 1.0\\text{ mM}$, a pure noncompetitive inhibitor with $V_{\\max}^{\\text{app}} = 33.3$ would yield $v_0 = 16.7$, not $25.0$. Here $K_m^{\\text{app}}$ decreased threefold alongside $V_{\\max}^{\\text{app}}$.",
      },
      {
        label: "C",
        text: "Compound X is a pure noncompetitive inhibitor, whereas Compound Y is an irreversible suicide inactivator.",
        isCorrect: false,
        rationale:
          "Compound X inhibition is overcome at $50\\text{ mM}$ substrate ($v_0 = 94.9$ vs. $98.0$), ruling out noncompetitive inhibition. Furthermore, irreversible inactivation lowers $[E]_T$ and $V_{\\max}$ without lowering $K_m^{\\text{app}}$.",
      },
      {
        label: "D",
        text: "Both Compound X and Compound Y increase the slope ($K_m / V_{\\max}$) of a Lineweaver-Burk ($1/v_0$ vs. $1/[S]$) plot.",
        isCorrect: false,
        rationale:
          "For Compound Y, both $K_m$ and $V_{\\max}$ decrease by the same factor ($\\alpha' = 3$), so the ratio $K_m^{\\text{app}} / V_{\\max}^{\\text{app}}$ remains unchanged ($0.33 / 33.3 = 0.01 = 1.0 / 100$), producing parallel Lineweaver-Burk lines.",
      },
      {
        label: "E",
        text: "Adding a threefold excess of enzyme ($[E]_T = 30\\text{ nM}$) in the presence of $5\\text{ }\\mu\\text{M}$ Compound Y would restore $K_m^{\\text{app}}$ to $1.0\\text{ mM}$.",
        isCorrect: false,
        rationale:
          "$K_m$ and $K_m^{\\text{app}}$ are intrinsic/apparent affinity constants independent of total enzyme concentration when $[I] \\gg [E]_T$; tripling $[E]_T$ scales $V_{\\max}^{\\text{app}}$ back to $100$ while $K_m^{\\text{app}}$ stays $0.33\\text{ mM}$.",
      },
    ],
    coreTakeaway:
      "Always check both high-$[S]$ asymptotes ($V_{\\max}$) and the $[S]$ giving $\\frac{1}{2}V_{\\max}^{\\text{app}}$ ($K_m^{\\text{app}}$): competitive raises $K_m$, pure noncompetitive lowers $V_{\\max}$ only, and uncompetitive lowers both $V_{\\max}$ and $K_m$ by the exact same factor $\\alpha'$.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch9-mitochondria-t4",
    chapterNumber: 9,
    chapterTitle: "Cellular Respiration and Fermentation",
    unitNumber: 2,
    subtopic:
      "Chemiosmosis, proton-motive force, uncouplers (DNP), and ETC inhibitors (rotenone, cyanide, oligomycin)",
    usaboCategory: "Cell Biology & Biochemistry",
    tier: 4,
    format: "sata",
    stem: `Freshly isolated, intact rat liver mitochondria are suspended in a well-buffered medium containing inorganic phosphate ($P_i$), ADP, and pyruvate + malate. A Clark electrode records dissolved $\\text{O}_2$ over time as sequential reagents are injected:
1. At $t = 1\\text{ min}$, **oligomycin** is added.
2. At $t = 3\\text{ min}$, **2,4-dinitrophenol (DNP)** is added.
3. At $t = 5\\text{ min}$, **rotenone** is added.
4. At $t = 7\\text{ min}$, **succinate** is added.

**Select ALL statements that accurately predict physiological changes in this suspension.**`,
    options: [
      {
        label: "A",
        text: "Between $t = 1$ and $t = 3\\text{ min}$, the $\\text{pH}$ of the mitochondrial matrix increases relative to the intermembrane space while $\\text{O}_2$ consumption slows sharply.",
        isCorrect: true,
        rationale:
          "Correct. Oligomycin blocks the $F_O$ proton channel of ATP synthase, preventing $\\text{H}^+$ re-entry into the matrix. Proton-motive force ($\\Delta p$) hyperpolarizes until back-pressure halts further proton pumping and slows $\\text{O}_2$ consumption.",
      },
      {
        label: "B",
        text: "Between $t = 3$ and $t = 5\\text{ min}$, $\\text{O}_2$ consumption surges above pre-oligomycin rates even though oligomycin remains bound to ATP synthase.",
        isCorrect: true,
        rationale:
          "Correct. DNP is a lipid-soluble protonophore that shuttles $\\text{H}^+$ directly across the inner mitochondrial membrane, bypassing blocked ATP synthase, collapsing $\\Delta p$, and releasing thermodynamic back-pressure on the ETC.",
      },
      {
        label: "C",
        text: "Adding succinate at $t = 7\\text{ min}$ fails to restore $\\text{O}_2$ consumption because oligomycin still blocks ATP synthesis.",
        isCorrect: false,
        rationale:
          "Incorrect! DNP added at $t = 3\\text{ min}$ is still present in the inner membrane, keeping proton conductance high. Succinate feeds electrons via $\\text{FADH}_2$ into Complex II, bypassing rotenone-blocked Complex I and immediately resuming uncoupled $\\text{O}_2$ consumption.",
      },
      {
        label: "D",
        text: "At $t = 6\\text{ min}$ (after rotenone, before succinate), ubiquinone ($\\text{Q}$) is predominantly in its reduced ubiquinol ($\\text{QH}_2$) state.",
        isCorrect: false,
        rationale:
          "Incorrect. Rotenone blocks electron transfer from Complex I $\\text{Fe-S}$ clusters to ubiquinone, while Complexes III and IV remain unobstructed and drain downstream electrons to $\\text{O}_2$; thus ubiquinone and cytochrome $c$ become predominantly **oxidized**.",
      },
      {
        label: "E",
        text: "Between $t = 7\\text{ min}$ and exhaustion of $\\text{O}_2$, heat dissipation per mole of $\\text{O}_2$ reduced is greater than prior to $t = 1\\text{ min}$, while net oxidative phosphorylation ATP yield remains near zero.",
        isCorrect: true,
        rationale:
          "Correct. With both oligomycin and DNP present, succinate-driven electron transport runs rapidly via Complexes II $\\rightarrow$ III $\\rightarrow$ IV, releasing the free energy of NADH/$\\text{FADH}_2$ oxidation almost entirely as thermal energy instead of ATP.",
      },
    ],
    coreTakeaway:
      "Uncouplers (DNP, UCP1/thermogenin) rescue ETC $\\text{O}_2$ flux after oligomycin by collapsing $\\Delta p$ without restoring ATP synthesis; succinate rescues $\\text{O}_2$ flux after Complex I blockade (rotenone), whereas nothing upstream rescues Complex IV blockade ($\\text{CN}^-$, $\\text{CO}$, $\\text{N}_3^-$).",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch36-water-potential-t2",
    chapterNumber: 36,
    chapterTitle: "Resource Acquisition and Transport in Vascular Plants",
    unitNumber: 6,
    subtopic: "Water potential calculations (Ψ = ΨS + ΨP; ΨS = -iCRT) and plasmolysis/turgor",
    usaboCategory: "Plant Anatomy & Physiology",
    tier: 2,
    format: "mcq",
    stem: `A turgid parenchyma cell from a *Beta vulgaris* storage root has an internal solute concentration equivalent to $0.35\\text{ M}$ sucrose ($i = 1$) and an initial turgor pressure of $\\Psi_P = +0.40\\text{ MPa}$ at $27^\\circ\\text{C}$. The cell is transferred into a large open beaker containing $0.15\\text{ M}$ $\\text{CaCl}_2$ solution (assume complete dissociation, $i = 3$, and $R = 0.00831\\text{ L}\\cdot\\text{MPa}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-1}$).

Assuming negligible solute transport across the plasma membrane and rigid cell wall volume until incipient plasmolysis, what is the cell's **turgor pressure ($\\Psi_P$)** at water equilibrium?`,
    options: [
      {
        label: "A",
        text: "$0.00\\text{ MPa}$ (the cell undergoes plasmolysis)",
        isCorrect: true,
        rationale:
          "Correct! At $T = 300\\text{ K}$, $RT \\approx 2.493\\text{ L}\\cdot\\text{MPa}\\cdot\\text{mol}^{-1}$. Inside the cell initially: $\\Psi_{S,\\text{cell}} = -(1)(0.35)(2.493) = -0.873\\text{ MPa}$. In the open beaker ($\\Psi_P = 0$): $\\Psi_{\\text{bath}} = \\Psi_{S,\\text{bath}} = -(3)(0.15)(2.493) = -1.122\\text{ MPa}$. Because $\\Psi_{\\text{bath}} (-1.122\\text{ MPa}) < \\Psi_{S,\\text{cell}} (-0.873\\text{ MPa})$, water exits the cell, turgor drops to $0\\text{ MPa}$, and the protoplast pulls away from the cell wall (plasmolysis) as internal solutes concentrate until $\\Psi_{S,\\text{cell}} = -1.122\\text{ MPa}$.",
      },
      {
        label: "B",
        text: "$+0.50\\text{ MPa}$",
        isCorrect: false,
        rationale:
          "Trap! This error comes from forgetting the van 't Hoff ionization factor $i = 3$ for $\\text{CaCl}_2 \\rightarrow \\text{Ca}^{2+} + 2\\text{Cl}^-$. Using $i = 1$ gives $\\Psi_{\\text{bath}} = -0.374\\text{ MPa}$, leading to the opposite direction of water movement.",
      },
      {
        label: "C",
        text: "$-0.25\\text{ MPa}$",
        isCorrect: false,
        rationale:
          "Living parenchyma protoplasts detach from the cell wall during hypertonic dehydration rather than sustaining large negative wall tension ($\\Psi_P < 0$, which characterizes dead lignified xylem conduits); at plasmolysis $\\Psi_P = 0\\text{ MPa}$.",
      },
      {
        label: "D",
        text: "$+0.25\\text{ MPa}$",
        isCorrect: false,
        rationale:
          "Incorrect arithmetic—likely using $i = 2$ (as for $\\text{NaCl}$) instead of $i = 3$ for $\\text{CaCl}_2$, which would give $\\Psi_{\\text{bath}} = -0.748\\text{ MPa}$ and $\\Psi_P = 0.873 - 0.748 = +0.125\\text{ MPa}$.",
      },
      {
        label: "E",
        text: "$+0.87\\text{ MPa}$",
        isCorrect: false,
        rationale:
          "$+0.87\\text{ MPa}$ would be the equilibrium turgor pressure only if the cell were placed in pure distilled water ($\\Psi_{\\text{bath}} = 0\\text{ MPa}$).",
      },
    ],
    coreTakeaway:
      "In plant water potential problems ($\\Psi = \\Psi_S + \\Psi_P$, $\\Psi_S = -iCRT$), always check ionic dissociation ($i = 3$ for $\\text{CaCl}_2$) and verify whether $\\Psi_{\\text{bath}}$ is more negative than initial $\\Psi_{S,\\text{cell}}$—if so, $\\Psi_P$ floors at $0\\text{ MPa}$ (plasmolysis).",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch42-hemoglobin-t2",
    chapterNumber: 42,
    chapterTitle: "Circulation and Gas Exchange",
    unitNumber: 7,
    subtopic:
      "Hemoglobin O2 dissociation curves, Cooperativity, Bohr shift (pH/CO2/2,3-BPG), fetal Hb, and myoglobin",
    usaboCategory: "Animal Anatomy & Physiology",
    tier: 2,
    format: "mcq",
    stem: `Human fetal hemoglobin (**HbF**, $\\alpha_2\\gamma_2$) and adult maternal hemoglobin (**HbA**, $\\alpha_2\\beta_2$) have nearly identical intrinsic $\\text{O}_2$ affinities when stripped of all organic phosphates in dialyzed buffer. Yet in vivo across the placental chorionic villi, HbF exhibits a significantly lower $P_{50}$ than maternal HbA. Which molecular mechanism directly accounts for this physiological difference?`,
    options: [
      {
        label: "A",
        text: "The fetal $\\gamma$-globin chain substitutes a neutral serine for a positively charged histidine (His143) in the central cavity, weakening binding of negatively charged 2,3-bisphosphoglycerate (2,3-BPG).",
        isCorrect: true,
        rationale:
          "Correct! 2,3-BPG carries roughly $-5$ charge at physiological $\\text{pH}$ and stabilizes the tense (T, low-affinity) state of HbA via electrostatic salt bridges in the $\\beta$-chain central cavity. Fetal $\\gamma$-chains have fewer cationic residues in this pocket, bind 2,3-BPG more weakly, and remain shifted toward the relaxed (R, high-affinity) state.",
      },
      {
        label: "B",
        text: "Fetal $\\gamma$-globin lacks cooperativity ($n_H \\approx 1$), giving HbF a hyperbolic dissociation curve identical to monomeric myoglobin.",
        isCorrect: false,
        rationale:
          "Trap! HbF is still a cooperative $\\alpha_2\\gamma_2$ tetramer with a sigmoidal dissociation curve ($n_H \\approx 2.8$), which is essential so HbF can still unload $\\text{O}_2$ efficiently to systemic fetal tissues.",
      },
      {
        label: "C",
        text: "Fetal erythrocytes lack carbonic anhydrase, preventing $\\text{CO}_2$-induced carbaminohemoglobin formation.",
        isCorrect: false,
        rationale:
          "Fetal RBCs express carbonic anhydrase; in fact, the **double Bohr shift** across the placenta (fetal blood losing $\\text{CO}_2$ and rising in $\\text{pH}$ while maternal blood gains $\\text{CO}_2$ and drops in $\\text{pH}$) further enhances $\\text{O}_2$ transfer.",
      },
      {
        label: "D",
        text: "HbF coordinates $\\text{Fe}^{3+}$ (ferric heme) rather than $\\text{Fe}^{2+}$ (ferrous heme), strengthening $\\text{O}_2$ coordination.",
        isCorrect: false,
        rationale:
          "Ferric ($\\text{Fe}^{3+}$) hemoglobin is **methemoglobin**, which *cannot* reversibly bind $\\text{O}_2$ at all.",
      },
      {
        label: "E",
        text: "2,3-BPG binds allosterically to the R-state of HbF, locking fetal hemoglobin in a high-affinity conformation.",
        isCorrect: false,
        rationale:
          "2,3-BPG is an allosteric stabilizer of the **deoxygenated T-state** (decreasing $\\text{O}_2$ affinity); HbF's higher $\\text{O}_2$ affinity stems from *reduced* 2,3-BPG binding, not R-state stabilization.",
      },
    ],
    coreTakeaway:
      "Stripped HbF and HbA have nearly identical $\\text{O}_2$ affinities; HbF's left-shifted in vivo curve arises because $\\gamma$-subunits lack key positively charged pocket residues (His143 $\\rightarrow$ Ser) that bind T-state stabilizer 2,3-BPG.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch15-linkage-t3",
    chapterNumber: 15,
    chapterTitle: "The Chromosomal Basis of Inheritance",
    unitNumber: 3,
    usaboCategory: "Genetics & Evolution",
    subtopic: "Genetic linkage, recombination frequency, and three-point testcross mapping",
    tier: 3,
    format: "mcq",
    stem: `In *Drosophila melanogaster*, three recessive autosomal mutations—**scarlet** eyes ($st$), **ebony** body ($e$), and **spineless** bristles ($ss$)—reside on Chromosome 3. Females heterozygous in *trans* at unknown phase are testcrossed to $st\\;e\\;ss / st\\;e\\;ss$ males, yielding $1{,}000$ progeny:

| Phenotype | Count |
| :--- | :---: |
| scarlet, spineless ($st\\;+\\;ss$) | $366$ |
| ebony ($+\\;e\\;+$) | $364$ |
| scarlet ($st\\;+\\;+$) | $69$ |
| ebony, spineless ($+\\;e\\;ss$) | $71$ |
| scarlet, ebony, spineless ($st\\;e\\;ss$) | $58$ |
| wild-type ($+\\;+\\;+$) | $56$ |
| scarlet, ebony ($st\\;e\\;+$) | $8$ |
| spineless ($+\\;+\\;ss$) | $8$ |

What is the **gene order**, the **map distance between the outer loci**, and the **coefficient of coincidence ($c$)**?`,
    options: [
      {
        label: "A",
        text: "Order $st - ss - e$; outer map distance $= 28.6\\text{ cM}$; coefficient of coincidence $c \\approx 0.79$",
        isCorrect: true,
        rationale:
          "Correct! Parental classes ($366 + 364$) are $st\\;ss\\;+$ and $+\\;+\\;e$; double-crossover (DCO) classes ($8 + 8 = 16$) are $st\\;+\\;e$ and $+\\;ss\\;+$. Comparing parentals ($st\\;ss\\;+$) with DCO ($+\\;ss\\;+$ vs. $st\\;+\\;e$) shows **$ss$** swapped relative to $st$ and $e$, so **$ss$ is the middle locus** ($st - ss - e$). Recombination $st - ss = \\frac{58 + 56 + 8 + 8}{1000} = 13.0\\%$ ($13.0\\text{ cM}$); recombination $ss - e = \\frac{69 + 71 + 8 + 8}{1000} = 15.6\\%$ ($15.6\\text{ cM}$). Additive outer distance $= 13.0 + 15.6 = 28.6\\text{ cM}$. Expected DCO $= 0.130 \\times 0.156 = 0.02028$ ($20.28$ flies); observed DCO $= 0.016$, so $c = \\frac{0.016}{0.02028} \\approx 0.79$.",
      },
      {
        label: "B",
        text: "Order $st - ss - e$; outer map distance $= 25.4\\text{ cM}$; coefficient of coincidence $c \\approx 0.21$",
        isCorrect: false,
        rationale:
          "Two classic traps! First, $25.4\\%$ omits adding DCOs twice when summing adjacent intervals ($11.4 + 14.0 = 25.4$ instead of $13.0 + 15.6 = 28.6\\text{ cM}$). Second, $0.21 = 1 - c$ is **chromosomal interference ($I$)**, not the coefficient of coincidence ($c$).",
      },
      {
        label: "C",
        text: "Order $st - e - ss$; outer map distance $= 28.6\\text{ cM}$; coefficient of coincidence $c \\approx 0.79$",
        isCorrect: false,
        rationale:
          "Wrong middle gene: if $e$ were in the middle of parental $st\\;+\\;ss / +\\;e\\;+$, a double crossover swapping only $e$ would yield $st\\;e\\;ss$ and $+\\;+\\;+$, which have $58$ and $56$ progeny rather than the rarest $8$ and $8$ classes.",
      },
      {
        label: "D",
        text: "Order $ss - st - e$; outer map distance $= 27.0\\text{ cM}$; coefficient of coincidence $c \\approx 0.79$",
        isCorrect: false,
        rationale:
          "Wrong middle gene AND $27.0\\%$ counts DCOs only once instead of twice across the two intervals.",
      },
      {
        label: "E",
        text: "Order $st - ss - e$; outer map distance $= 28.6\\text{ cM}$; coefficient of coincidence $c \\approx 1.27$",
        isCorrect: false,
        rationale:
          "Inverted ratio: $c = \\frac{\\text{Observed DCO}}{\\text{Expected DCO}} = \\frac{16}{20.28} = 0.79$, not $\\frac{20.28}{16} = 1.27$.",
      },
    ],
    coreTakeaway:
      "In 3-point crosses: (1) compare parental vs. rarest DCO genotypes to find the middle allele that flipped; (2) include DCOs in BOTH single-interval RF calculations ($d_{\\text{outer}} = RF_1 + RF_2$); (3) distinguish coincidence $c = \\text{Obs}/\\text{Exp}$ from interference $I = 1 - c$.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch44-nephron-t4",
    chapterNumber: 44,
    chapterTitle: "Osmoregulation and Excretion",
    unitNumber: 7,
    subtopic:
      "Countercurrent multiplier in Loop of Henle, vasa recta, ADH/aquaporin-2, and RAAS (renin-angiotensin-aldosterone) vs. ANP",
    usaboCategory: "Animal Anatomy & Physiology",
    tier: 4,
    format: "sata",
    stem: `A patient receives an intravenous dose of **furosemide**, a loop diuretic that specifically inhibits the apical $\\text{Na}^+-\\text{K}^+-2\\text{Cl}^-$ cotransporter (**NKCC2**) in the thick ascending limb (TAL) of the Loop of Henle.

**Select ALL physiological changes expected shortly after NKCC2 inhibition compared to baseline.**`,
    options: [
      {
        label: "A",
        text: "Maximal urine concentrating ability falls, even if exogenous vasopressin (ADH) is infused at saturating doses.",
        isCorrect: true,
        rationale:
          "Correct. ADH inserts aquaporin-2 into collecting duct principal cells, but passive water reabsorption requires the hyperosmotic medullary interstitial gradient built by NKCC2 in the TAL.",
      },
      {
        label: "B",
        text: "Urinary excretion of $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ increases.",
        isCorrect: true,
        rationale:
          "Correct! High-yield USABO physiology pearl: in the TAL, apical $\\text{K}^+$ recycling via ROMK creates a **lumen-positive transepithelial potential** ($+8\\text{ mV}$) that drives paracellular reabsorption of divalent cations ($\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$). Blocking NKCC2 abolishes this lumen-positive voltage, causing hypercalciuria and hypomagnesemia.",
      },
      {
        label: "C",
        text: "Urinary $\\text{K}^+$ excretion decreases because $\\text{K}^+$ is no longer reabsorbed in the thick ascending limb.",
        isCorrect: false,
        rationale:
          "Classic trap! Blocking NKCC2 actually causes **hypokalemia (increased urinary $\\text{K}^+$ loss)**: both lost TAL $\\text{K}^+$ reabsorption AND high distal $\\text{Na}^+$ / tubular flow delivery to aldosterone-sensitive principal cells stimulate ENaC $\\text{Na}^+$ uptake and lumen-negative $\\text{K}^+$ secretion.",
      },
      {
        label: "D",
        text: "Tubular fluid entering the early distal convoluted tubule becomes hyperosmotic ($> 300\\text{ mOsm/L}$) rather than hypoosmotic ($\\sim 100\\text{ mOsm/L}$).",
        isCorrect: false,
        rationale:
          "Careful! The TAL is the 'diluting segment'—normally it lowers filtrate osmolarity from hyperosmotic down to $\\sim 100\\text{ mOsm/L}$. Under complete NKCC2 blockade and washed-out medullary gradient, fluid leaving the TAL approaches **isosmotic** ($\\sim 300\\text{ mOsm/L}$), not hyperosmotic.",
      },
      {
        label: "E",
        text: "Plasma renin activity rises due to both extracellular volume contraction and direct blockade of macula densa NKCC2 $\\text{NaCl}$ sensing.",
        isCorrect: true,
        rationale:
          "Correct! Macula densa cells sense luminal $\\text{NaCl}$ specifically via apical NKCC2; blocking NKCC2 mimics low distal $\\text{NaCl}$ delivery, triggering prostaglandin-mediated renin release from juxtaglomerular cells.",
      },
    ],
    coreTakeaway:
      "TAL NKCC2 drives three linked processes: (1) the corticomedullary osmotic gradient needed for ADH action, (2) lumen-positive paracellular $\\text{Ca}^{2+}/\\text{Mg}^{2+}$ uptake, and (3) macula densa $\\text{NaCl}$ sensing.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch39-phytochrome-t1",
    chapterNumber: 39,
    chapterTitle: "Plant Responses to Internal and External Signals",
    unitNumber: 6,
    subtopic: "Short-day vs. long-day night-break experiments, statolith gravitropism, and hypersensitive/SAR pathogen defense",
    usaboCategory: "Plant Anatomy & Physiology",
    tier: 1,
    format: "mcq",
    stem: `*Xanthium strumarium* (cocklebur) is a **short-day (long-night) plant** with a critical night length of $9\\text{ hours}$. Plants are grown under a $10\\text{-hour light} / 14\\text{-hour dark}$ photoperiod. Halfway through the $14\\text{-hour}$ dark period, the plants receive a brief sequence of monochromatic light flashes:

$$\\text{Red (660 nm)} \\longrightarrow \\text{Far-Red (730 nm)} \\longrightarrow \\text{Red (660 nm)} \\longrightarrow \\text{Far-Red (730 nm)}$$

What is the resulting flowering response and the predominant phytochrome state immediately after the final flash?`,
    options: [
      {
        label: "A",
        text: "The plants **flower**; phytochrome is predominantly in the **$P_r$** state.",
        isCorrect: true,
        rationale:
          "Correct! Phytochrome photoreversibility depends strictly on the **final** flash in a rapid sequence. Far-red light ($730\\text{ nm}$) photoconverts active $P_{fr}$ back to $P_r$, preserving the perception of an uninterrupted long night ($14\\text{ h} > 9\\text{ h}$) so the short-day plant flowers.",
      },
      {
        label: "B",
        text: "The plants **do not flower**; phytochrome is predominantly in the **$P_{fr}$** state.",
        isCorrect: false,
        rationale:
          "This would occur if the final flash had been **Red ($660\\text{ nm}$)**, which converts $P_r \\rightarrow P_{fr}$ and resets the night-length timer.",
      },
      {
        label: "C",
        text: "The plants **do not flower**; phytochrome is predominantly in the **$P_r$** state.",
        isCorrect: false,
        rationale:
          "This outcome describes a **long-day (short-night)** plant (such as spinach or *Arabidopsis*) exposed to a $14\\text{-hour}$ night ending with a Far-Red flash.",
      },
      {
        label: "D",
        text: "The plants **flower**; phytochrome is predominantly in the **$P_{fr}$** state.",
        isCorrect: false,
        rationale:
          "Far-red light absorbs maximally by $P_{fr}$ and drives $P_{fr} \\rightarrow P_r$; high $P_{fr}$ mid-night inhibits flowering in short-day plants.",
      },
      {
        label: "E",
        text: "The plants **do not flower** because any light flash during the scotophase irreversibly degrades phytochrome.",
        isCorrect: false,
        rationale:
          "Red/far-red phytochrome isomerization is photoreversible whenever flashes are given without a long intervening lag period.",
      },
    ],
    coreTakeaway:
      "Red ($660\\text{ nm}$) drives $P_r \\rightarrow P_{fr}$ (mimicking daylight and interrupting the night); Far-Red ($730\\text{ nm}$) drives $P_{fr} \\rightarrow P_r$ (reversing the red night-break). Only the final flash determines the outcome.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch23-hardy-weinberg-t2",
    chapterNumber: 23,
    chapterTitle: "The Evolution of Populations",
    unitNumber: 4,
    subtopic: "Hardy-Weinberg equilibrium (p + q = 1, p^2 + 2pq + q^2 = 1) including X-linked & multiple alleles",
    usaboCategory: "Genetics & Evolution",
    tier: 2,
    format: "mcq",
    stem: `In a large, randomly mating island population at Hardy-Weinberg equilibrium with an equal $1:1$ sex ratio, an **X-linked recessive** trait (red-green color blindness) affects **$8\\%$ of males**. What fraction of **all color-blind individuals** in this entire population are **female**?`,
    options: [
      {
        label: "A",
        text: "$\\frac{2}{27}$ ($\\approx 7.4\\%$)",
        isCorrect: true,
        rationale:
          "Correct! In hemizygous males ($XY$), phenotype frequency equals allele frequency: $q = 0.08$. In females ($XX$), affected homozygote frequency is $q^2 = (0.08)^2 = 0.0064$. With a $1:1$ sex ratio ($50\\%$ male, $50\\%$ female), out of every $10{,}000$ total individuals ($5{,}000$ M, $5{,}000$ F), affected males $= 5{,}000 \\times 0.08 = 400$ and affected females $= 5{,}000 \\times 0.0064 = 32$. Thus the fraction of affected individuals who are female is $\\frac{32}{400 + 32} = \\frac{32}{432} = \\frac{2}{27} \\approx 7.41\\%$, or algebraically $\\frac{q^2}{q + q^2} = \\frac{q}{1 + q} = \\frac{0.08}{1.08} = \\frac{2}{27}$.",
      },
      {
        label: "B",
        text: "$0.64\\%$",
        isCorrect: false,
        rationale:
          "Trap! $q^2 = 0.0064$ ($0.64\\%$) is the prevalence of color blindness *among females*, NOT the conditional probability $P(\\text{Female} \\mid \\text{Color-blind})$.",
      },
      {
        label: "C",
        text: "$0.32\\%$",
        isCorrect: false,
        rationale:
          "$0.32\\%$ ($\\frac{1}{2}q^2$) is the fraction of the *total population* consisting of color-blind females, before dividing by total color-blind individuals ($4.32\\%$).",
      },
      {
        label: "D",
        text: "$8.0\\%$",
        isCorrect: false,
        rationale:
          "$8.0\\%$ ($q / 1$) forgets to include affected females ($q^2$) in the denominator: $\\frac{q^2}{q} = q = 0.08$, whereas total affected is proportional to $q + q^2$.",
      },
      {
        label: "E",
        text: "$14.7\\%$",
        isCorrect: false,
        rationale:
          "$2pq = 2(0.92)(0.08) = 14.72\\%$ is the frequency of *carrier* females, who are phenotypically unaffected.",
      },
    ],
    coreTakeaway:
      "For an X-linked recessive allele at frequency $q$ under a $1:1$ sex ratio, affected males : affected females $= q : q^2 = 1 : q$, so the fraction of affected individuals who are female is always $\\frac{q}{1 + q}$.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch51-hamilton-t2",
    chapterNumber: 51,
    chapterTitle: "Animal Behavior",
    unitNumber: 7,
    subtopic:
      "Optimal foraging theory, mating systems, game theory, and Hamilton's rule (rB > C) inclusive fitness",
    usaboCategory: "Ethology",
    tier: 2,
    format: "mcq",
    stem: `In a eusocial hymenopteran species (*haplodiploid* sex determination: females are diploid $2n$, males develop parthenogenetically from unfertilized eggs and are haploid $n$), a single queen mates **once** with a single haploid drone. An altruistic sterile worker can sacrifice her own life (forgoing a hypothetical personal reproductive output of $C = 3$ offspring) to save a brood of **full sisters** from a predatory hornet.

Under Hamilton's rule ($rB > C$), what is the **minimum number of full sisters ($B$)** whose survival must be ensured (in reproductive-offspring equivalents) for this altruistic allele to be favored by kin selection, and how would that threshold change if the brood instead consisted of **brothers**?`,
    options: [
      {
        label: "A",
        text: "$B > 4$ full sisters ($r = 0.75$); if saving brothers ($r = 0.25$), the threshold rises threefold to $B > 12$.",
        isCorrect: true,
        rationale:
          "Correct! Under monandrous haplodiploidy, full sisters receive the exact same paternal genome ($100\\%$ identical for the paternal half: $0.5 \\times 1 = 0.50$) plus half of the diploid queen's alleles ($0.5 \\times 0.5 = 0.25$), giving $r_{\\text{full sisters}} = 0.75$. Thus $0.75 B > 3 \\implies B > 4$. Because haploid brothers carry only maternal alleles ($50\\%$ chance a given maternal allele in a sister entered an unfertilized brother egg, weighted across only the maternal half of the sister's genome), $r_{\\text{sister}\\rightarrow\\text{brother}} = 0.5 \\times 0.5 = 0.25$, requiring $0.25 B > 3 \\implies B > 12$.",
      },
      {
        label: "B",
        text: "$B > 6$ full sisters ($r = 0.50$); if saving brothers ($r = 0.50$), the threshold remains $B > 6$.",
        isCorrect: false,
        rationale:
          "$r = 0.50$ applies to diploid-diploid full siblings, ignoring haplodiploid clonal paternal transmission.",
      },
      {
        label: "C",
        text: "$B > 4$ full sisters ($r = 0.75$); if saving brothers ($r = 0.50$), the threshold rises to $B > 6$.",
        isCorrect: false,
        rationale:
          "Asymmetric relatedness trap! Half of a female worker's alleles are paternal, and haploid brothers have **no father**, so the probability an allele sampled at random from a sister is IBD in her brother is $\\frac{1}{2}(0) + \\frac{1}{2}(\\frac{1}{2}) = 0.25$, whereas from brother to sister it is $0.50$ (weighted further by sex reproductive value).",
      },
      {
        label: "D",
        text: "$B > 3$ full sisters ($r = 1.0$); if saving brothers ($r = 0.50$), the threshold rises to $B > 6$.",
        isCorrect: false,
        rationale:
          "Full sisters share $100\\%$ of their *paternal* alleles, not $100\\%$ of their total genome ($r = 0.75$, not $1.0$).",
      },
      {
        label: "E",
        text: "$B > 8$ full sisters ($r = 0.375$); if saving brothers ($r = 0.25$), the threshold rises to $B > 12$.",
        isCorrect: false,
        rationale:
          "$r = 0.375$ would correspond to mixed paternity (e.g., a queen mating equally with two unrelated males, yielding half full-sisters at $0.75$ and half maternal half-sisters at $0.25$, averaging $0.50$, not single mating).",
      },
    ],
    coreTakeaway:
      "In monandrous haplodiploids, a female worker's relatedness is $r = 0.75$ to full sisters ($0.5_{\\text{pat}} + 0.25_{\\text{mat}}$), $r = 0.50$ to her own daughters, and $r = 0.25$ to brothers.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
  {
    id: "seed-ch55-ecology-npp-t1",
    chapterNumber: 55,
    chapterTitle: "Ecosystems and Restoration Ecology",
    unitNumber: 8,
    subtopic: "Production efficiency vs. trophic efficiency (~10% rule) and inverted aquatic biomass pyramids",
    usaboCategory: "Ecology",
    tier: 1,
    format: "mcq",
    stem: `A caterpillar consumes $200\\text{ J}$ of *Brassica* leaf tissue. Calorimetry shows that $100\\text{ J}$ is egested as frass (feces), $67\\text{ J}$ is expended in cellular respiration, and $33\\text{ J}$ is incorporated into new larval biomass. What is this herbivore's **production efficiency**?`,
    options: [
      {
        label: "A",
        text: "$33\\%$",
        isCorrect: true,
        rationale:
          "Correct! Campbell defines **production efficiency** as $\\frac{\\text{Net Secondary Production}}{\\text{Assimilation of Primary Production}} \\times 100\\%$. Assimilated energy $= \\text{Ingested} - \\text{Feces} = 200\\text{ J} - 100\\text{ J} = 100\\text{ J}$ (or $R + \\text{NSP} = 67 + 33 = 100\\text{ J}$). Thus production efficiency $= \\frac{33\\text{ J}}{100\\text{ J}} = 33\\%$.",
      },
      {
        label: "B",
        text: "$16.5\\%$",
        isCorrect: false,
        rationale:
          "Classic USABO trap! $\\frac{33\\text{ J}}{200\\text{ J}} = 16.5\\%$ divides by *total ingested* energy rather than *assimilated* energy (unassimilated cellulose in feces never entered the consumer's metabolism).",
      },
      {
        label: "C",
        text: "$50\\%$",
        isCorrect: false,
        rationale:
          "$\\frac{100\\text{ J}}{200\\text{ J}} = 50\\%$ is **assimilation efficiency**, not production efficiency.",
      },
      {
        label: "D",
        text: "$49.3\\%$",
        isCorrect: false,
        rationale:
          "$\\frac{33}{67} = 49.3\\%$ divides net secondary production by respiration alone rather than total assimilation ($R + \\text{NSP}$).",
      },
      {
        label: "E",
        text: "$67\\%$",
        isCorrect: false,
        rationale:
          "$67\\%$ is the fraction of assimilated energy lost as respiratory heat, not converted into new biomass.",
      },
    ],
    coreTakeaway:
      "Production efficiency $= \\frac{\\text{Net Secondary Production}}{\\text{Assimilated Energy}}$, where $\\text{Assimilated} = \\text{Ingested} - \\text{Feces} = \\text{Respiration} + \\text{Growth/Reproduction}$. Endotherms (birds/mammals) average $1\\text{–}3\\%$; insects/microorganisms reach $30\\text{–}40\\%$.",
    createdAt: "2026-11-29T15:00:00.000Z",
    source: "seed",
  },
];
