"use client";

import React, { useState } from "react";
import {
  X,
  Sparkles,
  Database,
  Clock,
  GraduationCap,
  Loader2,
  KeyRound,
} from "lucide-react";
import { DifficultyTier, QuizMode } from "@/types/quiz";

export type QuizSource = "gemini" | "bank";

interface QuizSetupModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  matchingBankCount: number;
  hasApiKeyConfigured: boolean;
  isGenerating: boolean;
  generationError: string | null;
  onOpenApiKeyModal: () => void;
  onStartQuiz: (config: {
    questionCount: number;
    quizMode: QuizMode;
    source: QuizSource;
    overrideTier: DifficultyTier | "adaptive";
  }) => void;
}

export function QuizSetupModal({
  isOpen,
  onClose,
  title,
  subtitle,
  matchingBankCount,
  hasApiKeyConfigured,
  isGenerating,
  generationError,
  onOpenApiKeyModal,
  onStartQuiz,
}: QuizSetupModalProps) {
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [quizMode, setQuizMode] = useState<QuizMode>("tutor");
  const [source, setSource] = useState<QuizSource>(
    hasApiKeyConfigured ? "gemini" : matchingBankCount > 0 ? "bank" : "gemini"
  );
  const [overrideTier, setOverrideTier] = useState<DifficultyTier | "adaptive">(
    "adaptive"
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white">{title}</h3>
            <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
          </div>
          {!isGenerating && (
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="mt-5 space-y-5">
          {/* Source Selector */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Question Source
            </label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setSource("gemini")}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                  source === "gemini"
                    ? "border-emerald-500 bg-emerald-500/10"
                    : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                }`}
              >
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <div className="text-xs font-semibold text-white">
                    Fresh AI Adaptive Batch
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    Gemini tailors stems to your mastery & error memory
                  </div>
                </div>
              </button>

              <button
                type="button"
                disabled={matchingBankCount === 0}
                onClick={() => setSource("bank")}
                className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition disabled:opacity-40 ${
                  source === "bank"
                    ? "border-sky-500 bg-sky-500/10"
                    : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                }`}
              >
                <Database className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <div>
                  <div className="text-xs font-semibold text-white">
                    Offline Seed / Saved Bank ({matchingBankCount})
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    Instant zero-API launch from local curated bank
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Feedback Timing Mode */}
          <div>
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
              Session Mode
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setQuizMode("tutor")}
                className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                  quizMode === "tutor"
                    ? "border-emerald-500 bg-emerald-500/10 text-white"
                    : "border-slate-800 bg-slate-950/60 text-slate-300"
                }`}
              >
                <GraduationCap className="h-4 w-4 shrink-0 text-emerald-400" />
                <div>
                  <div className="text-xs font-semibold">Tutor Mode</div>
                  <div className="text-[11px] text-slate-400">
                    Instant explanation per question
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setQuizMode("exam")}
                className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                  quizMode === "exam"
                    ? "border-sky-500 bg-sky-500/10 text-white"
                    : "border-slate-800 bg-slate-950/60 text-slate-300"
                }`}
              >
                <Clock className="h-4 w-4 shrink-0 text-sky-400" />
                <div>
                  <div className="text-xs font-semibold">Timed Exam Mode</div>
                  <div className="text-[11px] text-slate-400">
                    ~1.25m/q pace • grade at end
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Round Size + Difficulty Override */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Batch Length
              </label>
              <div className="flex gap-2">
                {[3, 5, 8, 10].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`flex-1 rounded-xl border py-2 text-xs font-semibold transition ${
                      questionCount === cnt
                        ? "border-emerald-500 bg-emerald-500 text-slate-950"
                        : "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700"
                    }`}
                  >
                    {cnt} Qs
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Difficulty Targeting
              </label>
              <select
                value={String(overrideTier)}
                onChange={(e) => {
                  const val = e.target.value;
                  setOverrideTier(
                    val === "adaptive"
                      ? "adaptive"
                      : (Number(val) as DifficultyTier)
                  );
                }}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-emerald-500 focus:outline-none"
              >
                <option value="adaptive">Auto-Adaptive (By Mastery)</option>
                <option value="1">Lock Tier 1: Campbell Foundation</option>
                <option value="2">Lock Tier 2: USABO Open Standard</option>
                <option value="3">Lock Tier 3: USABO Open Challenging</option>
                <option value="4">Lock Tier 4: USABO Semifinal (SATA)</option>
              </select>
            </div>
          </div>

          {source === "gemini" && !hasApiKeyConfigured && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <p>
                No Gemini API key detected yet. Add a free Gemini key to generate
                fresh adaptive questions, or switch to{" "}
                <strong>Offline Seed / Saved Bank</strong> above to test the full
                quiz runner immediately!
              </p>
              <button
                type="button"
                onClick={onOpenApiKeyModal}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-100 hover:bg-amber-500/30"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Enter Gemini API Key
              </button>
            </div>
          )}

          {generationError && (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-xs text-rose-200">
              {generationError}
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
          <button
            type="button"
            disabled={isGenerating}
            onClick={onClose}
            className="rounded-xl px-4 py-2.5 text-xs font-medium text-slate-400 hover:text-white disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={isGenerating}
            onClick={() =>
              onStartQuiz({
                questionCount,
                quizMode,
                source,
                overrideTier,
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Synthesizing USABO Batch…
              </>
            ) : (
              <>
                Start {questionCount}-Question Round
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
