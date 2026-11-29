"use client";

import React, { useRef, useState } from "react";
import {
  Bookmark,
  Download,
  Flag,
  Play,
  Search,
  Trash2,
  Upload,
  AlertTriangle,
} from "lucide-react";
import { getTierMeta } from "@/lib/adaptive-engine";
import { exportQuestionPack, parseImportedPack } from "@/lib/storage";
import { LocalAppState, QuizQuestion } from "@/types/quiz";
import { MarkdownMath } from "@/components/MarkdownMath";

interface QuestionBankViewProps {
  state: LocalAppState;
  onLaunchCustomQuestions: (questions: QuizQuestion[], title: string) => void;
  onToggleBookmark: (id: string) => void;
  onToggleFlag: (id: string) => void;
  onDeleteQuestion: (id: string) => void;
  onImportQuestions: (questions: QuizQuestion[]) => void;
}

type BankFilter = "all" | "mistakes" | "bookmarks" | "flagged";

export function QuestionBankView({
  state,
  onLaunchCustomQuestions,
  onToggleBookmark,
  onToggleFlag,
  onDeleteQuestion,
  onImportQuestions,
}: QuestionBankViewProps) {
  const [filter, setFilter] = useState<BankFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredQuestions = state.questionBank.filter((q) => {
    const isFlagged = state.flaggedIds.includes(q.id);
    if (filter === "flagged") {
      if (!isFlagged) return false;
    } else {
      if (isFlagged) return false;
      if (filter === "mistakes" && !state.mistakeIds.includes(q.id)) {
        return false;
      }
      if (filter === "bookmarks" && !state.bookmarkedIds.includes(q.id)) {
        return false;
      }
    }

    if (searchQuery.trim()) {
      const needle = searchQuery.toLowerCase();
      return (
        q.stem.toLowerCase().includes(needle) ||
        q.chapterTitle.toLowerCase().includes(needle) ||
        q.subtopic.toLowerCase().includes(needle) ||
        `ch ${q.chapterNumber}`.includes(needle)
      );
    }
    return true;
  });

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = parseImportedPack(String(reader.result ?? ""));
        if (imported.length === 0) {
          setImportStatus("No valid USABO questions found in that JSON file.");
          return;
        }
        onImportQuestions(imported);
        setImportStatus(
          `Imported ${imported.length} question${imported.length === 1 ? "" : "s"} into your local bank!`
        );
      } catch {
        setImportStatus("Invalid JSON file format.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  const unflaggedBank = state.questionBank.filter(
    (q) => !state.flaggedIds.includes(q.id)
  );
  const mistakeQuestions = unflaggedBank.filter((q) =>
    state.mistakeIds.includes(q.id)
  );
  const bookmarkedQuestions = unflaggedBank.filter((q) =>
    state.bookmarkedIds.includes(q.id)
  );

  return (
    <div className="space-y-6">
      {/* Top Action Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-800 bg-slate-900/90 p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-white">
            Local Question Bank & Friend Pack Sync
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Re-drill missed questions offline with zero API calls, or export
            curated JSON packs to swap with your USABO study partner.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
          >
            <Upload className="h-4 w-4 text-sky-400" />
            Import JSON Pack
          </button>
          <button
            disabled={filteredQuestions.length === 0}
            onClick={() =>
              exportQuestionPack(
                filteredQuestions,
                filter === "bookmarks"
                  ? "USABO-Starred-Pack"
                  : filter === "mistakes"
                    ? "USABO-Mistakes-Pack"
                    : "USABO-Campbell-Bank"
              )
            }
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-300 transition hover:bg-emerald-500/20 disabled:opacity-40"
          >
            <Download className="h-4 w-4" />
            Export Shown ({filteredQuestions.length})
          </button>
        </div>
      </div>

      {importStatus && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
          {importStatus}
        </div>
      )}

      {/* Filter Pills + Search + Practice Filtered Button */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              filter === "all"
                ? "bg-emerald-500 text-slate-950"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            All Active ({unflaggedBank.length})
          </button>
          <button
            onClick={() => setFilter("mistakes")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              filter === "mistakes"
                ? "bg-rose-500 text-white"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Mistake Deck ({mistakeQuestions.length})
          </button>
          <button
            onClick={() => setFilter("bookmarks")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              filter === "bookmarks"
                ? "bg-amber-400 text-slate-950"
                : "bg-slate-900 text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Bookmarked ({bookmarkedQuestions.length})
          </button>
          <button
            onClick={() => setFilter("flagged")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              filter === "flagged"
                ? "bg-slate-700 text-white"
                : "bg-slate-900 text-slate-400 hover:bg-slate-800"
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            Flagged ({state.flaggedIds.length})
          </button>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter, enzyme, concept…"
              className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pr-3 pl-9 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {filter !== "flagged" && filteredQuestions.length > 0 && (
            <button
              onClick={() =>
                onLaunchCustomQuestions(
                  filteredQuestions.slice(0, 10),
                  filter === "mistakes"
                    ? "Mistake Deck Drill"
                    : filter === "bookmarks"
                      ? "Bookmarked Review"
                      : "Saved Bank Practice"
                )
              }
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <Play className="h-3.5 w-3.5" />
              Drill ({Math.min(10, filteredQuestions.length)})
            </button>
          )}
        </div>
      </div>

      {/* Question Cards */}
      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-10 text-center text-sm text-slate-400">
          {filter === "mistakes"
            ? "Your Mistake Deck is empty! Missed questions will automatically collect here until you answer them confidently."
            : filter === "bookmarks"
              ? "No bookmarked questions yet. Click the bookmark icon during any quiz to star high-yield problems."
              : "No questions match this filter."}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredQuestions.map((q) => {
            const tierMeta = getTierMeta(q.tier);
            const isExpanded = expandedId === q.id;
            const isBookmarked = state.bookmarkedIds.includes(q.id);
            const isFlagged = state.flaggedIds.includes(q.id);

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white">
                      Ch. {q.chapterNumber}: {q.chapterTitle}
                    </span>
                    <span
                      className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${tierMeta.badgeClass}`}
                    >
                      {tierMeta.shortName}
                    </span>
                    <span className="rounded-lg bg-slate-950 px-2 py-0.5 text-[11px] uppercase text-slate-400">
                      {q.source}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        setExpandedId(isExpanded ? null : q.id)
                      }
                      className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-700"
                    >
                      {isExpanded ? "Hide Key" : "Show Answer Key"}
                    </button>
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className={`rounded-lg p-1.5 ${
                        isBookmarked
                          ? "bg-amber-500/20 text-amber-300"
                          : "text-slate-400 hover:bg-slate-800"
                      }`}
                      title="Bookmark"
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onToggleFlag(q.id)}
                      className={`rounded-lg p-1.5 ${
                        isFlagged
                          ? "bg-rose-500/20 text-rose-300"
                          : "text-slate-400 hover:bg-slate-800"
                      }`}
                      title={isFlagged ? "Unflag question" : "Flag question"}
                    >
                      <Flag className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDeleteQuestion(q.id)}
                      className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300"
                      title="Delete permanently"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 text-sm text-slate-200">
                  <MarkdownMath content={q.stem} />
                </div>

                {isExpanded && (
                  <div className="mt-4 space-y-2 border-t border-slate-800 pt-3">
                    {q.options.map((opt) => (
                      <div
                        key={opt.label}
                        className={`rounded-xl border p-3 text-xs ${
                          opt.isCorrect
                            ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-100"
                            : "border-slate-800 bg-slate-950/60 text-slate-300"
                        }`}
                      >
                        <div className="font-semibold">
                          {opt.label}.{" "}
                          <MarkdownMath
                            content={opt.text}
                            className="inline"
                          />
                        </div>
                        <div className="mt-1 text-slate-400">
                          <MarkdownMath content={opt.rationale} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
