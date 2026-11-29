"use client";

import React, { useState } from "react";
import {
  Brain,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Flame,
  Layers,
  Play,
  Sparkles,
  Square,
  Target,
} from "lucide-react";
import { CAMPBELL_UNITS, USABO_WEIGHTS } from "@/data/campbell-syllabus";
import {
  computeWeightedUSABOReadiness,
  getChapterMastery,
  getTierMeta,
  getUnitMasteryScore,
} from "@/lib/adaptive-engine";
import { LocalAppState, USABOCategory } from "@/types/quiz";

interface DashboardProps {
  state: LocalAppState;
  onOpenSmartUSABOMix: () => void;
  onOpenChapterDrill: (chapterNumbers: number[], title: string) => void;
}

export function Dashboard({
  state,
  onOpenSmartUSABOMix,
  onOpenChapterDrill,
}: DashboardProps) {
  const [expandedUnits, setExpandedUnits] = useState<number[]>([2, 7]);
  const [selectedChapters, setSelectedChapters] = useState<number[]>([]);

  const readiness = computeWeightedUSABOReadiness(state);
  const categories = Object.keys(USABO_WEIGHTS) as USABOCategory[];

  function toggleUnitExpand(unitNum: number) {
    setExpandedUnits((prev) =>
      prev.includes(unitNum)
        ? prev.filter((u) => u !== unitNum)
        : [...prev, unitNum]
    );
  }

  function toggleChapterSelect(chNum: number) {
    setSelectedChapters((prev) =>
      prev.includes(chNum)
        ? prev.filter((c) => c !== chNum)
        : [...prev, chNum].sort((a, b) => a - b)
    );
  }

  function toggleWholeUnitSelect(unitChapterNums: number[]) {
    const allSelected = unitChapterNums.every((n) =>
      selectedChapters.includes(n)
    );
    if (allSelected) {
      setSelectedChapters((prev) =>
        prev.filter((c) => !unitChapterNums.includes(c))
      );
    } else {
      setSelectedChapters((prev) =>
        Array.from(new Set([...prev, ...unitChapterNums])).sort((a, b) => a - b)
      );
    }
  }

  return (
    <div className="space-y-8 pb-20">
      {/* Hero USABO Readiness + Smart Mix Launcher */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/50 p-6 shadow-2xl sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Campbell Biology (12th Ed.) • Official USABO Syllabus
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Adaptive USABO Practice Engine
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
              Drill individual Campbell units or launch a{" "}
              <strong className="text-white">Smart USABO Weighted Mix</strong>{" "}
              calibrated to official Open &amp; Semifinal exam distributions—automatically
              scaling from Foundation checks to Semifinal SATA vignettes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={onOpenSmartUSABOMix}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400"
              >
                <Flame className="h-4 w-4" />
                Launch Smart USABO Weighted Mix
              </button>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 px-4 py-2.5 text-xs text-slate-300">
                <div>
                  <span className="text-slate-500">Projected Readiness: </span>
                  <strong className="text-emerald-400">
                    {readiness.overall}%
                  </strong>
                </div>
                <span className="text-slate-700">•</span>
                <div>
                  <span className="text-slate-500">Answered: </span>
                  <strong className="text-white">
                    {state.attemptHistory.length}
                  </strong>
                </div>
                <span className="text-slate-700">•</span>
                <div>
                  <span className="text-slate-500">Error Targets: </span>
                  <strong className="text-rose-400">
                    {state.errorMemory.length}
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* USABO Official Category Distribution Breakdown */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-950/70 p-4 sm:p-5 lg:col-span-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                USABO Exam Weight Breakdown
              </span>
              <Target className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="space-y-2.5">
              {categories.map((cat) => {
                const stat = readiness.byCategory[cat];
                const pctWeight = Math.round(stat.weight * 100);
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="truncate font-medium text-slate-200">
                        {cat}{" "}
                        <span className="text-slate-500">({pctWeight}%)</span>
                      </span>
                      <span className="font-mono text-slate-300">
                        {stat.score}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-sky-400 transition-all"
                        style={{ width: `${Math.max(4, stat.score)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Active Misconception Memory Strip (if any) */}
      {state.errorMemory.length > 0 && (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-950/20 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-rose-400" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-rose-300">
                Active Misconception Memory ({state.errorMemory.length} queued
                for adaptive targeting)
              </h3>
            </div>
            <button
              onClick={() => {
                const chs = Array.from(
                  new Set(state.errorMemory.map((e) => e.chapterNumber))
                );
                onOpenChapterDrill(chs, "Targeted Misconception Repair");
              }}
              className="rounded-xl bg-rose-500/20 px-3 py-1.5 text-xs font-semibold text-rose-200 transition hover:bg-rose-500/30"
            >
              Drill Weak Subtopics Now
            </button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {state.errorMemory.slice(0, 5).map((err) => (
              <span
                key={err.id}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/25 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300"
              >
                <strong className="text-rose-300">
                  Ch. {err.chapterNumber}
                </strong>
                • {err.subtopic.slice(0, 48)}
                {err.subtopic.length > 48 ? "…" : ""}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Campbell 8-Unit / 56-Chapter Explorer */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-emerald-400" />
            <h2 className="text-lg font-bold text-white">
              Campbell Biology Units &amp; Chapters (Ch. 1–56)
            </h2>
          </div>
          <p className="text-xs text-slate-400">
            Click any chapter&apos;s Play button for a quick drill, or check
            multiple chapters across units for a custom batch.
          </p>
        </div>

        {CAMPBELL_UNITS.map((unit) => {
          const isExpanded = expandedUnits.includes(unit.number);
          const unitScore = getUnitMasteryScore(state, unit.number);
          const unitChapterNums = unit.chapters.map((c) => c.number);
          const selectedInUnit = unitChapterNums.filter((n) =>
            selectedChapters.includes(n)
          ).length;

          return (
            <div
              key={unit.number}
              className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80"
            >
              {/* Unit Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                <div
                  onClick={() => toggleUnitExpand(unit.number)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleUnitExpand(unit.number);
                    }
                  }}
                  className="flex flex-1 cursor-pointer items-center gap-3.5"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${unit.color} text-sm font-black text-white shadow-md`}
                  >
                    U{unit.number}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        Unit {unit.number}: {unit.title}
                      </h3>
                      {selectedInUnit > 0 && (
                        <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                          {selectedInUnit} selected
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">{unit.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <div className="hidden text-right sm:block">
                    <div className="text-xs font-semibold text-slate-200">
                      {unitScore}% Mastery
                    </div>
                    <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${unit.color}`}
                        style={{ width: `${Math.max(5, unitScore)}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() =>
                      onOpenChapterDrill(
                        unitChapterNums,
                        `Unit ${unit.number}: ${unit.title}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:bg-slate-700"
                  >
                    <Play className="h-3.5 w-3.5 text-emerald-400" />
                    Drill Unit
                  </button>

                  <button
                    onClick={() => toggleUnitExpand(unit.number)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
                    aria-label="Toggle chapters"
                  >
                    {isExpanded ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Chapters Grid */}
              {isExpanded && (
                <div className="border-t border-slate-800/80 bg-slate-950/50 p-4 sm:p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <button
                      onClick={() => toggleWholeUnitSelect(unitChapterNums)}
                      className="text-xs font-medium text-emerald-400 hover:text-emerald-300"
                    >
                      {selectedInUnit === unitChapterNums.length
                        ? "Deselect all chapters in Unit"
                        : "Select all chapters in Unit"}
                    </button>
                    <span className="text-[11px] text-slate-500">
                      {unit.chapters.length} chapters
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                    {unit.chapters.map((ch) => {
                      const mastery = getChapterMastery(state, ch.number);
                      const tierMeta = getTierMeta(mastery.tier);
                      const isChecked = selectedChapters.includes(ch.number);
                      const hasError = state.errorMemory.some(
                        (e) => e.chapterNumber === ch.number
                      );

                      return (
                        <div
                          key={ch.number}
                          className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
                            isChecked
                              ? "border-emerald-500/60 bg-emerald-500/10"
                              : "border-slate-800/90 bg-slate-900/80 hover:border-slate-700"
                          }`}
                        >
                          <div
                            onClick={() => toggleChapterSelect(ch.number)}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                toggleChapterSelect(ch.number);
                              }
                            }}
                            className="flex flex-1 cursor-pointer items-start gap-2.5"
                          >
                            {isChecked ? (
                              <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            ) : (
                              <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" />
                            )}
                            <div className="space-y-1">
                              <div className="text-xs font-semibold text-white">
                                Ch. {ch.number}: {ch.title}
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span
                                  className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${tierMeta.badgeClass}`}
                                >
                                  {tierMeta.shortName} • {mastery.score}%
                                </span>
                                {hasError && (
                                  <span className="rounded bg-rose-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-rose-300">
                                    Needs Repair
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() =>
                              onOpenChapterDrill(
                                [ch.number],
                                `Ch. ${ch.number}: ${ch.title}`
                              )
                            }
                            className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-300 transition hover:border-emerald-500 hover:bg-emerald-500 hover:text-slate-950"
                            title={`Start adaptive round on Chapter ${ch.number}`}
                          >
                            <Play className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Floating Multi-Chapter Selection Bar */}
      {selectedChapters.length > 0 && (
        <div className="fixed right-4 bottom-5 left-4 z-40 mx-auto flex max-w-2xl items-center justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-slate-900/95 px-5 py-3.5 shadow-2xl backdrop-blur-md">
          <div className="text-xs text-slate-200">
            <strong className="text-emerald-400">
              {selectedChapters.length}
            </strong>{" "}
            Campbell chapter{selectedChapters.length === 1 ? "" : "s"} selected
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setSelectedChapters([])}
              className="rounded-xl px-3 py-1.5 text-xs text-slate-400 hover:text-white"
            >
              Clear
            </button>
            <button
              onClick={() =>
                onOpenChapterDrill(
                  selectedChapters,
                  `Custom ${selectedChapters.length}-Chapter Drill`
                )
              }
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
            >
              <Play className="h-3.5 w-3.5" />
              Launch Adaptive Batch
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
