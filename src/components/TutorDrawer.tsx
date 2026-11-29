"use client";

import React, { useState } from "react";
import { X, Send, Sparkles, Loader2, KeyRound } from "lucide-react";
import { QuizQuestion, TutorMessage } from "@/types/quiz";
import { askUSABOTutor } from "@/lib/gemini-client";
import { MarkdownMath } from "@/components/MarkdownMath";

interface TutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  question: QuizQuestion;
  selectedIndices: number[];
  apiKey: string;
  onOpenApiKeyModal: () => void;
}

const QUICK_PROMPTS = [
  "Walk me through the mechanism step-by-step.",
  "Why is my selected answer a trap?",
  "What Campbell figure or equation should I memorize here?",
];

export function TutorDrawer({
  isOpen,
  onClose,
  question,
  selectedIndices,
  apiKey,
  onOpenApiKeyModal,
}: TutorDrawerProps) {
  const [messagesByQuestion, setMessagesByQuestion] = useState<
    Record<string, TutorMessage[]>
  >({});
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const messages = messagesByQuestion[question.id] ?? [];

  async function sendPrompt(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const updated: TutorMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessagesByQuestion((prev) => ({
      ...prev,
      [question.id]: updated,
    }));
    setInput("");
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const data = await askUSABOTutor({
        question,
        selectedIndices,
        messages: updated,
        apiKey,
      });
      if (data.missingKey) {
        setErrorMsg(
          "Add your Gemini API key in the top-right 'Set Gemini Key' button to chat live with the AI USABO Coach."
        );
        return;
      }

      setMessagesByQuestion((prev) => ({
        ...prev,
        [question.id]: [
          ...updated,
          { role: "assistant", content: data.reply },
        ],
      }));
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Could not reach AI Tutor."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-lg flex-col border-l border-slate-800 bg-slate-900 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">
                Ask USABO AI Coach
              </h3>
              <p className="text-xs text-slate-400">
                Ch. {question.chapterNumber} • {question.subtopic.slice(0, 42)}
                {question.subtopic.length > 42 ? "…" : ""}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="Close Tutor"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <p className="text-sm text-slate-300">
                Have a question about the pathway, math, or why a distractor fails?
                Pick a quick prompt or ask anything about this problem:
              </p>
              <div className="mt-3 flex flex-col gap-2">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp}
                    onClick={() => sendPrompt(qp)}
                    className="rounded-xl border border-slate-700/80 bg-slate-800/60 px-3.5 py-2 text-left text-xs font-medium text-emerald-300 transition hover:border-emerald-500/50 hover:bg-slate-800"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === "user"
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-800 bg-slate-950 text-slate-200"
                }`}
              >
                {msg.role === "assistant" ? (
                  <MarkdownMath content={msg.content} />
                ) : (
                  <p>{msg.content}</p>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
              Analyzing Campbell mechanism…
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              <p>{errorMsg}</p>
              <button
                onClick={onOpenApiKeyModal}
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-2.5 py-1 font-medium text-amber-200 hover:bg-amber-500/30"
              >
                <KeyRound className="h-3.5 w-3.5" />
                Configure Gemini API Key
              </button>
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="border-t border-slate-800 p-4"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about an option, equation, or concept…"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white transition hover:bg-emerald-500 disabled:opacity-40"
              aria-label="Send"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
