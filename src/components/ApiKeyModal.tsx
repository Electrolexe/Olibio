"use client";

import React, { useState } from "react";
import { X, KeyRound, ExternalLink, Check, Trash2 } from "lucide-react";

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentKey: string;
  hasServerEnvKey: boolean;
  onSaveKey: (key: string) => void;
}

export function ApiKeyModal({
  isOpen,
  onClose,
  currentKey,
  hasServerEnvKey,
  onSaveKey,
}: ApiKeyModalProps) {
  const [draft, setDraft] = useState(currentKey);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Gemini API Key Setup
              </h3>
              <p className="text-xs text-slate-400">
                Powers live USABO batch generation & AI Coach
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-xs text-slate-300">
          {hasServerEnvKey && (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-emerald-200">
              A server <code className="font-mono">GEMINI_API_KEY</code> is
              already active in <code className="font-mono">.env.local</code>!
              Entering a key below is optional and overrides it locally.
            </div>
          )}

          <p className="text-slate-400">
            Stored privately in your own browser&apos;s{" "}
            <code className="font-mono">localStorage</code> (never shared with
            GitHub or other users) and used directly to call Google&apos;s Gemini API.
            Need a free key?
          </p>

          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-emerald-400 hover:text-emerald-300"
          >
            Get a free Gemini API key in Google AI Studio
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <div>
            <label className="mb-1.5 block font-medium text-slate-300">
              Gemini API Key
            </label>
            <input
              type="password"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 font-mono text-sm text-white placeholder-slate-600 focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-2">
          {currentKey ? (
            <button
              onClick={() => {
                setDraft("");
                onSaveKey("");
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Saved Key
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onSaveKey(draft);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
            >
              <Check className="h-4 w-4" />
              Save Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
