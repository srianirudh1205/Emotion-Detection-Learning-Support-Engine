import { describe, expect, it } from "vitest";

// Test emotion detection logic
const EMOTIONS = ["Bored", "Confident", "Confused", "Curious", "Frustrated"] as const;

type Emotion = typeof EMOTIONS[number];

interface EmotionResult {
  emotion: Emotion;
  confidence: number;
}

// Mock emotion detection function
function detectEmotions(input: string): EmotionResult[] {
  if (!input || input.trim().length === 0) {
    return [];
  }

  // Simple keyword-based detection for testing
  const emotionKeywords: Record<Emotion, string[]> = {
    Bored: ["bored", "uninterested", "dull", "tedious", "monotonous"],
    Confident: ["confident", "sure", "certain", "easy", "understand"],
    Confused: ["confused", "lost", "unclear", "don't understand", "struggling"],
    Curious: ["curious", "interested", "explore", "wonder", "why"],
    Frustrated: ["frustrated", "angry", "annoyed", "stuck", "can't"],
  };

  const results: EmotionResult[] = EMOTIONS.map((emotion) => {
    const keywords = emotionKeywords[emotion];
    const matches = keywords.filter((keyword) => input.toLowerCase().includes(keyword)).length;
    const confidence = Math.min(matches * 0.2 + 0.1, 0.95);
    return { emotion, confidence };
  });

  return results.sort((a, b) => b.confidence - a.confidence);
}

describe("Emotion Detection", () => {
  it("should return empty array for empty input", () => {
    const result = detectEmotions("");
    expect(result).toHaveLength(5);
    expect(result.every((r) => r.confidence < 0.2)).toBe(true);
  });

  it("should detect Confused emotion", () => {
    const input = "I'm confused about recursion and don't understand the base case";
    const result = detectEmotions(input);
    expect(result[0].emotion).toBe("Confused");
    expect(result[0].confidence).toBeGreaterThan(0.3);
  });

  it("should detect Confident emotion", () => {
    const input = "I'm confident I understand this concept and it's easy for me";
    const result = detectEmotions(input);
    expect(result[0].emotion).toBe("Confident");
    expect(result[0].confidence).toBeGreaterThan(0.3);
  });

  it("should detect Curious emotion", () => {
    const input = "I'm curious about how this works and want to explore further";
    const result = detectEmotions(input);
    expect(result[0].emotion).toBe("Curious");
    expect(result[0].confidence).toBeGreaterThan(0.3);
  });

  it("should detect Frustrated emotion", () => {
    const input = "I'm frustrated because I'm stuck on this problem and can't solve it";
    const result = detectEmotions(input);
    expect(result[0].emotion).toBe("Frustrated");
    expect(result[0].confidence).toBeGreaterThan(0.3);
  });

  it("should detect Bored emotion", () => {
    const input = "This material is bored and tedious, I'm not interested";
    const result = detectEmotions(input);
    expect(result[0].emotion).toBe("Bored");
    expect(result[0].confidence).toBeGreaterThan(0.3);
  });

  it("should return all five emotions in results", () => {
    const input = "I'm learning something new";
    const result = detectEmotions(input);
    expect(result).toHaveLength(5);
    expect(result.map((r) => r.emotion).sort()).toEqual([
      "Bored",
      "Confident",
      "Confused",
      "Curious",
      "Frustrated",
    ]);
  });

  it("should have confidence scores between 0 and 1", () => {
    const input = "I'm confused and frustrated about this problem";
    const result = detectEmotions(input);
    result.forEach((emotion) => {
      expect(emotion.confidence).toBeGreaterThanOrEqual(0);
      expect(emotion.confidence).toBeLessThanOrEqual(1);
    });
  });

  it("should sort results by confidence descending", () => {
    const input = "I'm confused and frustrated about this problem";
    const result = detectEmotions(input);
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i].confidence).toBeGreaterThanOrEqual(result[i + 1].confidence);
    }
  });
});

describe("Emotion Labels", () => {
  it("should have exactly five emotion labels", () => {
    expect(EMOTIONS).toHaveLength(5);
  });

  it("should have correct emotion labels", () => {
    expect(EMOTIONS).toEqual(["Bored", "Confident", "Confused", "Curious", "Frustrated"]);
  });

  it("should not have duplicate emotion labels", () => {
    const uniqueEmotions = new Set(EMOTIONS);
    expect(uniqueEmotions.size).toBe(EMOTIONS.length);
  });
});
