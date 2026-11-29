"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flag,
  HelpCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { USABO_WEIGHTS } from "@/data/campbell-syllabus";
import { evaluateAnswer, getTierMeta } from "@/lib/adaptive-engine";
import { ConfidenceLevel, QuizMode, QuizQuestion } from "@/types/quiz";
import { MarkdownMath } from "@/components/MarkdownMath";
import { TutorDrawer } from "@/components/TutorDrawer";

interface RecordedAnswer {
  selectedIndices: number[];
  confidence: ConfidenceLevel;
  isCorrect: boolean;
  delta: number;
  timeSpentSec: number;
}

interface QuizRunnerProps {
  questions: QuizQuestion[];
  mode: QuizMode;
  roundTitle: string;
  bookmarkedIds: string[];
  flaggedIds: string[];
  apiKey: string;
  onRecordAnswer: (
    question: QuizQuestion,
    selectedIndices: number[],
    confidence: ConfidenceLevel,
    timeSpentSec: number
  ) => { delta: number; isCorrect: boolean };
  onToggleBookmark: (questionId: string) => void;
  onToggleFlag: (questionId: string) => void;
  onStartNextAdaptiveRound: () => void;
  onExitToDashboard: () => void;
  onOpenApiKeyModal: () => void;
}

export function QuizRunner({
  questions,
  mode,
  roundTitle,
  bookmarkedIds,
  flaggedIds,
  apiKey,
  onRecordAnswer,
  onToggleBookmark,
  onToggleFlag,
  onStartNextAdaptiveRound,
  onExitToDashboard,
  onOpenApiKeyModal,
}: QuizRunnerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedByIdx, setSelectedByIdx] = useState<Record<number, number[]>>(
    {}
  );
  const [confidenceByIdx, setConfidenceByIdx] = useState<
    Record<number, ConfidenceLevel>
  >({});
  const [recordedByIdx, setRecordedByIdx] = useState<
    Record<number, RecordedAnswer>
  >({});
  const [isRoundFinished, setIsRoundFinished] = useState(false);
  const [questionStartMs, setQuestionStartMs] = useState<number>(Date.now());
  const [elapsedSec, setElapsedSec] = useState(0);
  const [tutorQuestionIdx, setTutorQuestionIdx] = useState<number | null>(null);

  const totalExamTargetSec = questions.length * 75; // ~1.25 min per USABO question

  useEffect(() => {
    if (isRoundFinished) return;
    const interval = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRoundFinished]);

  const activeQuestion = questions[currentIndex];
  const currentSelected = selectedByIdx[currentIndex] ?? [];
  const currentConfidence = confidenceByIdx[currentIndex] ?? "confident";
  const currentRecorded = recordedByIdx[currentIndex];

  function toggleOption(optionIdx: number) {
    if (mode === "tutor" && currentRecorded) return; // Locked once graded in Tutor Mode

    if (activeQuestion.format === "mcq") {
      setSelectedByIdx((prev) => ({ ...prev, [currentIndex]: [optionIdx] }));
    } else {
      setSelectedByIdx((prev) => {
        const cur = prev[currentIndex] ?? [];
        const next = cur.includes(optionIdx)
          ? cur.filter((i) => i !== optionIdx)
          : [...cur, optionIdx].sort((a, b) => a - b);
        return { ...prev, [currentIndex]: next };
      });
    }
  }

  function handleTutorSubmit(chosenConfidence: ConfidenceLevel) {
    if (currentSelected.length === 0 || currentRecorded) return;
    const spentSec = Math.max(
      1,
      Math.round((Date.now() - questionStartMs) / 1000)
    );
    const { delta, isCorrect } = onRecordAnswer(
      activeQuestion,
      currentSelected,
      chosenConfidence,
      spentSec
    );
    setConfidenceByIdx((prev) => ({
      ...prev,
      [currentIndex]: chosenConfidence,
    }));
    setRecordedByIdx((prev) => ({
      ...prev,
      [currentIndex]: {
        selectedIndices: currentSelected,
        confidence: chosenConfidence,
        isCorrect,
        delta,
        timeSpentSec: spentSec,
      },
    }));
  }

  function handleNextInTutor() {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setQuestionStartMs(Date.now());
    } else {
      setIsRoundFinished(true);
    }
  }

  function handleFinishExamMode() {
    const nextRecorded: Record<number, RecordedAnswer> = {};
    const avgSec = Math.max(
      1,
      Math.round(elapsedSec / Math.max(1, questions.length))
    );

    questions.forEach((q, idx) => {
      const sel = selectedByIdx[idx] ?? [];
      const conf = confidenceByIdx[idx] ?? "confident";
      const { delta, isCorrect } = onRecordAnswer(q, sel, conf, avgSec);
      nextRecorded[idx] = {
        selectedIndices: sel,
        confidence: conf,
        isCorrect,
        delta,
        timeSpentSec: avgSec,
      };
    });

    setRecordedByIdx(nextRecorded);
    setIsRoundFinished(true);
  }

  function formatTime(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  // ===================== SUMMARY VIEW =====================
  if (isRoundFinished) {
    const totalCorrect = Object.values(recordedByIdx).filter(
      (r) => r.isCorrect
    ).length;
    const accuracy = Math.round((totalCorrect / questions.length) * 100);

    return (
      <div className="mx-auto max-w-4xl space-y-6 pb-16">
        <div className="flex items-center justify-between">
          <button
            onClick={onExitToDashboard}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2 text-sm text-slate-300 transition hover:border-slate-700 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </button>
          <span className="text-xs text-slate-400">
            Completed in {formatTime(elapsedSec)}
          </span>
        </div>

        {/* Score Banner */}
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <Trophy className="h-3.5 w-3.5" />
                Round Complete • {roundTitle}
              </div>
              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                {totalCorrect} / {questions.length} Correct ({accuracy}%)
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Subtopic mastery scores and your misconception memory have been
                updated for the next adaptive batch.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={onStartNextAdaptiveRound}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
              >
                <RotateCcw className="h-4 w-4" />
                Next Adaptive Round
              </button>
            </div>
          </div>
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-5">
          <h3 className="text-lg font-semibold text-white">
            Detailed Choice-by-Choice Review
          </h3>

          {questions.map((q, idx) => {
            const rec = recordedByIdx[idx];
            const isCorrect =
              rec?.isCorrect ?? evaluateAnswer(q, selectedByIdx[idx] ?? []);
            const tierMeta = getTierMeta(q.tier);
            const isBookmarked = bookmarkedIds.includes(q.id);
            const isFlagged = flaggedIds.includes(q.id);

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        isCorrect
                          ? "bg-emerald-500/15 text-emerald-300"
                          : "bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      Q{idx + 1} • {isCorrect ? "Correct" : "Missed"} (
                      {rec?.delta >= 0 ? `+${rec?.delta}` : rec?.delta} Mastery)
                    </span>
                    <span className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-300">
                      Ch. {q.chapterNumber}: {q.chapterTitle}
                    </span>
                    <span
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${tierMeta.badgeClass}`}
                    >
                      {tierMeta.shortName}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setTutorQuestionIdx(idx)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/20"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Ask AI Coach
                    </button>
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className={`rounded-lg p-1.5 transition ${
                        isBookmarked
                          ? "bg-amber-500/20 text-amber-300"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                      title="Bookmark question"
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onToggleFlag(q.id)}
                      className={`rounded-lg p-1.5 transition ${
                        isFlagged
                          ? "bg-rose-500/20 text-rose-300"
                          : "text-slate-400 hover:bg-slate-800 hover:text-rose-300"
                      }`}
                      title="Flag flawed AI question"
                    >
                      <Flag className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 text-sm text-slate-200">
                  <MarkdownMath content={q.stem} />
                </div>

                <div className="mt-4 space-y-2.5">
                  {q.options.map((opt, oIdx) => {
                    const wasPicked = (rec?.selectedIndices ?? []).includes(
                      oIdx
                    );
                    let borderStyle = "border-slate-800 bg-slate-950/60";
                    if (opt.isCorrect) {
                      borderStyle = "border-emerald-500/50 bg-emerald-500/10";
                    } else if (wasPicked && !opt.isCorrect) {
                      borderStyle = "border-rose-500/50 bg-rose-500/10";
                    }

                    return (
                      <div
                        key={opt.label}
                        className={`rounded-xl border p-3.5 text-sm ${borderStyle}`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-800 text-xs font-bold text-white">
                            {opt.label}
                          </span>
                          <div className="flex-1 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <MarkdownMath
                                content={opt.text}
                                className="text-slate-100"
                              />
                              {wasPicked && (
                                <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                                  Your pick
                                </span>
                              )}
                            </div>
                            <div className="border-t border-slate-800/80 pt-1.5 text-xs text-slate-300">
                              <MarkdownMath content={opt.rationale} />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {q.coreTakeaway && (
                  <div className="mt-4 rounded-xl border border-sky-500/30 bg-sky-500/10 p-3.5 text-xs text-sky-200">
                    <span className="font-semibold uppercase tracking-wider text-sky-300">
                      USABO Takeaway:{" "}
                    </span>
                    <MarkdownMath
                      content={q.coreTakeaway}
                      className="mt-1 inline"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {tutorQuestionIdx !== null && questions[tutorQuestionIdx] && (
          <TutorDrawer
            isOpen={true}
            onClose={() => setTutorQuestionIdx(null)}
            question={questions[tutorQuestionIdx]}
            selectedIndices={
              recordedByIdx[tutorQuestionIdx]?.selectedIndices ?? []
            }
            apiKey={apiKey}
            onOpenApiKeyModal={onOpenApiKeyModal}
          />
        )}
      </div>
    );
  }

  // ===================== ACTIVE QUESTION VIEW =====================
  const tierMeta = getTierMeta(activeQuestion.tier);
  const categoryBadge =
    USABO_WEIGHTS[activeQuestion.usaboCategory]?.badgeColor ??
    "bg-slate-800 text-slate-300 border-slate-700";
  const isBookmarked = bookmarkedIds.includes(activeQuestion.id);
  const isFlagged = flaggedIds.includes(activeQuestion.id);
  const remainingExamSec = Math.max(0, totalExamTargetSec - elapsedSec);

  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-16">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onExitToDashboard}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Exit Quiz
        </button>

        <div className="flex items-center gap-3">
          <span className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300">
            {mode === "tutor" ? "Tutor Mode" : "Timed Exam Mode"}
          </span>
          <div
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs ${
              mode === "exam" && remainingExamSec < 30
                ? "border-rose-500/40 bg-rose-500/15 text-rose-300"
                : "border-slate-800 bg-slate-900 text-slate-300"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {mode === "exam"
              ? `${formatTime(remainingExamSec)} left`
              : formatTime(elapsedSec)}
          </div>
        </div>
      </div>

      {/* Progress Strip */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>
            Question <strong className="text-white">{currentIndex + 1}</strong>{" "}
            of {questions.length}
          </span>
          <span>{roundTitle}</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 sm:flex">
          {questions.map((q, idx) => {
            const rec = recordedByIdx[idx];
            const hasSelection = (selectedByIdx[idx]?.length ?? 0) > 0;
            let barColor = "bg-slate-800";
            if (idx === currentIndex) {
              barColor = "bg-emerald-400";
            } else if (mode === "tutor" && rec) {
              barColor = rec.isCorrect ? "bg-emerald-600" : "bg-rose-500";
            } else if (hasSelection) {
              barColor = "bg-sky-500";
            }
            return (
              <button
                key={q.id}
                onClick={() => {
                  if (mode === "exam" || recordedByIdx[idx]) {
                    setCurrentIndex(idx);
                  }
                }}
                className={`h-2 flex-1 rounded-full transition ${barColor}`}
                aria-label={`Jump to question ${idx + 1}`}
              />
            );
          })}
        </div>
      </div>

      {/* Main Problem Card */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 shadow-xl sm:p-8">
        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white">
              Ch. {activeQuestion.chapterNumber}: {activeQuestion.chapterTitle}
            </span>
            <span
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${tierMeta.badgeClass}`}
            >
              {tierMeta.name}
            </span>
            <span
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${categoryBadge}`}
            >
              {activeQuestion.usaboCategory}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onToggleBookmark(activeQuestion.id)}
              className={`rounded-lg p-2 transition ${
                isBookmarked
                  ? "bg-amber-500/20 text-amber-300"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
              title="Save / Bookmark Question"
            >
              <Bookmark className="h-4 w-4" />
            </button>
            <button
              onClick={() => onToggleFlag(activeQuestion.id)}
              className={`rounded-lg p-2 transition ${
                isFlagged
                  ? "bg-rose-500/20 text-rose-300"
                  : "text-slate-400 hover:bg-slate-800 hover:text-rose-300"
              }`}
              title="Flag flawed AI question"
            >
              <Flag className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Subtopic Tag */}
        <p className="mt-3 text-xs font-medium text-slate-400">
          Concept: <span className="text-slate-300">{activeQuestion.subtopic}</span>
        </p>

        {/* Format Notice for Semifinal SATA */}
        {activeQuestion.format === "sata" && (
          <div className="mt-3 inline-flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-200">
            Semifinal Multi-Select (SATA): Select ALL statements that apply (2–4
            correct options).
          </div>
        )}

        {/* Question Stem */}
        <div className="mt-4 text-base text-slate-100">
          <MarkdownMath content={activeQuestion.stem} />
        </div>

        {/* Options List */}
        <div className="mt-6 space-y-3">
          {activeQuestion.options.map((opt, idx) => {
            const isSelected = currentSelected.includes(idx);
            const showTutorResult = mode === "tutor" && Boolean(currentRecorded);

            let cardStyle =
              "border-slate-800 bg-slate-950/70 hover:border-slate-700 hover:bg-slate-900";
            let badgeStyle = "bg-slate-800 text-slate-300";

            if (showTutorResult) {
              if (opt.isCorrect) {
                cardStyle = "border-emerald-500/60 bg-emerald-500/10";
                badgeStyle = "bg-emerald-500 text-slate-950";
              } else if (isSelected && !opt.isCorrect) {
                cardStyle = "border-rose-500/60 bg-rose-500/10";
                badgeStyle = "bg-rose-500 text-white";
              } else {
                cardStyle = "border-slate-800/60 bg-slate-950/40 opacity-85";
              }
            } else if (isSelected) {
              cardStyle =
                "border-emerald-500 bg-emerald-500/10 ring-1 ring-emerald-500/40";
              badgeStyle = "bg-emerald-500 text-slate-950";
            }

            return (
              <div
                key={opt.label}
                onClick={() => toggleOption(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleOption(idx);
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-4 transition ${cardStyle}`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition ${badgeStyle}`}
                  >
                    {opt.label}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm text-slate-100">
                      <MarkdownMath content={opt.text} />
                    </div>

                    {showTutorResult && (
                      <div className="mt-2.5 border-t border-slate-800/80 pt-2.5 text-xs text-slate-300">
                        <MarkdownMath content={opt.rationale} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tutor Mode Result Banner + Core Takeaway */}
        {mode === "tutor" && currentRecorded && (
          <div className="mt-6 space-y-3">
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
                currentRecorded.isCorrect
                  ? "border-emerald-500/40 bg-emerald-500/10"
                  : "border-rose-500/40 bg-rose-500/10"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {currentRecorded.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                ) : (
                  <XCircle className="h-5 w-5 text-rose-400" />
                )}
                <div>
                  <p className="text-sm font-semibold text-white">
                    {currentRecorded.isCorrect
                      ? currentRecorded.confidence === "confident"
                        ? "Spot on! Full mastery credit awarded."
                        : "Correct (Guessed) — partial mastery credit so we reinforce it again."
                      : currentRecorded.confidence === "confident"
                        ? "Confident Mistake — logged to high-priority misconception memory."
                        : "Not quite — logged to your review memory."}
                  </p>
                  <p className="text-xs text-slate-300">
                    Chapter {activeQuestion.chapterNumber} Mastery{" "}
                    <strong className="text-white">
                      {currentRecorded.delta >= 0
                        ? `+${currentRecorded.delta}`
                        : currentRecorded.delta}
                    </strong>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setTutorQuestionIdx(currentIndex)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition hover:bg-slate-800"
              >
                <Sparkles className="h-4 w-4" />
                Ask USABO AI Coach
              </button>
            </div>

            {activeQuestion.coreTakeaway && (
              <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-4 text-xs text-sky-100">
                <span className="font-bold uppercase tracking-wider text-sky-300">
                  Core Campbell Takeaway:{" "}
                </span>
                <MarkdownMath
                  content={activeQuestion.coreTakeaway}
                  className="mt-1"
                />
              </div>
            )}
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
          {mode === "tutor" ? (
            !currentRecorded ? (
              <div className="flex w-full flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-xs text-slate-400">
                  Submit with your confidence level to calibrate mastery:
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    disabled={currentSelected.length === 0}
                    onClick={() => handleTutorSubmit("guessed")}
                    className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-200 transition hover:bg-amber-500/20 disabled:opacity-40"
                  >
                    <HelpCircle className="h-4 w-4" />
                    Submit (50/50 Guess)
                  </button>
                  <button
                    disabled={currentSelected.length === 0}
                    onClick={() => handleTutorSubmit("confident")}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:opacity-40"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Submit (Confident)
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex w-full justify-end">
                <button
                  onClick={handleNextInTutor}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  {currentIndex + 1 < questions.length
                    ? "Next Question"
                    : "View Round Summary"}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )
          ) : (
            /* Exam Mode Footer */
            <div className="flex w-full flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Confidence:</span>
                <button
                  onClick={() =>
                    setConfidenceByIdx((prev) => ({
                      ...prev,
                      [currentIndex]: "confident",
                    }))
                  }
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    currentConfidence === "confident"
                      ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/50"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  Confident
                </button>
                <button
                  onClick={() =>
                    setConfidenceByIdx((prev) => ({
                      ...prev,
                      [currentIndex]: "guessed",
                    }))
                  }
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    currentConfidence === "guessed"
                      ? "bg-amber-500/20 text-amber-300 ring-1 ring-amber-500/50"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  Guessed
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                {currentIndex > 0 && (
                  <button
                    onClick={() => setCurrentIndex((i) => i - 1)}
                    className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-700"
                  >
                    Previous
                  </button>
                )}
                {currentIndex + 1 < questions.length ? (
                  <button
                    onClick={() => setCurrentIndex((i) => i + 1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={handleFinishExamMode}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    Finish & Grade Exam
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {tutorQuestionIdx !== null && questions[tutorQuestionIdx] && (
        <TutorDrawer
          isOpen={true}
          onClose={() => setTutorQuestionIdx(null)}
          question={questions[tutorQuestionIdx]}
          selectedIndices={currentSelected}
          apiKey={apiKey}
          onOpenApiKeyModal={onOpenApiKeyModal}
        />
      )}
    </div>
  );
}
