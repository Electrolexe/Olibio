import {
  ALL_CHAPTERS,
  CAMPBELL_UNITS,
  USABO_WEIGHTS,
  getChapterByNumber,
} from "@/data/campbell-syllabus";
import {
  BatchSlotSpec,
  CampbellChapter,
  ChapterMasterySummary,
  ConfidenceLevel,
  DifficultyTier,
  ErrorMemoryItem,
  LocalAppState,
  QuizQuestion,
  USABOCategory,
} from "@/types/quiz";

export const DEFAULT_MASTERY_SCORE = 25;

export function scoreToTier(score: number): DifficultyTier {
  if (score >= 80) return 4;
  if (score >= 60) return 3;
  if (score >= 35) return 2;
  return 1;
}

export function getTierMeta(tier: DifficultyTier): {
  name: string;
  shortName: string;
  description: string;
  badgeClass: string;
} {
  switch (tier) {
    case 1:
      return {
        name: "Tier 1 • Campbell Foundation",
        shortName: "Foundation",
        description: "Core mechanism & conceptual reading check (A–E)",
        badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
      };
    case 2:
      return {
        name: "Tier 2 • USABO Open Standard",
        shortName: "Open Std",
        description: "Multi-concept synthesis & physiological scenarios (A–E)",
        badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
      };
    case 3:
      return {
        name: "Tier 3 • USABO Open Challenging",
        shortName: "Open Hard",
        description: "Experimental data tables, genetics & quantitative bio (A–E)",
        badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      };
    case 4:
      return {
        name: "Tier 4 • USABO Semifinal (SATA)",
        shortName: "Semifinal SATA",
        description: "Multi-select 'Select All That Apply' olympiad vignette",
        badgeClass: "bg-rose-500/15 text-rose-300 border-rose-500/30",
      };
  }
}

export function getChapterMastery(
  state: LocalAppState,
  chapterNumber: number
): ChapterMasterySummary {
  const existing = state.chapterMastery[chapterNumber];
  if (existing) return existing;
  return {
    chapterNumber,
    score: DEFAULT_MASTERY_SCORE,
    tier: scoreToTier(DEFAULT_MASTERY_SCORE),
    attempts: 0,
    correctCount: 0,
  };
}

export function getUnitMasteryScore(
  state: LocalAppState,
  unitNumber: number
): number {
  const unit = CAMPBELL_UNITS.find((u) => u.number === unitNumber);
  if (!unit || unit.chapters.length === 0) return DEFAULT_MASTERY_SCORE;
  const total = unit.chapters.reduce(
    (sum, ch) => sum + getChapterMastery(state, ch.number).score,
    0
  );
  return Math.round(total / unit.chapters.length);
}

/**
 * Computes overall USABO Readiness (0-100) weighted by official USABO topic distribution.
 */
export function computeWeightedUSABOReadiness(state: LocalAppState): {
  overall: number;
  byCategory: Record<USABOCategory, { score: number; weight: number; practicedChapters: number; totalChapters: number }>;
} {
  const categories = Object.keys(USABO_WEIGHTS) as USABOCategory[];
  const byCategory = {} as Record<
    USABOCategory,
    { score: number; weight: number; practicedChapters: number; totalChapters: number }
  >;

  let weightedSum = 0;
  for (const category of categories) {
    const chapters = ALL_CHAPTERS.filter((ch) => ch.usaboCategory === category);
    const totalScore = chapters.reduce(
      (sum, ch) => sum + getChapterMastery(state, ch.number).score,
      0
    );
    const avgScore =
      chapters.length > 0 ? Math.round(totalScore / chapters.length) : DEFAULT_MASTERY_SCORE;
    const practicedChapters = chapters.filter(
      (ch) => (state.chapterMastery[ch.number]?.attempts ?? 0) > 0
    ).length;
    const weight = USABO_WEIGHTS[category].weight;

    byCategory[category] = {
      score: avgScore,
      weight,
      practicedChapters,
      totalChapters: chapters.length,
    };
    weightedSum += avgScore * weight;
  }

  return {
    overall: Math.round(weightedSum),
    byCategory,
  };
}

/**
 * Evaluates whether the user's selected option indices are strictly correct.
 */
export function evaluateAnswer(
  question: QuizQuestion,
  selectedIndices: number[]
): boolean {
  const correctIndices = question.options
    .map((opt, idx) => (opt.isCorrect ? idx : -1))
    .filter((idx) => idx !== -1)
    .sort((a, b) => a - b);

  const sortedSelected = [...selectedIndices].sort((a, b) => a - b);
  if (correctIndices.length !== sortedSelected.length) return false;
  return correctIndices.every((val, idx) => val === sortedSelected[idx]);
}

/**
 * Updates chapter & subtopic mastery + Error Memory after answering a question.
 */
export function applyAttemptToState(
  prevState: LocalAppState,
  question: QuizQuestion,
  selectedIndices: number[],
  confidence: ConfidenceLevel,
  timeSpentSec: number
): { nextState: LocalAppState; delta: number; isCorrect: boolean } {
  const isCorrect = evaluateAnswer(question, selectedIndices);
  const now = new Date().toISOString();

  const conceptKey = `${question.chapterNumber}::${question.subtopic}`;
  const prevConcept = prevState.conceptMastery[conceptKey] ?? {
    chapterNumber: question.chapterNumber,
    subtopic: question.subtopic,
    score: getChapterMastery(prevState, question.chapterNumber).score,
    attempts: 0,
    correctCount: 0,
    lastPracticedAt: now,
  };

  // Base delta scaled by question tier vs current mastery
  const baseStep = 14;
  const tierMultiplier =
    question.tier === 4 ? 1.35 : question.tier === 3 ? 1.2 : question.tier === 2 ? 1.05 : 0.9;

  let rawDelta = 0;
  if (isCorrect && confidence === "confident") {
    rawDelta = Math.round(baseStep * tierMultiplier);
  } else if (isCorrect && confidence === "guessed") {
    // Discount lucky guesses so user isn't prematurely promoted to Semifinal SATA
    rawDelta = Math.max(3, Math.round(baseStep * 0.35 * tierMultiplier));
  } else if (!isCorrect && confidence === "guessed") {
    rawDelta = -Math.round(baseStep * 0.6);
  } else {
    // Confident mistake = high-priority misconception penalty
    rawDelta = -Math.round(baseStep * 1.0);
  }

  const nextConceptScore = Math.max(0, Math.min(100, prevConcept.score + rawDelta));
  const nextConcept = {
    ...prevConcept,
    score: nextConceptScore,
    attempts: prevConcept.attempts + 1,
    correctCount: prevConcept.correctCount + (isCorrect ? 1 : 0),
    lastPracticedAt: now,
  };

  const nextConceptMap = {
    ...prevState.conceptMastery,
    [conceptKey]: nextConcept,
  };

  // Recompute chapter mastery by blending all subtopics in the chapter
  const chapter = getChapterByNumber(question.chapterNumber);
  const prevChapter = getChapterMastery(prevState, question.chapterNumber);
  let nextChapterScore: number;

  if (chapter && chapter.keyConcepts.length > 0) {
    const subScores = chapter.keyConcepts.map((kc) => {
      const k = `${chapter.number}::${kc}`;
      return nextConceptMap[k]?.score ?? prevChapter.score;
    });
    // Include custom subtopics generated by Gemini if not strictly identical string
    if (!chapter.keyConcepts.includes(question.subtopic)) {
      subScores.push(nextConceptScore);
    }
    const meanSubScore = subScores.reduce((a, b) => a + b, 0) / subScores.length;
    // Blend 65% subtopic mean + 35% direct momentum so a round visibly moves the needle
    const directChapterScore = Math.max(
      0,
      Math.min(100, prevChapter.score + Math.round(rawDelta * 0.65))
    );
    nextChapterScore = Math.round(0.65 * meanSubScore + 0.35 * directChapterScore);
  } else {
    nextChapterScore = Math.max(0, Math.min(100, prevChapter.score + rawDelta));
  }

  const actualChapterDelta = nextChapterScore - prevChapter.score;

  const nextChapterSummary: ChapterMasterySummary = {
    chapterNumber: question.chapterNumber,
    score: nextChapterScore,
    tier: scoreToTier(nextChapterScore),
    attempts: prevChapter.attempts + 1,
    correctCount: prevChapter.correctCount + (isCorrect ? 1 : 0),
    lastPracticedAt: now,
  };

  // Update Error Memory & Mistake Deck
  let nextErrorMemory = [...prevState.errorMemory];
  let nextMistakeIds = [...prevState.mistakeIds];

  if (isCorrect && confidence === "confident") {
    // Confident mastery clears prior error memory on the same subtopic and removes from mistake deck
    nextErrorMemory = nextErrorMemory.filter(
      (err) =>
        !(
          err.chapterNumber === question.chapterNumber &&
          err.subtopic === question.subtopic
        )
    );
    nextMistakeIds = nextMistakeIds.filter((id) => id !== question.id);
  } else if (!isCorrect) {
    const chosenWrongLabels = selectedIndices
      .map((i) => question.options[i])
      .filter((opt) => opt && !opt.isCorrect)
      .map((opt) => `${opt.label}: ${opt.text.slice(0, 90)}`);

    const misconceptionNote =
      chosenWrongLabels.length > 0
        ? `Fell for trap (${chosenWrongLabels.join("; ")}). Core principle: ${question.coreTakeaway}`
        : `Missed ${question.subtopic}. Core principle: ${question.coreTakeaway}`;

    const newError: ErrorMemoryItem = {
      id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      chapterNumber: question.chapterNumber,
      subtopic: question.subtopic,
      misconceptionNote,
      wasConfidentMistake: confidence === "confident",
      questionId: question.id,
      timestamp: now,
    };

    // Replace older error for same subtopic and cap memory at 40 most recent items
    nextErrorMemory = [
      newError,
      ...nextErrorMemory.filter(
        (e) =>
          !(
            e.chapterNumber === question.chapterNumber &&
            e.subtopic === question.subtopic
          )
      ),
    ].slice(0, 40);

    if (!nextMistakeIds.includes(question.id)) {
      nextMistakeIds = [question.id, ...nextMistakeIds];
    }
  }

  // Ensure question is saved in bank unless flagged
  const inBank = prevState.questionBank.some((q) => q.id === question.id);
  const isFlagged = prevState.flaggedIds.includes(question.id);
  const nextBank =
    !inBank && !isFlagged
      ? [question, ...prevState.questionBank]
      : prevState.questionBank;

  const nextState: LocalAppState = {
    ...prevState,
    chapterMastery: {
      ...prevState.chapterMastery,
      [question.chapterNumber]: nextChapterSummary,
    },
    conceptMastery: nextConceptMap,
    errorMemory: nextErrorMemory,
    mistakeIds: nextMistakeIds,
    questionBank: nextBank,
    attemptHistory: [
      {
        questionId: question.id,
        selectedIndices,
        isCorrect,
        confidence,
        timeSpentSec,
        timestamp: now,
      },
      ...prevState.attemptHistory,
    ].slice(0, 300),
  };

  return {
    nextState,
    delta: actualChapterDelta !== 0 ? actualChapterDelta : rawDelta,
    isCorrect,
  };
}

/**
 * Selects chapters & target difficulty tiers for an upcoming adaptive batch round.
 */
export function planAdaptiveBatchSlots(
  state: LocalAppState,
  options: {
    mode: "chapters" | "usabo-mix";
    selectedChapters?: number[];
    questionCount: number;
    overrideTier?: DifficultyTier | "adaptive";
  }
): BatchSlotSpec[] {
  const { mode, selectedChapters = [], questionCount, overrideTier = "adaptive" } = options;

  let candidatePool: CampbellChapter[] = [];

  if (mode === "chapters" && selectedChapters.length > 0) {
    candidatePool = ALL_CHAPTERS.filter((ch) => selectedChapters.includes(ch.number));
  } else {
    candidatePool = ALL_CHAPTERS;
  }

  if (candidatePool.length === 0) {
    candidatePool = ALL_CHAPTERS;
  }

  const chosenChapters: CampbellChapter[] = [];

  if (mode === "usabo-mix") {
    // Allocate slots proportionally to official USABO weights
    const categories = Object.keys(USABO_WEIGHTS) as USABOCategory[];
    const exactQuotas = categories.map((cat) => ({
      cat,
      exact: USABO_WEIGHTS[cat].weight * questionCount,
      floor: Math.floor(USABO_WEIGHTS[cat].weight * questionCount),
    }));

    let assigned = exactQuotas.reduce((acc, q) => acc + q.floor, 0);
    const remainders = [...exactQuotas].sort(
      (a, b) => b.exact - b.floor - (a.exact - a.floor)
    );

    for (const item of remainders) {
      if (assigned >= questionCount) break;
      item.floor += 1;
      assigned += 1;
    }

    for (const { cat, floor } of exactQuotas) {
      const catChapters = ALL_CHAPTERS.filter((c) => c.usaboCategory === cat);
      for (let i = 0; i < floor; i++) {
        chosenChapters.push(pickWeakestBiasedChapter(state, catChapters, chosenChapters));
      }
    }
  } else {
    for (let i = 0; i < questionCount; i++) {
      chosenChapters.push(pickWeakestBiasedChapter(state, candidatePool, chosenChapters));
    }
  }

  // Build slot specs with subtopics, error memory, and adaptive tiers
  const usedSubtopics = new Set<string>();

  return chosenChapters.slice(0, questionCount).map((chapter, index) => {
    const chMastery = getChapterMastery(state, chapter.number);

    // Prioritize subtopics present in Error Memory first!
    const chapterErrors = state.errorMemory.filter(
      (e) => e.chapterNumber === chapter.number
    );
    const prioritizedError = chapterErrors.find(
      (e) => !usedSubtopics.has(`${chapter.number}::${e.subtopic}`)
    );

    let subtopic: string;
    let priorMisconception: string | undefined;

    if (prioritizedError) {
      subtopic = prioritizedError.subtopic;
      priorMisconception = prioritizedError.misconceptionNote;
    } else {
      // Pick lowest-mastery or least-practiced key concept in this chapter
      const sortedConcepts = [...chapter.keyConcepts].sort((a, b) => {
        const usedA = usedSubtopics.has(`${chapter.number}::${a}`) ? 1 : 0;
        const usedB = usedSubtopics.has(`${chapter.number}::${b}`) ? 1 : 0;
        if (usedA !== usedB) return usedA - usedB;
        const scoreA =
          state.conceptMastery[`${chapter.number}::${a}`]?.score ?? chMastery.score;
        const scoreB =
          state.conceptMastery[`${chapter.number}::${b}`]?.score ?? chMastery.score;
        return scoreA - scoreB;
      });
      subtopic = sortedConcepts[index % sortedConcepts.length] ?? chapter.title;
    }

    usedSubtopics.add(`${chapter.number}::${subtopic}`);

    let targetTier: DifficultyTier;
    if (overrideTier !== "adaptive") {
      targetTier = overrideTier;
    } else {
      const conceptScore =
        state.conceptMastery[`${chapter.number}::${subtopic}`]?.score ?? chMastery.score;
      const baseTier = scoreToTier(conceptScore);
      // Mix in one stretch problem (+1 tier) near the end of a round to test readiness
      if (index === questionCount - 1 && baseTier < 4 && !priorMisconception) {
        targetTier = (baseTier + 1) as DifficultyTier;
      } else {
        targetTier = baseTier;
      }
    }

    return {
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
      subtopic,
      usaboCategory: chapter.usaboCategory,
      targetTier,
      format: targetTier === 4 ? "sata" : "mcq",
      priorMisconception,
    };
  });
}

function pickWeakestBiasedChapter(
  state: LocalAppState,
  pool: CampbellChapter[],
  alreadyPicked: CampbellChapter[]
): CampbellChapter {
  const weights = pool.map((ch) => {
    const mastery = getChapterMastery(state, ch.number);
    const hasError = state.errorMemory.some((e) => e.chapterNumber === ch.number);
    const pickedCount = alreadyPicked.filter((p) => p.number === ch.number).length;

    // Lower mastery & active misconceptions increase selection weight; repeats within same batch reduce it
    let weight = 115 - mastery.score;
    if (hasError) weight += 45;
    if (mastery.attempts === 0) weight += 15;
    weight = weight / Math.pow(2.2, pickedCount);
    return Math.max(5, weight);
  });

  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    r -= weights[i];
    if (r <= 0) return pool[i];
  }
  return pool[pool.length - 1];
}
