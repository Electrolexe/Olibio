import { GoogleGenAI, Schema, Type } from "@google/genai";
import { getChapterByNumber } from "@/data/campbell-syllabus";
import { BatchSlotSpec, QuizQuestion, TutorMessage } from "@/types/quiz";

const quizResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      description:
        "Array of generated USABO / Campbell Biology adaptive quiz questions.",
      items: {
        type: Type.OBJECT,
        properties: {
          chapterNumber: {
            type: Type.INTEGER,
            description: "Campbell Biology 12th Ed. chapter number (1-56).",
          },
          subtopic: {
            type: Type.STRING,
            description: "Specific Campbell Biology key concept tested.",
          },
          tier: {
            type: Type.INTEGER,
            description: "Difficulty tier from 1 to 4.",
          },
          format: {
            type: Type.STRING,
            description:
              "'mcq' for single-best-answer (Tiers 1-3) or 'sata' for Select All That Apply (Tier 4).",
          },
          stem: {
            type: Type.STRING,
            description:
              "Full question stem. Use GitHub-flavored Markdown tables for experimental data and LaTeX math ($...$ inline, $$...$$ block) for equations, concentrations, ion charges, and chemical formulas.",
          },
          options: {
            type: Type.ARRAY,
            description: "Exactly 5 options labeled A, B, C, D, E.",
            items: {
              type: Type.OBJECT,
              properties: {
                label: {
                  type: Type.STRING,
                  description: "Option letter: A, B, C, D, or E.",
                },
                text: {
                  type: Type.STRING,
                  description: "Option statement (supports inline LaTeX $...$).",
                },
                isCorrect: {
                  type: Type.BOOLEAN,
                  description:
                    "For format='mcq', TRUE for exactly 1 option. For format='sata', TRUE for 2 to 4 options.",
                },
                rationale: {
                  type: Type.STRING,
                  description:
                    "Clear Campbell/USABO explanation of why this option is right or what classic conceptual trap makes it wrong.",
                },
              },
              required: ["label", "text", "isCorrect", "rationale"],
            },
          },
          coreTakeaway: {
            type: Type.STRING,
            description:
              "1-2 sentence high-yield olympiad synthesis rule to remember from this problem.",
          },
        },
        required: [
          "chapterNumber",
          "subtopic",
          "tier",
          "format",
          "stem",
          "options",
          "coreTakeaway",
        ],
      },
    },
  },
  required: ["questions"],
};

export function resolveEffectiveGeminiKey(localApiKey?: string): string {
  const fromUser = localApiKey?.trim();
  if (fromUser) return fromUser;

  const fromPublicEnv = process.env.NEXT_PUBLIC_GEMINI_API_KEY?.trim();
  if (fromPublicEnv && fromPublicEnv !== "your_gemini_api_key_here") {
    return fromPublicEnv;
  }
  return "";
}

export async function generateAdaptiveQuizBatch(params: {
  slots: BatchSlotSpec[];
  apiKey?: string;
  avoidStems?: string[];
}): Promise<QuizQuestion[]> {
  const { slots, apiKey, avoidStems = [] } = params;
  const effectiveKey = resolveEffectiveGeminiKey(apiKey);

  if (!effectiveKey) {
    throw new Error(
      "No Gemini API key configured yet. Click 'Set Gemini Key' in the top-right bar to paste your free Google AI Studio key (stored privately in your own browser), or switch to Offline Seed / Saved Bank mode!"
    );
  }

  const ai = new GoogleGenAI({ apiKey: effectiveKey });

  const slotInstructions = slots
    .map((s, i) => {
      const misconceptionClause = s.priorMisconception
        ? `\n   - TARGET PRIOR MISCONCEPTION: Student previously struggled here (${s.priorMisconception}). Design a fresh scenario testing whether they truly overcame this trap!`
        : "";
      return `Question #${i + 1}:
   - Campbell Chapter ${s.chapterNumber}: "${s.chapterTitle}" (${s.usaboCategory})
   - Subtopic: "${s.subtopic}"
   - Target Difficulty Tier: ${s.targetTier} (${
        s.targetTier === 1
          ? "Campbell Foundation — crisp conceptual mechanism check, 5-choice single best answer"
          : s.targetTier === 2
            ? "USABO Open Standard — physiological/molecular vignette requiring 2-step synthesis, 5-choice single best answer"
            : s.targetTier === 3
              ? "USABO Open Challenging — experimental assay, mutant screen, genetics cross, or quantitative problem (include a clean Markdown data table or mathematical calculation where appropriate), 5-choice single best answer"
              : "USABO Semifinal SATA — rigorous multi-statement vignette where 2 to 4 of the 5 choices (A–E) are TRUE; end the stem with '**Select ALL statements that are accurate.**'"
      })
   - Required format: "${s.format}"${misconceptionClause}`;
    })
    .join("\n\n");

  const avoidClause =
    avoidStems.length > 0
      ? `\nAvoid repeating these recent question premises:\n${avoidStems
          .slice(0, 12)
          .map((st) => `- ${st.slice(0, 110)}...`)
          .join("\n")}\n`
      : "";

  const prompt = `You are a veteran USABO (USA Biology Olympiad) exam writer and Campbell Biology (12th Edition) specialist.
Generate exactly ${slots.length} biologically rigorous, factually ironclad practice questions matching each slot specification below.

CRITICAL RULES:
1. Every question MUST be 100% scientifically accurate according to Campbell Biology (12th Ed.) and standard USABO physiological/molecular conventions. Double-check all arithmetic, stoichiometry, Hardy-Weinberg algebra, water potential signs, and enzyme kinetics before finalizing.
2. Every question MUST have exactly 5 options labeled "A", "B", "C", "D", "E".
3. If format is "mcq" (Tiers 1, 2, 3), EXACTLY ONE option must have isCorrect = true.
4. If format is "sata" (Tier 4), BETWEEN 2 AND 4 options must have isCorrect = true, and the stem must explicitly instruct the student to select all correct statements.
5. Distractors must represent realistic biology misconceptions (e.g., confusing competitive vs. uncompetitive inhibition, forgetting van 't Hoff ionization factor i, swapping c and 1-c in linkage, confusing assimilation vs. production efficiency).
6. Format equations, concentrations, chemical species ($\\text{Ca}^{2+}$, $\\Delta G$, $\\Psi_S$, $K_m$, $V_{\\max}$) with clean inline LaTeX ($...$). For Tier 3 or Tier 4 experimental setups, include a crisp GitHub-Flavored Markdown table when experimental numbers clarify the scenario. Do NOT generate ASCII art or SVG drawings.
${avoidClause}
SLOT SPECIFICATIONS:
${slotInstructions}`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: quizResponseSchema,
      temperature: 0.7,
    },
  });

  const rawText = response.text;
  if (!rawText) {
    throw new Error("Empty response returned from Gemini.");
  }

  const parsed = JSON.parse(rawText) as {
    questions?: Array<{
      chapterNumber: number;
      subtopic: string;
      tier: number;
      format: string;
      stem: string;
      options: Array<{
        label: string;
        text: string;
        isCorrect: boolean;
        rationale: string;
      }>;
      coreTakeaway: string;
    }>;
  };

  if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new Error("Gemini returned no valid questions array.");
  }

  const labels = ["A", "B", "C", "D", "E"];
  const now = new Date().toISOString();

  return parsed.questions.map((q, idx) => {
    const fallbackSlot = slots[idx] ?? slots[0];
    const chNum = q.chapterNumber || fallbackSlot.chapterNumber;
    const chMeta = getChapterByNumber(chNum);
    const tier = ([1, 2, 3, 4].includes(q.tier)
      ? q.tier
      : fallbackSlot.targetTier) as 1 | 2 | 3 | 4;
    const format = tier === 4 || q.format === "sata" ? "sata" : "mcq";

    let opts = (q.options || []).slice(0, 5).map((opt, oIdx) => ({
      label: labels[oIdx] ?? opt.label ?? String.fromCharCode(65 + oIdx),
      text: opt.text,
      isCorrect: Boolean(opt.isCorrect),
      rationale: opt.rationale,
    }));

    const trueIndices = opts
      .map((o, i) => (o.isCorrect ? i : -1))
      .filter((i) => i !== -1);

    if (trueIndices.length === 0 && opts.length > 0) {
      opts[0].isCorrect = true;
    } else if (format === "mcq" && trueIndices.length > 1) {
      opts = opts.map((o, i) => ({
        ...o,
        isCorrect: i === trueIndices[0],
      }));
    }

    return {
      id: `gem-ch${chNum}-${Date.now()}-${idx}-${Math.random()
        .toString(36)
        .slice(2, 6)}`,
      chapterNumber: chNum,
      chapterTitle: chMeta?.title ?? fallbackSlot.chapterTitle,
      unitNumber: chMeta?.unitNumber ?? 1,
      subtopic: q.subtopic || fallbackSlot.subtopic,
      usaboCategory: chMeta?.usaboCategory ?? fallbackSlot.usaboCategory,
      tier,
      format,
      stem: q.stem,
      options: opts,
      coreTakeaway: q.coreTakeaway,
      createdAt: now,
      source: "gemini",
    };
  });
}

export async function askUSABOTutor(params: {
  question: QuizQuestion;
  selectedIndices: number[];
  messages: TutorMessage[];
  apiKey?: string;
}): Promise<{ reply: string; missingKey?: boolean }> {
  const { question, selectedIndices, messages, apiKey } = params;
  const effectiveKey = resolveEffectiveGeminiKey(apiKey);

  if (!effectiveKey) {
    return {
      reply: "",
      missingKey: true,
    };
  }

  const ai = new GoogleGenAI({ apiKey: effectiveKey });

  const studentPickText =
    selectedIndices.length > 0
      ? selectedIndices
          .map((idx) => {
            const o = question.options[idx];
            return o ? `${o.label} (${o.text})` : "";
          })
          .filter(Boolean)
          .join("; ")
      : "No answer submitted yet";

  const correctPickText = question.options
    .filter((o) => o.isCorrect)
    .map((o) => `${o.label}: ${o.text} — ${o.rationale}`)
    .join("\n");

  const systemContext = `You are a friendly, razor-sharp USABO (USA Biology Olympiad) coach tutoring a high school student on Campbell Biology (12th Edition).

ACTIVE PROBLEM CONTEXT:
- Chapter ${question.chapterNumber}: ${question.chapterTitle} (${question.usaboCategory})
- Subtopic: ${question.subtopic}
- Difficulty: Tier ${question.tier} (${question.format.toUpperCase()})
- Question Stem:
${question.stem}

- All Options:
${question.options.map((o) => `${o.label}. ${o.text} [Correct=${o.isCorrect}]`).join("\n")}

- Student's Selected Answer(s): ${studentPickText}
- Official Correct Rationale:
${correctPickText}

COACHING GUIDELINES:
- Keep answers concise, clear, and biologically rigorous (2–4 short paragraphs or bullet points max).
- Pinpoint the exact mechanistic step or mathematical detail in Campbell Biology that resolves the student's confusion.
- Use inline LaTeX ($...$) for equations, ions, or kinetic parameters, and Markdown bolding for key terms.`;

  const transcript = messages
    .map((m) => `${m.role === "user" ? "Student" : "USABO Tutor"}: ${m.content}`)
    .join("\n\n");

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `${systemContext}\n\nCONVERSATION:\n${transcript}\n\nUSABO Tutor:`,
    config: {
      temperature: 0.4,
    },
  });

  return {
    reply:
      response.text?.trim() ||
      "Could you rephrase your question about this problem?",
  };
}
