import { SEED_QUESTIONS } from "@/data/seed-questions";
import { ExportPack, LocalAppState, QuizQuestion } from "@/types/quiz";

const STORAGE_KEY = "usabo_campbell_adaptive_v1";
const API_KEY_STORAGE = "usabo_gemini_api_key_local";

export function createInitialState(): LocalAppState {
  return {
    version: 1,
    chapterMastery: {},
    conceptMastery: {},
    errorMemory: [],
    questionBank: [...SEED_QUESTIONS],
    mistakeIds: [],
    bookmarkedIds: [],
    flaggedIds: [],
    attemptHistory: [],
  };
}

export function loadAppState(): LocalAppState {
  if (typeof window === "undefined") return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createInitialState();
      saveAppState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<LocalAppState>;
    const existingBank = Array.isArray(parsed.questionBank) ? parsed.questionBank : [];
    const flagged = Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [];

    // Ensure seed questions exist unless user flagged/deleted them
    const existingIds = new Set(existingBank.map((q) => q.id));
    const missingSeeds = SEED_QUESTIONS.filter(
      (sq) => !existingIds.has(sq.id) && !flagged.includes(sq.id)
    );

    return {
      version: 1,
      chapterMastery: parsed.chapterMastery ?? {},
      conceptMastery: parsed.conceptMastery ?? {},
      errorMemory: parsed.errorMemory ?? [],
      questionBank: [...existingBank, ...missingSeeds],
      mistakeIds: parsed.mistakeIds ?? [],
      bookmarkedIds: parsed.bookmarkedIds ?? [],
      flaggedIds: flagged,
      attemptHistory: parsed.attemptHistory ?? [],
    };
  } catch {
    return createInitialState();
  }
}

export function saveAppState(state: LocalAppState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Failed to persist USABO state to localStorage:", err);
  }
}

export function loadLocalGeminiKey(): string {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(API_KEY_STORAGE) ?? "";
}

export function saveLocalGeminiKey(key: string): void {
  if (typeof window === "undefined") return;
  const trimmed = key.trim();
  if (!trimmed) {
    window.localStorage.removeItem(API_KEY_STORAGE);
  } else {
    window.localStorage.setItem(API_KEY_STORAGE, trimmed);
  }
}

export function exportQuestionPack(
  questions: QuizQuestion[],
  packName = "USABO-Campbell-Pack"
): void {
  const payload: ExportPack = {
    packName,
    exportedAt: new Date().toISOString(),
    version: 1,
    questions,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  const safeName = packName.toLowerCase().replace(/[^a-z0-9-_]+/g, "-");
  a.download = `${safeName}-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedPack(jsonText: string): QuizQuestion[] {
  const parsed = JSON.parse(jsonText);
  const rawQuestions: unknown[] = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.questions)
      ? parsed.questions
      : [];

  const valid: QuizQuestion[] = [];
  for (const item of rawQuestions) {
    if (!item || typeof item !== "object") continue;
    const q = item as Partial<QuizQuestion>;
    if (
      typeof q.stem === "string" &&
      typeof q.chapterNumber === "number" &&
      Array.isArray(q.options) &&
      q.options.length >= 4
    ) {
      valid.push({
        id:
          q.id ??
          `imp-${q.chapterNumber}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        chapterNumber: q.chapterNumber,
        chapterTitle: q.chapterTitle ?? `Chapter ${q.chapterNumber}`,
        unitNumber: q.unitNumber ?? 1,
        subtopic: q.subtopic ?? "General Chapter Concept",
        usaboCategory: q.usaboCategory ?? "Cell Biology & Biochemistry",
        tier: q.tier ?? 2,
        format: q.format ?? "mcq",
        stem: q.stem,
        options: q.options,
        coreTakeaway: q.coreTakeaway ?? "",
        createdAt: q.createdAt ?? new Date().toISOString(),
        source: "imported",
      });
    }
  }
  return valid;
}
