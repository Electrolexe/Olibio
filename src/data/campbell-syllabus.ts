import { CampbellChapter, CampbellUnit, USABOCategory } from "@/types/quiz";

export const USABO_WEIGHTS: Record<
  USABOCategory,
  { weight: number; label: string; badgeColor: string }
> = {
  "Animal Anatomy & Physiology": {
    weight: 0.25,
    label: "25% of USABO",
    badgeColor: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  },
  "Cell Biology & Biochemistry": {
    weight: 0.2,
    label: "20% of USABO",
    badgeColor: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  },
  "Genetics & Evolution": {
    weight: 0.2,
    label: "20% of USABO",
    badgeColor: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  },
  "Plant Anatomy & Physiology": {
    weight: 0.15,
    label: "15% of USABO",
    badgeColor: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  },
  Ecology: {
    weight: 0.1,
    label: "10% of USABO",
    badgeColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  },
  Ethology: {
    weight: 0.05,
    label: "5% of USABO",
    badgeColor: "bg-pink-500/15 text-pink-300 border-pink-500/30",
  },
  "Biosystematics & Diversity": {
    weight: 0.05,
    label: "5% of USABO",
    badgeColor: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  },
};

export const CAMPBELL_UNITS: CampbellUnit[] = [
  {
    number: 1,
    title: "The Chemistry of Life",
    subtitle: "Chapters 1–5 • Water, Carbon & Biological Macromolecules",
    color: "from-cyan-500 to-blue-600",
    chapters: [
      {
        number: 1,
        title: "Evolution, the Themes of Biology, and Scientific Inquiry",
        unitNumber: 1,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Emergent properties and biological hierarchy",
          "Negative vs. positive feedback regulation",
          "Experimental controls and hypothesis testing",
        ],
      },
      {
        number: 2,
        title: "The Chemical Context of Life",
        unitNumber: 1,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Covalent, ionic, hydrogen bonds, and van der Waals interactions",
          "Radioactive isotopes and half-life calculations in pulse-chase assays",
          "Chemical equilibrium and electronegativity",
        ],
      },
      {
        number: 3,
        title: "Water and Life",
        unitNumber: 1,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Cohesion, surface tension, and specific heat of water",
          "pH, pKa, and Henderson-Hasselbalch buffer systems",
          "Bicarbonate buffering in physiological systems",
        ],
      },
      {
        number: 4,
        title: "Carbon and the Molecular Diversity of Life",
        unitNumber: 1,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Structural, cis-trans, and enantiomeric isomers",
          "Seven biologically critical functional groups (hydroxyl, carbonyl, carboxyl, amino, sulfhydryl, phosphate, methyl)",
          "Ionization states of functional groups across physiological pH",
        ],
      },
      {
        number: 5,
        title: "The Structure and Function of Large Biological Molecules",
        unitNumber: 1,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Alpha vs. beta glycosidic linkages in starch, glycogen, cellulose, and chitin",
          "Saturated/unsaturated fatty acids, phospholipids, and steroid rings",
          "Primary, secondary, tertiary, and quaternary protein folding & denaturation",
          "Purines vs. pyrimidines, phosphodiester directionality, and Chargaff rules",
        ],
      },
    ],
  },
  {
    number: 2,
    title: "The Cell",
    subtitle: "Chapters 6–12 • Organelles, Membranes, Metabolism & Signaling",
    color: "from-sky-500 to-indigo-600",
    chapters: [
      {
        number: 6,
        title: "A Tour of the Cell",
        unitNumber: 2,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Light, fluorescence, TEM, and SEM microscopy + differential centrifugation",
          "Endomembrane trafficking (ER, Golgi cis-to-trans, lysosomes)",
          "Cytoskeleton motors (dynein, kinesin, myosin) and extracellular junctions",
        ],
      },
      {
        number: 7,
        title: "Membrane Structure and Function",
        unitNumber: 2,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Fluid mosaic model, cholesterol buffering, and FRAP experiments",
          "Osmolarity, tonicity, and electrochemical gradients",
          "Na+/K+ pump, H+ cotransport, and receptor-mediated endocytosis",
        ],
      },
      {
        number: 8,
        title: "An Introduction to Metabolism",
        unitNumber: 2,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Gibbs free energy (ΔG = ΔH - TΔS) and ATP energy coupling",
          "Michaelis-Menten kinetics (Km and Vmax) and Lineweaver-Burk plots",
          "Competitive, noncompetitive, uncompetitive, and allosteric regulation",
        ],
      },
      {
        number: 9,
        title: "Cellular Respiration and Fermentation",
        unitNumber: 2,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Glycolysis & PFK-1 regulation, pyruvate oxidation, and citric acid cycle",
          "Electron transport chain complexes I–IV, ubiquinone, and cytochrome c",
          "Chemiosmosis, proton-motive force, uncouplers (DNP), and ETC inhibitors (rotenone, cyanide, oligomycin)",
          "Lactic acid vs. alcohol fermentation and facultative anaerobes",
        ],
      },
      {
        number: 10,
        title: "Photosynthesis",
        unitNumber: 2,
        usaboCategory: "Plant Anatomy & Physiology",
        keyConcepts: [
          "Absorption vs. action spectra (Engelmann experiment) and photosystems II & I",
          "Linear vs. cyclic electron flow in thylakoid membranes",
          "Calvin cycle stoichiometry, Rubisco oxygenation, and photorespiration",
          "C3, C4 (PEP carboxylase, bundle-sheath), and CAM adaptations",
        ],
      },
      {
        number: 11,
        title: "Cell Communication",
        unitNumber: 2,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "GPCRs, RTKs, ligand-gated ion channels, and intracellular steroid receptors",
          "Phosphorylation cascades (kinases vs. phosphatases) and signal amplification",
          "Second messengers: cAMP/adenylyl cyclase, IP3, DAG, and Ca2+ release",
        ],
      },
      {
        number: 12,
        title: "The Cell Cycle",
        unitNumber: 2,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Mitotic phases, kinetochore microtubule depolymerization, and cytokinesis",
          "Cyclin-Cdk complexes (MPF) and G1, G2, and M spindle checkpoints",
          "Growth factors, density-dependent inhibition, p53, and oncogenes",
        ],
      },
    ],
  },
  {
    number: 3,
    title: "Genetics",
    subtitle: "Chapters 13–21 • Meiosis, Inheritance, Molecular Biology & Biotech",
    color: "from-violet-500 to-purple-600",
    chapters: [
      {
        number: 13,
        title: "Meiosis and Sexual Life Cycles",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Diploid-dominant, haploid-dominant, and alternation of generations life cycles",
          "Synapsis, crossing over at chiasmata, and cohesin cleavage in Meiosis I vs. II",
          "Independent assortment and combinatorial genetic variation",
        ],
      },
      {
        number: 14,
        title: "Mendel and the Gene Idea",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Multi-locus probability rules and chi-square goodness-of-fit tests",
          "Incomplete dominance, codominance, epistasis, and complementation tests",
          "Human pedigree analysis (autosomal/X-linked recessive & dominant, mitochondrial)",
        ],
      },
      {
        number: 15,
        title: "The Chromosomal Basis of Inheritance",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Sex-linked inheritance, X-inactivation (Barr bodies), and nondisjunction",
          "Genetic linkage, recombination frequency, and three-point testcross mapping",
          "Genomic imprinting (Igf2) and extranuclear organelle inheritance",
        ],
      },
      {
        number: 16,
        title: "The Molecular Basis of Inheritance",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Griffith, Hershey-Chase, and Meselson-Stahl semiconservative replication experiments",
          "Leading vs. lagging strand synthesis (helicase, topoisomerase, primase, Pol III, Pol I, ligase)",
          "Mismatch repair, nucleotide excision repair, telomerase, and chromatin packing",
        ],
      },
      {
        number: 17,
        title: "Gene Expression: From Gene to Protein",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Prokaryotic vs. eukaryotic transcription promoters, RNA polymerases, and spliceosomes",
          "Aminoacyl-tRNA synthetases, wobble pairing, and ribosome A/P/E sites",
          "Signal peptides, SRP cotranslational translocation, and frameshift/nonsense/missense mutations",
        ],
      },
      {
        number: 18,
        title: "Regulation of Gene Expression",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "trp (repressible) and lac (inducible + CAP-cAMP positive control) operons",
          "Histone acetylation, DNA methylation, enhancers, and alternative splicing",
          "miRNAs/siRNAs, ubiquitin-proteasome degradation, and maternal effect genes (bicoid)",
        ],
      },
      {
        number: 19,
        title: "Viruses",
        unitNumber: 3,
        usaboCategory: "Cell Biology & Biochemistry",
        keyConcepts: [
          "Baltimore viral genome classes (dsDNA, ssRNA +/-, retroviruses with reverse transcriptase)",
          "Lytic vs. lysogenic bacteriophage cycles and prophage induction",
          "Viroids, prions, antigenic drift vs. antigenic shift",
        ],
      },
      {
        number: 20,
        title: "DNA Tools and Biotechnology",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Restriction digest mapping, gel electrophoresis, PCR, and RT-qPCR",
          "Sanger dideoxy sequencing vs. next-generation sequencing & RNA-seq",
          "CRISPR-Cas9 gene editing, expression vectors, and cDNA libraries",
        ],
      },
      {
        number: 21,
        title: "Genomes and Their Evolution",
        unitNumber: 3,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Transposable elements (transposons vs. retrotransposons) and gene duplication",
          "Exon shuffling, multigene families (globins), and synteny",
          "Evo-devo Hox genes and cis-regulatory evolution",
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Mechanisms of Evolution",
    subtitle: "Chapters 22–25 • Natural Selection, Population Genetics & Speciation",
    color: "from-fuchsia-500 to-rose-600",
    chapters: [
      {
        number: 22,
        title: "Descent with Modification: A Darwinian View of Life",
        unitNumber: 4,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Natural selection, adaptation, and evolutionary fitness",
          "Homology vs. convergent evolution (analogy) and vestigial structures",
          "Biogeography and fossil transitional forms",
        ],
      },
      {
        number: 23,
        title: "The Evolution of Populations",
        unitNumber: 4,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Hardy-Weinberg equilibrium (p + q = 1, p^2 + 2pq + q^2 = 1) including X-linked & multiple alleles",
          "Genetic drift (founder & bottleneck effects) and gene flow",
          "Directional, disruptive, stabilizing, frequency-dependent, and heterozygote advantage selection",
        ],
      },
      {
        number: 24,
        title: "The Origin of Species",
        unitNumber: 4,
        usaboCategory: "Genetics & Evolution",
        keyConcepts: [
          "Biological, morphological, and ecological species concepts",
          "Prezygotic vs. postzygotic reproductive barriers",
          "Allopatric vs. sympatric speciation (autopolyploidy and allopolyploidy) & hybrid zones",
        ],
      },
      {
        number: 25,
        title: "The History of Life on Earth",
        unitNumber: 4,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Abiotic synthesis, RNA world ribozymes, and radiometric dating",
          "Serial endosymbiosis evidence for mitochondria and plastids",
          "Cambrian explosion, mass extinctions, adaptive radiations, and heterochrony (paedomorphosis)",
        ],
      },
    ],
  },
  {
    number: 5,
    title: "The Evolutionary History of Biological Diversity",
    subtitle: "Chapters 26–34 • Phylogenetics, Prokaryotes, Protists, Plants, Fungi & Animals",
    color: "from-teal-500 to-emerald-600",
    chapters: [
      {
        number: 26,
        title: "Phylogeny and the Tree of Life",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Monophyletic, paraphyletic, and polyphyletic groups",
          "Synapomorphies, symplesiomorphies, outgroups, and maximum parsimony",
          "Orthologs vs. paralogs, molecular clocks, and horizontal gene transfer",
        ],
      },
      {
        number: 27,
        title: "Bacteria and Archaea",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Gram-positive vs. Gram-negative cell walls (peptidoglycan & LPS) and archaeal ether lipids",
          "Transformation, transduction, F-plasmid conjugation, and Hfr strains",
          "Photoautotrophs, chemoautotrophs, photoheterotrophs, chemoheterotrophs, and nitrogen fixation",
        ],
      },
      {
        number: 28,
        title: "Protists",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Primary vs. secondary endosymbiosis across Excavata, SAR, Archaeplastida, and Unikonta",
          "Stramenopiles (diatoms, brown algae), Alveolates (dinoflagellates, apicomplexans/Plasmodium, ciliates), and Rhizarians",
          "Slime molds (plasmodial vs. cellular) and red/green algal clades",
        ],
      },
      {
        number: 29,
        title: "Plant Diversity I: How Plants Colonized Land",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Derived embryophyte traits (apical meristems, walled spores in sporangia, gametangia)",
          "Bryophytes (liverworts, mosses, hornworts) with gametophyte-dominant life cycles",
          "Seedless vascular plants (lycophytes & monilophytes), xylem/phloem evolution, and homospory vs. heterospory",
        ],
      },
      {
        number: 30,
        title: "Plant Diversity II: The Evolution of Seed Plants",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Reduced gametophytes, ovules/integuments, and pollen grains",
          "Gymnosperm phyla (Cycadophyta, Ginkgophyta, Gnetophyta, Coniferophyta)",
          "Angiosperm floral structure, double fertilization (2n zygote + 3n endosperm), and monocots vs. eudicots",
        ],
      },
      {
        number: 31,
        title: "Fungi",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Chitin cell walls, absorptive heterotrophy, septate vs. coenocytic hyphae, and mycorrhizae (ectomycorrhizal vs. arbuscular)",
          "Plasmogamy, heterokaryotic/dikaryotic stage, and karyogamy",
          "Chytrids, Mucoromycetes, Ascomycetes (8 ascospores), Basidiomycetes (4 basidiospores), and lichens",
        ],
      },
      {
        number: 32,
        title: "An Overview of Animal Diversity",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Cleavage, blastula, gastrulation, and germ layers (ectoderm, mesoderm, endoderm)",
          "Protostome (spiral, determinate, schizocoelous) vs. deuterostome (radial, indeterminate, enterocoelous) development",
          "Bilaterian clades: Deuterostomia, Lophotrochozoa, and Ecdysozoa",
        ],
      },
      {
        number: 33,
        title: "An Introduction to Invertebrates",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Porifera (choanocytes) and Cnidaria (cnidocytes, diploblastic polyp/medusa)",
          "Lophotrochozoans: Platyhelminthes (protonephridia), Syndermata, Mollusca (radula, mantle, visceral mass), Annelida",
          "Ecdysozoans (Nematoda, Arthropoda: chelicerates, myriapods, pancrustaceans) & Echinodermata water vascular system",
        ],
      },
      {
        number: 34,
        title: "The Origin and Evolution of Vertebrates",
        unitNumber: 5,
        usaboCategory: "Biosystematics & Diversity",
        keyConcepts: [
          "Four derived chordate characters (notochord, dorsal hollow nerve cord, pharyngeal slits, post-anal tail)",
          "Cephalochordates, Urochordates, Cyclostomes, Gnathostomes, Chondrichthyans, and Osteichthyans",
          "Tetrapod transition, amniotic egg extraembryonic membranes (amnion, chorion, yolk sac, allantois), and mammalian lineages",
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Plant Form and Function",
    subtitle: "Chapters 35–39 • Plant Anatomy, Transport, Nutrition, Reproduction & Hormones",
    color: "from-emerald-500 to-green-600",
    chapters: [
      {
        number: 35,
        title: "Vascular Plant Structure, Growth, and Development",
        unitNumber: 6,
        usaboCategory: "Plant Anatomy & Physiology",
        keyConcepts: [
          "Parenchyma, collenchyma, sclerenchyma (sclereids/fibers), tracheids/vessel elements, and sieve-tube elements/companion cells",
          "Monocot vs. eudicot root, stem, and leaf cross-section anatomy",
          "Apical primary growth vs. secondary growth (vascular cambium & cork cambium/periderm) and ABC floral organ identity model",
        ],
      },
      {
        number: 36,
        title: "Resource Acquisition and Transport in Vascular Plants",
        unitNumber: 6,
        usaboCategory: "Plant Anatomy & Physiology",
        keyConcepts: [
          "Water potential calculations (Ψ = ΨS + ΨP; ΨS = -iCRT) and plasmolysis/turgor",
          "Apoplastic, symplastic, and transmembrane routes + Casparian strip endodermal barrier",
          "Cohesion-tension xylem transpiration, K+/ABA stomatal guard cell mechanics, and pressure-flow phloem translocation",
        ],
      },
      {
        number: 37,
        title: "Soil and Plant Nutrition",
        unitNumber: 6,
        usaboCategory: "Plant Anatomy & Physiology",
        keyConcepts: [
          "Cation exchange in soil horizons and proton-pump nutrient mobilization",
          "Plant macronutrients vs. micronutrients and mobile vs. immobile deficiency symptoms",
          "Rhizobium root nodule nitrogenase symbiosis (leghemoglobin) and epiphytic/parasitic/carnivorous plants",
        ],
      },
      {
        number: 38,
        title: "Angiosperm Reproduction and Biotechnology",
        unitNumber: 6,
        usaboCategory: "Plant Anatomy & Physiology",
        keyConcepts: [
          "Microsporogenesis (pollen tube + 2 sperm) and megasporogenesis (7-celled, 8-nucleate embryo sac)",
          "Double fertilization, seed dormancy, and monocot vs. eudicot germination",
          "Sporophytic vs. gametophytic self-incompatibility and vegetative propagation",
        ],
      },
      {
        number: 39,
        title: "Plant Responses to Internal and External Signals",
        unitNumber: 6,
        usaboCategory: "Plant Anatomy & Physiology",
        keyConcepts: [
          "Major plant hormones: auxin (polar transport & acid growth), cytokinins, gibberellins, brassinosteroids, ABA, ethylene, strigolactones",
          "Blue-light phototropins/cryptochromes and phytochrome Pr ↔ Pfr red/far-red reversible photoperiodism",
          "Short-day vs. long-day night-break experiments, statolith gravitropism, and hypersensitive/SAR pathogen defense",
        ],
      },
    ],
  },
  {
    number: 7,
    title: "Animal Form and Function",
    subtitle: "Chapters 40–51 • Homeostasis, Nutrition, Circulation, Immunity, Endocrine, Neuro & Behavior",
    color: "from-rose-500 to-orange-600",
    chapters: [
      {
        number: 40,
        title: "Basic Principles of Animal Form and Function",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Epithelial, connective, muscle, and nervous tissue histology",
          "Endothermy vs. ectothermy, countercurrent heat exchange, and thermoregulation",
          "Basal vs. standard metabolic rate scaling with body mass (allometry)",
        ],
      },
      {
        number: 41,
        title: "Animal Nutrition",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Enzymatic compartmentalization (salivary amylase, pepsin/parietal HCl, pancreatic proteases, brush-border enteropeptidase, bile salts)",
          "Hormonal GI regulation: gastrin, secretin, CCK, insulin, glucagon, and leptin/ghrelin",
          "Foregut vs. hindgut fermenters and chylomicron lacteal lipid absorption",
        ],
      },
      {
        number: 42,
        title: "Circulation and Gas Exchange",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Single vs. double vertebrate circulation, cardiac cycle (SA/AV node ECG), and Starling capillary filtration forces",
          "Countercurrent fish gill exchange, avian crosscurrent/unidirectional parabronchi, and mammalian tidal ventilation",
          "Hemoglobin O2 dissociation curves, Cooperativity, Bohr shift (pH/CO2/2,3-BPG), fetal Hb, and myoglobin",
        ],
      },
      {
        number: 43,
        title: "The Immune System",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Innate immunity: TLRs, neutrophils/macrophages, NK cells, interferons, and complement cascade",
          "V(D)J somatic recombination, clonal selection, and central tolerance",
          "MHC Class I (CD8+ cytotoxic T cells) vs. MHC Class II (CD4+ helper T cells) and antibody isotypes (IgM, IgG, IgA, IgE, IgD)",
        ],
      },
      {
        number: 44,
        title: "Osmoregulation and Excretion",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Marine vs. freshwater teleost osmoregulation and nitrogenous wastes (ammonia, urea, uric acid)",
          "Protonephridia, metanephridia, Malpighian tubules, and mammalian juxtamedullary nephrons",
          "Countercurrent multiplier in Loop of Henle, vasa recta, ADH/aquaporin-2, and RAAS (renin-angiotensin-aldosterone) vs. ANP",
        ],
      },
      {
        number: 45,
        title: "Hormones and the Endocrine System",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Water-soluble peptide/amine vs. lipid-soluble steroid/thyroid hormone signaling",
          "Hypothalamic-anterior pituitary portal tropic axes vs. posterior pituitary (ADH, oxytocin)",
          "Thyroid feedback (Graves disease/goiter), PTH vs. calcitonin Ca2+ homeostasis, and adrenal cortex vs. medulla stress response",
        ],
      },
      {
        number: 46,
        title: "Animal Reproduction",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Spermatogenesis (Sertoli & Leydig cells) vs. oogenesis meiotic arrests",
          "GnRH, FSH, LH, estradiol, and progesterone dynamics across ovarian & uterine menstrual phases",
          "hCG corpus luteum rescue, parturition positive feedback, and contraception mechanisms",
        ],
      },
      {
        number: 47,
        title: "Animal Development",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Acrosomal & cortical reactions (fast electrical vs. slow Ca2+ block to polyspermy)",
          "Holoblastic vs. meroblastic cleavage and frog/chick/mammalian gastrulation (gray crescent, Spemann organizer, primitive streak)",
          "Neurulation, neural crest derivatives, somites, and limb bud AER/ZPA (Sonic hedgehog) patterning",
        ],
      },
      {
        number: 48,
        title: "Neurons, Synapses, and Signaling",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Resting potential, Nernst/Goldman equilibrium potentials, and voltage-gated Na+/K+ channel kinetics",
          "Refractory periods, axon diameter, and saltatory conduction across nodes of Ranvier",
          "Voltage-gated Ca2+ synaptic exocytosis, temporal/spatial summation of EPSPs & IPSPs, and major neurotransmitters",
        ],
      },
      {
        number: 49,
        title: "Nervous Systems",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Sympathetic vs. parasympathetic autonomic divisions (pre/postganglionic neurotransmitters & receptors)",
          "Vertebrate brain regions (cerebrum, cerebellum, diencephalon, brainstem) and spinal reflex arcs",
          "Long-term potentiation (NMDA & AMPA glutamate receptors) in memory formation",
        ],
      },
      {
        number: 50,
        title: "Sensory and Motor Mechanisms",
        unitNumber: 7,
        usaboCategory: "Animal Anatomy & Physiology",
        keyConcepts: [
          "Cochlear basilar membrane tonotopy, vestibular hair cells, and vertebrate rod phototransduction (rhodopsin → transducin → PDE → cGMP drop → hyperpolarization)",
          "Sliding-filament sarcomere bands (A, I, H, Z, M) and troponin-tropomyosin Ca2+ excitation-contraction coupling",
          "Slow oxidative vs. fast glycolytic muscle fibers and tetanus summation",
        ],
      },
      {
        number: 51,
        title: "Animal Behavior",
        unitNumber: 7,
        usaboCategory: "Ethology",
        keyConcepts: [
          "Tinbergen's four questions (proximate mechanism/ontogeny vs. ultimate adaptation/phylogeny)",
          "Fixed action patterns, imprinting, kinesis vs. taxis, and associative/spatial cognitive learning",
          "Optimal foraging theory, mating systems, game theory, and Hamilton's rule (rB > C) inclusive fitness",
        ],
      },
    ],
  },
  {
    number: 8,
    title: "Ecology",
    subtitle: "Chapters 52–56 • Biomes, Population Dynamics, Communities, Ecosystems & Conservation",
    color: "from-amber-500 to-yellow-600",
    chapters: [
      {
        number: 52,
        title: "An Introduction to Ecology and the Biosphere",
        unitNumber: 8,
        usaboCategory: "Ecology",
        keyConcepts: [
          "Hadley cells, Coriolis effect, rain shadows, and lake seasonal turnover",
          "Terrestrial climographs and aquatic zonation (photic/aphotic, benthic, thermocline)",
          "Biotic and abiotic factors limiting species distributions",
        ],
      },
      {
        number: 53,
        title: "Population Ecology",
        unitNumber: 8,
        usaboCategory: "Ecology",
        keyConcepts: [
          "Mark-recapture Lincoln-Petersen estimation, dispersion patterns, and Type I/II/III survivorship curves",
          "Exponential (dN/dt = rN) vs. logistic growth (dN/dt = rN(K - N)/K) calculations",
          "Semelparity vs. iteroparity, r/K selection, density-dependent regulation, and metapopulations",
        ],
      },
      {
        number: 54,
        title: "Community Ecology",
        unitNumber: 8,
        usaboCategory: "Ecology",
        keyConcepts: [
          "Competitive exclusion, fundamental vs. realized niche, resource partitioning, and character displacement",
          "Shannon diversity index (H), keystone species vs. ecosystem engineers, and trophic cascades",
          "Primary vs. secondary succession and MacArthur-Wilson island biogeography equilibrium",
        ],
      },
      {
        number: 55,
        title: "Ecosystems and Restoration Ecology",
        unitNumber: 8,
        usaboCategory: "Ecology",
        keyConcepts: [
          "GPP, NPP, NEP (NPP = GPP - Ra), and limiting nutrients in marine vs. freshwater systems",
          "Production efficiency vs. trophic efficiency (~10% rule) and inverted aquatic biomass pyramids",
          "Carbon, nitrogen (nitrification, denitrification, ammonification), phosphorus, and water biogeochemical cycles",
        ],
      },
      {
        number: 56,
        title: "Conservation Biology and Global Ecology",
        unitNumber: 8,
        usaboCategory: "Ecology",
        keyConcepts: [
          "Minimum viable population (MVP), effective population size (Ne = 4NfNm / (Nf + Nm)), and extinction vortex",
          "Habitat fragmentation, movement corridors, and biodiversity hotspots",
          "Biological magnification, cultural eutrophication, ocean acidification, and climate range shifts",
        ],
      },
    ],
  },
];

export const ALL_CHAPTERS: CampbellChapter[] = CAMPBELL_UNITS.flatMap(
  (unit) => unit.chapters
);

export function getChapterByNumber(chapterNumber: number): CampbellChapter | undefined {
  return ALL_CHAPTERS.find((ch) => ch.number === chapterNumber);
}
