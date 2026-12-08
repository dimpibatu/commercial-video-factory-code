export interface WordTimestamp {
  word: string;
  start: number;
  end: number;
}

export interface VoiceoverTimestamps {
  text?: string;
  voice_id?: string;
  model_id?: string;
  duration_seconds?: number;
  word_count?: number;
  words: WordTimestamp[];
}

export function timeToFrame(sec: number, fps = 30): number {
  if (!Number.isFinite(sec) || !Number.isFinite(fps) || fps <= 0) {
    return 0;
  }
  return Math.max(0, Math.round(sec * fps));
}

function normalizeToken(value: string): string {
  return value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
}

/**
 * Finds the frame when a spoken keyword (or multi-word phrase) starts in `vo_timestamps.json`.
 * Falls back to `Math.max(0, Math.round(offsetFrames))` if no match is found.
 */
export function findWordFrame(
  words: WordTimestamp[],
  keyword: string,
  fps = 30,
  offsetFrames = 0
): number {
  const safeOffset = Number.isFinite(offsetFrames) ? Math.round(offsetFrames) : 0;
  const fallback = Math.max(0, safeOffset);
  if (!Array.isArray(words) || words.length === 0 || typeof keyword !== "string") {
    return fallback;
  }
  const needleRaw = keyword.trim().toLowerCase();
  if (!needleRaw) {
    return fallback;
  }

  const needleTokens = needleRaw
    .split(/\s+/)
    .map(normalizeToken)
    .filter(Boolean);

  if (needleTokens.length > 1) {
    for (let i = 0; i <= words.length - needleTokens.length; i++) {
      let matched = true;
      for (let j = 0; j < needleTokens.length; j++) {
        const wNorm = normalizeToken(words[i + j]?.word ?? "");
        if (wNorm !== needleTokens[j] && !wNorm.includes(needleTokens[j])) {
          matched = false;
          break;
        }
      }
      if (matched) {
        return Math.max(0, timeToFrame(words[i].start, fps) + safeOffset);
      }
    }
  }

  const needleNorm = normalizeToken(needleRaw);
  const exact = words.find((w) => {
    const rawWord = typeof w?.word === "string" ? w.word : "";
    const wRaw = rawWord.trim().toLowerCase();
    const wNorm = normalizeToken(rawWord);
    return wRaw === needleRaw || (needleNorm.length > 0 && wNorm === needleNorm);
  });
  if (exact) {
    return Math.max(0, timeToFrame(exact.start, fps) + safeOffset);
  }

  const partial = words.find((w) => {
    const rawWord = typeof w?.word === "string" ? w.word : "";
    const wRaw = rawWord.trim().toLowerCase();
    const wNorm = normalizeToken(rawWord);
    return (
      wRaw.includes(needleRaw) ||
      (needleNorm.length > 0 && wNorm.includes(needleNorm))
    );
  });
  if (partial) {
    return Math.max(0, timeToFrame(partial.start, fps) + safeOffset);
  }

  return fallback;
}
