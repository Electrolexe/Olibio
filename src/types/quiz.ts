export type DifficultyTier = 1 | 2 | 3 | 4;

export type QuestionFormat = "mcq" | "sata";

export type ConfidenceLevel = "confident" | "guessed";

export type QuizMode = "tutor" | "exam";

export type USABOCategory =
  | "Animal Anatomy & Physiology"
  | "Cell Biology & Biochemistry"
  | "Genetics & Evolution"
  | "Plant Anatomy & Physiology"
  | "Ecology"
  | "Ethology"
  | "Biosystematics & Diversity";

export interface CampbellChapter {
  number: number;
  title: string;
  unitNumber: number;
  usaboCategory: USABOCategory;
  keyConcepts: string[];
}

export interface CampbellUnit {
  number: number;
  title: string;
  subtitle: string;
  color: string;
  chapters: CampbellChapter[];
}

export interface OptionBreakdown {
  label: string; // "A", "B", "C", "D", "E"
  text: string;
  isCorrect: boolean;
  rationale: string; // Why this option is right or what trap it represents
}

export interface QuizQuestion {
  id: string;
  chapterNumber: number;
  chapterTitle: string;
  unitNumber: number;
  subtopic: string;
  usaboCategory: USABOCategory;
  tier: DifficultyTier;
  format: QuestionFormat;
  stem: string; // Supports Markdown tables + KaTeX math ($...$ / $$...$$)
  options: OptionBreakdown[];
  coreTakeaway: string; // Concise high-yield Campbell synthesis summary
  createdAt: string;
  source: "gemini" | "seed" | "imported";
}

export interface ConceptMastery {
  chapterNumber: number;
  subtopic: string;
  score: number; // 0 - 100
  attempts: number;
  correctCount: number;
  lastPracticedAt: string;
}

export interface ChapterMasterySummary {
  chapterNumber: number;
  score: number; // 0 - 100
  tier: DifficultyTier;
  attempts: number;
  correctCount: number;
  lastPracticedAt?: string;
}

export interface ErrorMemoryItem {
  id: string;
  chapterNumber: number;
  subtopic: string;
  misconceptionNote: string;
  wasConfidentMistake: boolean;
  questionId: string;
  timestamp: string;
}

export interface QuestionAttempt {
  questionId: string;
  selectedIndices: number[];
  isCorrect: boolean;
  confidence: ConfidenceLevel;
  timeSpentSec: number;
  timestamp: string;
}

export interface TutorMessage {
  role: "user" | "assistant";
  content: string;
}

export interface LocalAppState {
  version: number;
  chapterMastery: Record<number, ChapterMasterySummary>;
  conceptMastery: Record<string, ConceptMastery>; // key: `${chapterNumber}::${subtopic}`
  errorMemory: ErrorMemoryItem[];
  questionBank: QuizQuestion[];
  mistakeIds: string[];
  bookmarkedIds: string[];
  flaggedIds: string[];
  attemptHistory: QuestionAttempt[];
}

export interface ExportPack {
  packName: string;
  exportedAt: string;
  version: number;
  questions: QuizQuestion[];
}

export interface BatchSlotSpec {
  chapterNumber: number;
  chapterTitle: string;
  subtopic: string;
  usaboCategory: USABOCategory;
  targetTier: DifficultyTier;
  format: QuestionFormat;
  priorMisconception?: string;
}
