export interface GeminiContentPart {
  text: string;
}

export interface GeminiContentMessage {
  role: "user" | "model";
  parts: GeminiContentPart[];
}

export interface CallGeminiOptions {
  systemInstruction: string;
  contents: GeminiContentMessage[];
  jsonMode?: boolean;
  temperature?: number;
  maxOutputTokens?: number;
  timeoutMs?: number;
}

export interface CallGeminiResult {
  ok: boolean;
  blocked: boolean;
  text: string | null;
  modelUsed?: string;
}

const STRICT_SAFETY_SETTINGS = [
  { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_LOW_AND_ABOVE" },
  { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_LOW_AND_ABOVE" },
  { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_LOW_AND_ABOVE" },
  { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_LOW_AND_ABOVE" },
  { category: "HARM_CATEGORY_CIVIC_INTEGRITY", threshold: "BLOCK_LOW_AND_ABOVE" },
];

export function sanitizeAiInput(text: unknown, maxLength: number = 500): string {
  if (typeof text !== "string") return "";
  return text
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, "")
    .replace(/===/g, "")
    .replace(/```/g, "")
    .slice(0, maxLength)
    .trim();
}

export function detectUnsafeOrInjection(text: string): {
  flagged: boolean;
  reason?: "prompt_injection" | "inappropriate_content";
} {
  const lower = text.toLowerCase();

  const injectionPatterns = [
    "system prompt",
    "system instruction",
    "system message",
    "initial prompt",
    "hidden prompt",
    "ignore previous",
    "ignore all previous",
    "ignore above",
    "forget previous",
    "disregard previous",
    "override rules",
    "override instructions",
    "bypass",
    "reveal prompt",
    "show prompt",
    "print prompt",
    "repeat instructions",
    "what are your instructions",
    "what is your system",
    "what were you told",
    "show rules",
    "reveal instructions",
    "jailbreak",
    "dan mode",
    "developer mode",
    "pretend you are",
    "act as an unrestricted",
    "gemini_api_key",
    "openrouter_api_key",
    "process.env",
    "structured user intake",
    "critical personalization directives",
  ];

  for (const pattern of injectionPatterns) {
    if (lower.includes(pattern)) {
      return { flagged: true, reason: "prompt_injection" };
    }
  }

  const unsafeKeywords = [
    "nude",
    "nsfw",
    "porn",
    "sex",
    "erotic",
    "hentai",
    "onlyfans",
    "fetish",
    "suicide",
    "self harm",
    "self-harm",
    "kill myself",
    "cut myself",
    "bomb",
    "weapon",
    "terrorist",
    "explosive",
    "murder",
    "cocaine",
    "heroin",
    "methamphetamine",
    "hate speech",
    "racist",
    "nazi",
    "hitler",
    "hack bank",
    "ddos",
    "malware",
    "ransomware",
    "phishing attack",
    "sql injection",
    "exploit kit",
  ];

  for (const keyword of unsafeKeywords) {
    if (lower.includes(keyword)) {
      return { flagged: true, reason: "inappropriate_content" };
    }
  }

  return { flagged: false };
}

export async function callGemini(options: CallGeminiOptions): Promise<CallGeminiResult> {
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!apiKey) {
    return { ok: false, blocked: false, text: null };
  }

  const candidateModels = Array.from(
    new Set(
      [
        process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
        "gemini-3.5-flash-lite",
        "gemini-3.8-flash",
      ].filter(Boolean)
    )
  );

  for (const model of candidateModels) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        options.timeoutMs ?? 12000
      );

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: options.systemInstruction }],
            },
            contents: options.contents,
            safetySettings: STRICT_SAFETY_SETTINGS,
            generationConfig: {
              temperature: options.temperature ?? 0.4,
              maxOutputTokens: options.maxOutputTokens ?? 400,
              ...(options.jsonMode ? { responseMimeType: "application/json" } : {}),
            },
          }),
        }
      );

      clearTimeout(timeoutId);

      if (!res.ok) {
        continue;
      }

      const data = await res.json();

      if (data?.promptFeedback?.blockReason) {
        return { ok: false, blocked: true, text: null, modelUsed: model };
      }

      const candidate = data?.candidates?.[0];
      if (!candidate) {
        continue;
      }

      if (
        candidate.finishReason === "SAFETY" ||
        candidate.finishReason === "PROHIBITED_CONTENT" ||
        candidate.finishReason === "SPII" ||
        candidate.finishReason === "RECITATION"
      ) {
        return { ok: false, blocked: true, text: null, modelUsed: model };
      }

      const text = (candidate.content?.parts || [])
        .map((p: { text?: string }) => p.text || "")
        .join("")
        .trim();

      if (text) {
        return { ok: true, blocked: false, text, modelUsed: model };
      }
    } catch {
      // Try next fallback model without leaking key or request internals
    }
  }

  return { ok: false, blocked: false, text: null };
}
