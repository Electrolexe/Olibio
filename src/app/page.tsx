"use client";

import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Database,
  Dna,
  KeyRound,
  RotateCcw,
} from "lucide-react";
import { ApiKeyModal } from "@/components/ApiKeyModal";
import { Dashboard } from "@/components/Dashboard";
import { QuestionBankView } from "@/components/QuestionBankView";
import { QuizRunner } from "@/components/QuizRunner";
import { QuizSetupModal, QuizSource } from "@/components/QuizSetupModal";
import {
  applyAttemptToState,
  planAdaptiveBatchSlots,
} from "@/lib/adaptive-engine";
import {
  generateAdaptiveQuizBatch,
  resolveEffectiveGeminiKey,
} from "@/lib/gemini-client";
import {
  createInitialState,
  loadAppState,
  loadLocalGeminiKey,
  saveAppState,
  saveLocalGeminiKey,
} from "@/lib/storage";
import {
  ConfidenceLevel,
  DifficultyTier,
  LocalAppState,
  QuizMode,
  QuizQuestion,
} from "@/types/quiz";

type ActiveTab = "dashboard" | "bank" | "quiz";

interface PendingLaunchTarget {
  mode: "chapters" | "usabo-mix";
  chapterNumbers: number[];
  title: string;
}

export default function HomePage() {
  const [state, setState] = useState<LocalAppState>(createInitialState);
  const [hydrated, setHydrated] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");

  // API key state
  const [localApiKey, setLocalApiKey] = useState("");
  const [hasServerEnvKey, setHasServerEnvKey] = useState(false);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  // Quiz setup & active round state
  const [pendingTarget, setPendingTarget] =
    useState<PendingLaunchTarget | null>(null);
  const [lastRoundConfig, setLastRoundConfig] = useState<{
    target: PendingLaunchTarget;
    questionCount: number;
    quizMode: QuizMode;
    source: QuizSource;
    overrideTier: DifficultyTier | "adaptive";
  } | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [activeQuizMode, setActiveQuizMode] = useState<QuizMode>("tutor");
  const [activeRoundTitle, setActiveRoundTitle] = useState("");
  const [quizSessionKey, setQuizSessionKey] = useState(0);

  useEffect(() => {
    const loaded = loadAppState();
    setState(loaded);
    setLocalApiKey(loadLocalGeminiKey());
    setHydrated(true);

    if (resolveEffectiveGeminiKey("")) {
      setHasServerEnvKey(true);
    }
  }, []);

  function updateAndSaveState(updater: (prev: LocalAppState) => LocalAppState) {
    setState((prev) => {
      const next = updater(prev);
      saveAppState(next);
      return next;
    });
  }

  const hasApiKeyConfigured = Boolean(localApiKey.trim() || hasServerEnvKey);

  function getMatchingBankQuestions(target: PendingLaunchTarget): QuizQuestion[] {
    const unflagged = state.questionBank.filter(
      (q) => !state.flaggedIds.includes(q.id)
    );
    if (target.mode === "usabo-mix") return unflagged;
    return unflagged.filter((q) =>
      target.chapterNumbers.includes(q.chapterNumber)
    );
  }

  async function executeQuizLaunch(
    target: PendingLaunchTarget,
    config: {
      questionCount: number;
      quizMode: QuizMode;
      source: QuizSource;
      overrideTier: DifficultyTier | "adaptive";
    }
  ) {
    setGenerationError(null);
    setLastRoundConfig({ target, ...config });

    if (config.source === "bank") {
      const pool = getMatchingBankQuestions(target);
      const fallbackPool =
        pool.length > 0
          ? pool
          : state.questionBank.filter((q) => !state.flaggedIds.includes(q.id));

      const shuffled = [...fallbackPool].sort(() => Math.random() - 0.5);
      const chosen = shuffled.slice(
        0,
        Math.min(config.questionCount, shuffled.length)
      );

      if (chosen.length === 0) {
        setGenerationError("No saved questions available in your local bank.");
        return;
      }

      setActiveQuestions(chosen);
      setActiveQuizMode(config.quizMode);
      setActiveRoundTitle(`${target.title} (Saved Bank)`);
      setQuizSessionKey((k) => k + 1);
      setPendingTarget(null);
      setActiveTab("quiz");
      return;
    }

    // Gemini Adaptive Batch Generation
    setIsGenerating(true);
    try {
      const slots = planAdaptiveBatchSlots(state, {
        mode: target.mode,
        selectedChapters: target.chapterNumbers,
        questionCount: config.questionCount,
        overrideTier: config.overrideTier,
      });

      const avoidStems = state.questionBank
        .filter((q) =>
          target.mode === "usabo-mix"
            ? true
            : target.chapterNumbers.includes(q.chapterNumber)
        )
        .slice(0, 10)
        .map((q) => q.stem);

      const generated = await generateAdaptiveQuizBatch({
        slots,
        apiKey: localApiKey,
        avoidStems,
      });

      // Auto-cache newly generated questions in local bank
      updateAndSaveState((prev) => ({
        ...prev,
        questionBank: [...generated, ...prev.questionBank],
      }));

      setActiveQuestions(generated);
      setActiveQuizMode(config.quizMode);
      setActiveRoundTitle(target.title);
      setQuizSessionKey((k) => k + 1);
      setPendingTarget(null);
      setActiveTab("quiz");
    } catch (err: unknown) {
      setGenerationError(
        err instanceof Error ? err.message : "Unexpected generation error."
      );
    } finally {
      setIsGenerating(false);
    }
  }

  function handleRecordAnswer(
    question: QuizQuestion,
    selectedIndices: number[],
    confidence: ConfidenceLevel,
    timeSpentSec: number
  ) {
    let computedDelta = 0;
    let computedCorrect = false;

    updateAndSaveState((prev) => {
      const { nextState, delta, isCorrect } = applyAttemptToState(
        prev,
        question,
        selectedIndices,
        confidence,
        timeSpentSec
      );
      computedDelta = delta;
      computedCorrect = isCorrect;
      return nextState;
    });

    return { delta: computedDelta, isCorrect: computedCorrect };
  }

  function handleToggleBookmark(questionId: string) {
    updateAndSaveState((prev) => {
      const exists = prev.bookmarkedIds.includes(questionId);
      return {
        ...prev,
        bookmarkedIds: exists
          ? prev.bookmarkedIds.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarkedIds],
      };
    });
  }

  function handleToggleFlag(questionId: string) {
    updateAndSaveState((prev) => {
      const exists = prev.flaggedIds.includes(questionId);
      return {
        ...prev,
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== questionId)
          : [questionId, ...prev.flaggedIds],
      };
    });
  }

  function handleDeleteQuestion(questionId: string) {
    updateAndSaveState((prev) => ({
      ...prev,
      questionBank: prev.questionBank.filter((q) => q.id !== questionId),
      mistakeIds: prev.mistakeIds.filter((id) => id !== questionId),
      bookmarkedIds: prev.bookmarkedIds.filter((id) => id !== questionId),
    }));
  }

  function handleImportQuestions(imported: QuizQuestion[]) {
    updateAndSaveState((prev) => {
      const existingIds = new Set(prev.questionBank.map((q) => q.id));
      const fresh = imported.filter((q) => !existingIds.has(q.id));
      return {
        ...prev,
        questionBank: [...fresh, ...prev.questionBank],
      };
    });
  }

  function handleResetProgress() {
    if (
      window.confirm(
        "Reset mastery scores and mistake history? (Your saved/bookmarked questions will be kept.)"
      )
    ) {
      updateAndSaveState((prev) => ({
        ...createInitialState(),
        questionBank: prev.questionBank,
        bookmarkedIds: prev.bookmarkedIds,
      }));
    }
  }

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-sm text-slate-400">
        Loading Campbell Biology Syllabus…
      </div>
    );
  }

  const unflaggedCount = state.questionBank.filter(
    (q) => !state.flaggedIds.includes(q.id)
  ).length;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 shadow-md">
                <Dna className="h-5 w-5" />
              </div>
              <div>
                <span className="text-sm font-extrabold tracking-tight text-white">
                  USABO Campbell Adaptive
                </span>
                <span className="block text-[11px] text-slate-400">
                  Open &amp; Semifinal Quiz Prototype
                </span>
              </div>
            </button>
          </div>

          {activeTab !== "quiz" && (
            <nav className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === "dashboard"
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
                Syllabus &amp; Mastery
              </button>

              <button
                onClick={() => setActiveTab("bank")}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === "bank"
                    ? "bg-slate-800 text-white"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                }`}
              >
                <Database className="h-3.5 w-3.5 text-sky-400" />
                Question Bank ({unflaggedCount})
                {state.mistakeIds.length > 0 && (
                  <span className="rounded-full bg-rose-500/20 px-1.5 py-0.2 text-[10px] text-rose-300">
                    {state.mistakeIds.length}
                  </span>
                )}
              </button>
            </nav>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsApiKeyModalOpen(true)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                hasApiKeyConfigured
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20"
                  : "border-amber-500/40 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20"
              }`}
            >
              <KeyRound className="h-3.5 w-3.5" />
              {hasApiKeyConfigured ? "Gemini Connected" : "Set Gemini Key"}
            </button>

            {activeTab === "dashboard" && state.attemptHistory.length > 0 && (
              <button
                onClick={handleResetProgress}
                className="rounded-xl border border-slate-800 bg-slate-900 p-2 text-slate-400 transition hover:text-rose-300"
                title="Reset Mastery Progress"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {activeTab === "dashboard" && (
          <Dashboard
            state={state}
            onOpenSmartUSABOMix={() => {
              setGenerationError(null);
              setPendingTarget({
                mode: "usabo-mix",
                chapterNumbers: [],
                title: "Smart USABO Weighted Mix",
              });
            }}
            onOpenChapterDrill={(chs, title) => {
              setGenerationError(null);
              setPendingTarget({
                mode: "chapters",
                chapterNumbers: chs,
                title,
              });
            }}
          />
        )}

        {activeTab === "bank" && (
          <QuestionBankView
            state={state}
            onLaunchCustomQuestions={(qs, title) => {
              setActiveQuestions(qs);
              setActiveQuizMode("tutor");
              setActiveRoundTitle(title);
              setQuizSessionKey((k) => k + 1);
              setActiveTab("quiz");
            }}
            onToggleBookmark={handleToggleBookmark}
            onToggleFlag={handleToggleFlag}
            onDeleteQuestion={handleDeleteQuestion}
            onImportQuestions={handleImportQuestions}
          />
        )}

        {activeTab === "quiz" && activeQuestions.length > 0 && (
          <QuizRunner
            key={quizSessionKey}
            questions={activeQuestions}
            mode={activeQuizMode}
            roundTitle={activeRoundTitle}
            bookmarkedIds={state.bookmarkedIds}
            flaggedIds={state.flaggedIds}
            apiKey={localApiKey}
            onRecordAnswer={handleRecordAnswer}
            onToggleBookmark={handleToggleBookmark}
            onToggleFlag={handleToggleFlag}
            onStartNextAdaptiveRound={() => {
              if (lastRoundConfig) {
                setPendingTarget(lastRoundConfig.target);
                setActiveTab("dashboard");
                executeQuizLaunch(lastRoundConfig.target, {
                  questionCount: lastRoundConfig.questionCount,
                  quizMode: lastRoundConfig.quizMode,
                  source: lastRoundConfig.source,
                  overrideTier: lastRoundConfig.overrideTier,
                });
              } else {
                setActiveTab("dashboard");
              }
            }}
            onExitToDashboard={() => setActiveTab("dashboard")}
            onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          />
        )}
      </main>

      {/* Modals */}
      {pendingTarget && (
        <QuizSetupModal
          isOpen={true}
          onClose={() => {
            if (!isGenerating) setPendingTarget(null);
          }}
          title={pendingTarget.title}
          subtitle={
            pendingTarget.mode === "usabo-mix"
              ? "Weighted across Animal Phys (25%), Cell Bio (20%), Genetics/Evo (20%), Plant Phys (15%), Ecology (10%), Ethology (5%), Biosystematics (5%)"
              : `${pendingTarget.chapterNumbers.length} Campbell chapter${
                  pendingTarget.chapterNumbers.length === 1 ? "" : "s"
                } targeted`
          }
          matchingBankCount={getMatchingBankQuestions(pendingTarget).length}
          hasApiKeyConfigured={hasApiKeyConfigured}
          isGenerating={isGenerating}
          generationError={generationError}
          onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)}
          onStartQuiz={(config) => executeQuizLaunch(pendingTarget, config)}
        />
      )}

      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        currentKey={localApiKey}
        hasServerEnvKey={hasServerEnvKey}
        onSaveKey={(key) => {
          saveLocalGeminiKey(key);
          setLocalApiKey(key);
        }}
      />
    </div>
  );
}
