/**
 * TypeScript types for emotion data throughout the application.
 */

export type EmotionType =
  | "joy"
  | "sadness"
  | "anger"
  | "fear"
  | "surprise"
  | "disgust"
  | "neutral";

export interface EmotionScores {
  anger: number;
  disgust: number;
  fear: number;
  joy: number;
  neutral: number;
  sadness: number;
  surprise: number;
}

export interface EmotionData {
  dominant_emotion: EmotionType;
  scores: Record<string, number>;
}

export interface EmotionSSEEvent {
  type: "emotion";
  emotion: EmotionType;
  scores: Record<string, number>;
}

export interface MessageEmotion {
  emotion: EmotionType;
  confidence: number;
}
